import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="w-full h-screen flex items-center justify-center bg-white dark:bg-black relative pt-20 overflow-hidden">
      {/* Optional background shapes */}
      <motion.div
        className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 -z-10 animate-spin-slow"
      />
      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full opacity-20 -z-10 animate-spin-slow"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl px-4"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-black dark:text-white leading-tight">
          Web & AI Solutions That Transform Your Business
        </h1>

        <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg md:text-xl">
          Stunning websites, powerful automation, and modern branding built to elevate your digital presence.
        </p>

        <motion.a
          href="/services"
          whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block mt-8 px-8 py-3 rounded-full bg-black dark:bg-white text-white dark:text-black font-semibold transition-shadow"
        >
           Services
        </motion.a>
        <motion.a
          href="/projects"
          whileHover={{ scale: 1.05, boxShadow: "0px 8px 20px rgba(0,0,0,0.15)" }}
          whileTap={{ scale: 0.95 }}
          className="inline-block mt-8 ml-4 px-8 py-3 rounded-ful text-black dark:text-white border-black font-semibold transition-shadow"
        >
           projects
        </motion.a>
      </motion.div>
    </section>
  );
}
