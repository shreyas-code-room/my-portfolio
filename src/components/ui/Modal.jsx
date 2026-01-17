// import React from "react";
// import { motion } from "framer-motion";

// export default function Modal({ open, onClose, children }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.9 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl max-w-2xl w-full p-6 relative"
//       >
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-xl hover:text-red-500"
//         >
//           ✕
//         </button>
//         {children}
//       </motion.div>
//     </div>
//   );
// }

import React from "react";
import { motion } from "framer-motion";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-4xl w-full p-10 relative border border-white/20"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl text-gray-700 dark:text-gray-300 hover:text-red-500"
        >
          ✕
        </button>

        {children}
      </motion.div>
    </div>
  );
}
