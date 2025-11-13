import { motion } from "framer-motion";
import logo from "@/assets/college-logo.jpeg";

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mb-4"
        >
          <img src={logo} alt="Loading" className="h-24 w-24 mx-auto" />
        </motion.div>
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-primary font-semibold"
        >
          Loading...
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
