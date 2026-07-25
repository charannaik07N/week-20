import { ROLES } from './roles';

export function canViewInvoice(user, invoice) {
  if (!user) return false;
  if (user.role === ROLES.ADMIN) return true;
  return (
    invoice.client_id === user.client_id ||
    invoice.client_id === user.id ||
    invoice.user_id === user.id ||
    (user.company_name && invoice.company_name?.toLowerCase() === user.company_name?.toLowerCase()) ||
    (user.company_name && invoice.company_name?.includes(user.company_name))
  );
}

export function canEditInvoice(user) {
  return user?.role === ROLES.ADMIN;
}

export function canDeleteInvoice(user) {
  return user?.role === ROLES.ADMIN;
}

export function canManageClients(user) {
  return user?.role === ROLES.ADMIN;
}

export function canViewRevenue(user) {
  return user?.role === ROLES.ADMIN;
}
