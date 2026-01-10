import { useEffect } from "react";
import Logo from "./Logo";

const Intro = ({ onFinish, duration = 1600 }) => {
  useEffect(() => {
    const t = setTimeout(() => onFinish && onFinish(), duration);
    return () => clearTimeout(t);
  }, [onFinish, duration]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="relative flex items-center justify-center">
        <div className="w-40 h-40 rounded-xl flex items-center justify-center overflow-hidden">
          {/* compact Logo only (centered) */}
          <Logo compact size="lg" animate />

          {/* moving line */}
          <div className="absolute left-0 right-0 bottom-10 flex items-center justify-center pointer-events-none px-10">
            <div className="h-1 bg-[var(--line)] w-full transform -translate-x-full animate-wipe" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
