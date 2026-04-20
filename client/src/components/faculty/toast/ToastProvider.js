import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import './toast.css';

const ToastContext = createContext({
  toast: () => {},
});

let idCounter = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const toast = useCallback(({ title, description, variant = 'default', duration = 3500 }) => {
    const id = ++idCounter;
    const newToast = { id, title, description, variant };
    setToasts((prev) => [...prev, newToast]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toaster br">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.variant}`}>
            {t.title && <div className="toast-title">{t.title}</div>}
            {t.description && <div className="toast-desc">{t.description}</div>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);


