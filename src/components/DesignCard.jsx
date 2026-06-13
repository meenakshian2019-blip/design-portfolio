import { motion } from "framer-motion";

export default function DesignCard({ design, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClick(design)}
      className="mb-6 overflow-hidden rounded-2xl cursor-pointer group"
    >

      <div className="relative">
  <img
    src={design.image}
    alt={design.title}
    className="
      w-full
      rounded-2xl
      transition-all
      duration-500
      group-hover:scale-105
    "
  />

  <div
    className="
      absolute
      inset-0
      bg-black/50
      opacity-0
      group-hover:opacity-100
      transition
      duration-300
      flex
      items-end
      p-5
      rounded-2xl
    "
  >
    <h3 className="text-white text-sm tracking-wide">
      {design.title}
    </h3>
  </div>
</div>

    </motion.div>
  );
}