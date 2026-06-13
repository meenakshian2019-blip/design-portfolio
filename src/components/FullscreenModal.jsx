import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";

export default function FullscreenModal({
  design,
  designs,
  onClose,
  setSelectedDesign,
}) {
    const currentIndex = designs.findIndex(
  (item) => item.id === design?.id
);

const goNext = () => {
  const next =
    designs[(currentIndex + 1) % designs.length];

  setSelectedDesign(next);
};

const goPrevious = () => {
  const previous =
    designs[
      (currentIndex - 1 + designs.length) %
      designs.length
    ];

  setSelectedDesign(previous);
};
  return (
    <AnimatePresence>
      {design && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white text-4xl hover:scale-110 transition"
          >
            <IoClose />
          </button>

          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl w-full flex flex-col items-center"
          >
            <img
              src={design.image}
              alt={design.title}
              className="max-h-[80vh] object-contain rounded-xl"
            />

            <h2 className="mt-6 text-xl tracking-wide text-gray-300">
              {design.title}
            </h2>

            <p className="text-gray-500 mt-2">
  {currentIndex + 1} / {designs.length}
</p>

            <div className="flex gap-6 mt-8">
  <button
    onClick={goPrevious}
    className="
      border border-gray-700
      px-6 py-3
      rounded-full
      hover:bg-white
      hover:text-black
      transition
    "
  >
    ← Previous
  </button>

  <button
    onClick={goNext}
    className="
      border border-gray-700
      px-6 py-3
      rounded-full
      hover:bg-white
      hover:text-black
      transition
    "
  >
    Next →
  </button>
</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}