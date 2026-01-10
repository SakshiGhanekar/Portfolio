import { motion } from "framer-motion";

const AnimatedLogo = ({ onFinish = null }) => {
  return (
    <motion.div
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: [1, 1.03, 1], opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
      onAnimationComplete={() => onFinish && onFinish()}
      style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ color: "#fff", fontSize: "15rem", fontWeight: 2000, letterSpacing: "0.06em" }}>
          SG
        </span>
      </div>
    </motion.div>
  );
};

export default AnimatedLogo;


