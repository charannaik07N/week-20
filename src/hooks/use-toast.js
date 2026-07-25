import { useUIStore } from '@/store/use-ui-store';

export function useToast() {
  const addToast = useUIStore((state) => state.addToast);

  return {
    toast: ({ title, description, type = 'info' }) => {
      addToast({ title, description, type });
    },
  };
}
