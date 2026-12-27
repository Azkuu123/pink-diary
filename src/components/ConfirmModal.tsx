import { AnimatePresence, motion } from 'motion/react';
import { createPortal } from 'react-dom';

interface ConfirmModalProps {
  open: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmModal({ open, message, onConfirm, onCancel }: ConfirmModalProps) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onKeyDown={(e) => e.key === 'Escape' && onCancel()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum/40 p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={message}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="rounded-3xl bg-white p-6 text-center"
          >
            <p className="font-bold">{message}</p>
            <div className="mt-4 flex justify-center gap-4">
              <button autoFocus onClick={onCancel} className="rounded-full bg-baby px-4 py-2">Cancel</button>
              <button onClick={onConfirm} className="rounded-full bg-rose px-4 py-2 text-white">Delete</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default ConfirmModal;