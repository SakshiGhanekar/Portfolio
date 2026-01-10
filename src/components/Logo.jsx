const sizeMap = {
  sm: { cont: "w-14 h-14", text: "text-2xl" },
  md: { cont: "w-20 h-20", text: "text-3xl" },
  lg: { cont: "w-32 h-32", text: "text-5xl" },
};

const Logo = ({ compact = false, size = "md", className = "", animate = false }) => {
  const sizes = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <div
        className={`${sizes.cont} rounded-xl flex items-center justify-center shadow-lg transition-transform duration-300 ${
          animate ? "sg-animate" : ""
        }`}
        style={{ background: `linear-gradient(135deg, var(--logo-from), var(--logo-to))` }}
      >
        <span className={`text-[var(--logo-text)] ${sizes.text} font-bold tracking-wide`}>SG</span>
      </div>

      {!compact && (
        <span className="text-[var(--logo-text)] text-xl font-semibold">Sakshi</span>
      )}
    </div>
  );
};

export default Logo;
