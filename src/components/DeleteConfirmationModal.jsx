import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  AlertTriangle,
  X,
} from "lucide-react";

export default function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="
            fixed
            inset-0
            z-100
            bg-black/70
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-3
            sm:p-5
            overflow-y-auto
        "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 40 }}
            className="
                w-fit
                max-w-fit
                max-h-[90vh]
                overflow-y-auto
                rounded-[28px]
                sm:rounded-4xl
                border
                border-white/10
                bg-[#0f172a]
                p-5
                sm:p-8
                shadow-2xl
            "
          >
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              
              <div className="w-fit h-fit rounded-2xl bg-red-500/10 flex items-center justify-center">
                <AlertTriangle
                  size={32}
                  className="text-red-500"
                />
              </div>

              <button
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>

            <h2 className="text-3xl font-black mt-6">
              Delete Contact?
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              
              <button
                onClick={onClose}
                className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 py-4 rounded-2xl font-medium transition-all"
              >
                Cancel
              </button>

              <button
                onClick={onConfirm}
                className="flex-1 bg-red-600 hover:bg-red-500 py-3.5 sm:py-4 rounded-2xl font-semibold transition-all"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}