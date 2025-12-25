
import React, { useEffect } from 'react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-12 left-0 right-0 z-[100] flex flex-col items-center gap-2 pointer-events-none px-4">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: () => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const bgClass = {
    success: 'bg-emerald-500/90',
    error: 'bg-rose-500/90',
    info: 'bg-purple-500/90'
  }[toast.type];

  const icon = {
    success: 'check_circle',
    error: 'error',
    info: 'info'
  }[toast.type];

  return (
    <div className={`${bgClass} backdrop-blur-md text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-auto`}>
      <span className="material-symbols-rounded text-xl">{icon}</span>
      <p className="text-sm font-medium">{toast.message}</p>
    </div>
  );
};
