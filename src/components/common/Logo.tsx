import { motion } from "framer-motion";

const Logo = () => {
  return (
    <motion.a
      href="/"
      className="flex items-center cursor-pointer"
      whileHover={{ scale: 1.05 }}
    >
      <div className="relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg blur-sm opacity-75"></div>
        <div className="relative bg-black px-2 py-1 rounded-lg">
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-secondary-400">
            CODINKER
          </span>
        </div>
      </div>
    </motion.a>
  );
};

export default Logo;
