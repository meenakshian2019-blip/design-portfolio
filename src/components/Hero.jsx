import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center px-8 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl md:text-8xl font-bold leading-none">
          MEENAKSHI A N
        </h1>

        <p className="mt-8 text-lg text-gray-400 max-w-xl">
          Designs created through curiosity,
          <br/>
          experimentation and creativity.
        </p>

        <p className="mt-10 text-xs tracking-[8px] text-gray-600">
          SCROLL TO EXPLORE
        </p>

      </motion.div>
    </section>
  );
}