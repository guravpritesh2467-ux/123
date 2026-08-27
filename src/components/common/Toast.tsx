import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, XCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none px-4 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => {
          const iconMap = {
            success: <CheckCircle2 className="w-5 h-5 text-[#8E505E] shrink-0" />,
            info: <Info className="w-5 h-5 text-[#9A6B48] shrink-0" />,
            warning: <AlertCircle className="w-5 h-5 text-[#C59B27] shrink-0" />,
            error: <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0" />
          };

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto bg-[#FFFFFF] border border-[#F0DFD5] rounded-xl shadow-xl shadow-[#3E1120]/8 p-4 flex items-start gap-3.5"
            >
              <div className="mt-0.5">{iconMap[toast.type]}</div>
              
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-[#2D0C15] leading-tight">
                  {toast.title}
                </h4>
                <p className="text-xs text-[#6B4B53] mt-0.5 leading-relaxed">
                  {toast.message}
                </p>
                {toast.actionLabel && toast.onAction && (
                  <button
                    onClick={() => {
                      toast.onAction?.();
                      removeToast(toast.id);
                    }}
                    className="mt-2 text-xs font-semibold text-[#7A1E34] hover:text-[#5C1D2E] underline underline-offset-2 transition-colors cursor-pointer"
                  >
                    {toast.actionLabel}
                  </button>
                )}
              </div>

              <button
                onClick={() => removeToast(toast.id)}
                className="text-[#A4828A] hover:text-[#2D0C15] p-1 rounded-md transition-colors"
                aria-label="Dismiss notification"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export const Toast = ToastContainer;
