'use client';

import React, { useState } from 'react';
import { useAuthStore } from '@/store/use-auth-store';
import { useUIStore } from '@/store/use-ui-store';
import { ThemeToggle } from './theme-toggle';
import {
  Menu,
  Search,
  Bell,
  CheckCircle2,
  AlertTriangle,
  FileText,
  UserCheck,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';
import { useRouter } from 'next/navigation';

export function TopNav() {
  const router = useRouter();
  const { user, switchRole } = useAuthStore();
  const { toggleSidebar } = useUIStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    { id: 1, title: 'Payment Received', desc: 'Vertex Dynamics paid $48,000.00 for INV-2026-003', time: '2h ago', icon: CheckCircle2, color: 'text-emerald-500' },
    { id: 2, title: 'Invoice Overdue', desc: 'INV-2026-002 (Apex Health) is 10 days overdue', time: '5h ago', icon: AlertTriangle, color: 'text-red-500' },
    { id: 3, title: 'New Invoice Created', desc: 'INV-2026-005 generated as draft', time: '1d ago', icon: FileText, color: 'text-blue-500' },
  ];

  const handleRoleToggle = (newRole) => {
    switchRole(newRole);
    if (newRole === 'admin') {
      router.push('/admin/dashboard');
    } else {
      router.push('/client/dashboard');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      if (user?.role === 'admin') {
        router.push(`/admin/invoices?search=${encodeURIComponent(searchQuery)}`);
      } else {
        router.push(`/client/invoices?search=${encodeURIComponent(searchQuery)}`);
      }
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/90 px-4 sm:px-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 transition-colors">
      <div className="flex items-center space-x-3">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-[10px] text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open Navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative hidden md:block w-72 lg:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search invoices, clients, payments... (Press Enter)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-9 w-full rounded-[10px] border border-slate-200 bg-slate-50 pl-9 pr-4 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-900 transition-colors"
          />
        </form>
      </div>

      <div className="flex items-center space-x-3">
        {/* Quick Role Switcher for Testing */}
        <div className="hidden sm:flex items-center space-x-1 border border-slate-200 dark:border-slate-800 rounded-[10px] p-1 bg-slate-50 dark:bg-slate-800/60">
          <button
            onClick={() => handleRoleToggle('admin')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-[8px] transition-colors ${
              user?.role === 'admin'
                ? 'bg-white text-blue-700 shadow-xs dark:bg-slate-900 dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Admin View
          </button>
          <button
            onClick={() => handleRoleToggle('client')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-[8px] transition-colors ${
              user?.role === 'client'
                ? 'bg-white text-emerald-700 shadow-xs dark:bg-slate-900 dark:text-emerald-400'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            Client View
          </button>
        </div>

        <ThemeToggle />

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="relative p-2 rounded-[10px] text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-[12px] border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">Notifications</span>
                <span className="text-[10px] bg-blue-50 text-blue-700 font-medium px-2 py-0.5 rounded-full dark:bg-blue-950 dark:text-blue-300">
                  3 Unread
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id} className="py-2.5 flex items-start space-x-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg px-2 cursor-pointer transition-colors">
                      <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${n.color}`} />
                      <div className="flex-1 text-xs">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{n.title}</p>
                        <p className="text-slate-500 dark:text-slate-400 text-[11px] mt-0.5">{n.desc}</p>
                        <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2 p-1 rounded-[10px] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <img
              src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
              alt={user?.name}
              className="h-8 w-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-[12px] border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">{user?.name}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
              </div>
              <div className="py-1">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    router.push('/profile');
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md"
                >
                  My Profile
                </button>
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    router.push('/settings');
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md"
                >
                  Account Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
