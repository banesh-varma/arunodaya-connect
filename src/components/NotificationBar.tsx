import { motion } from "framer-motion";
import { X, Bell } from "lucide-react";
import { useState } from "react";

const NotificationBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-accent text-accent-foreground py-2 px-4 relative overflow-hidden"
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1">
          <Bell className="h-4 w-4 animate-pulse" />
          <p className="text-sm font-medium">
            <span className="hidden sm:inline">🎓 Admissions Open for 2026-27 Academic Year! </span>
            <span className="font-semibold">Apply Now</span> - Limited Seats Available
          </p>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="hover:bg-accent-foreground/10 p-1 rounded-full transition-colors"
          aria-label="Close notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
};

export default NotificationBar;
