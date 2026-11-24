'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';

interface ToastContextType {
  showToast: (message: string, description?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ message: string; description?: string } | null>(null);

  const showToast = useCallback((message: string, description?: string) => {
    setToast({ message, description });
    setTimeout(() => {
      setToast(null);
    }, 3800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-[#33272B] text-[#FFFDFB] rounded-2xl p-4 shadow-2xl border border-[#E9C58D]/40 backdrop-blur-md flex items-start gap-3"
            role="status"
            aria-live="polite"
          >
            <div className="w-8 h-8 rounded-full bg-[#F3A9B8]/20 flex items-center justify-center shrink-0 text-[#F3A9B8] mt-0.5">
              <Check className="w-4 h-4" />
            </div>
            <div className="flex-1 pr-1">
              <p className="font-medium text-sm text-[#FFFDFB] flex items-center gap-1.5">
                <span>{toast.message}</span>
                <Sparkles className="w-3.5 h-3.5 text-[#E9C58D]" />
              </p>
              {toast.description && (
                <p className="text-xs text-[#EBDDE0]/80 mt-1 leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
