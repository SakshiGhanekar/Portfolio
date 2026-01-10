import { useEffect, useRef } from "react";

const MatrixCanvas = ({ color = '#0ef', density = 0.5 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;
    const fontSize = Math.max(12, Math.floor(Math.min(w, h) / 80));
    let columns = Math.floor(w / fontSize) + 1;
    let drops = new Array(columns).fill(0).map(() => Math.floor(Math.random() * h / fontSize));

    ctx.font = `${fontSize}px monospace`;
    ctx.textBaseline = 'top';

    let raf = null;
    let frame = 0;
    function draw() {
      frame++;
      // translucent background to create trailing effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
      ctx.fillRect(0, 0, w, h);

      // light gray color for numbers
      const dynamicColor = 'rgba(211,211,211,0.95)';

      for (let i = 0; i < drops.length; i++) {
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        const char = Math.random() > 0.5 ? '1' : '0';

        // brighter leading character
        ctx.fillStyle = dynamicColor;
        ctx.fillText(char, x, y);

        // step
        if (y > h && Math.random() > (1 - density)) {
          drops[i] = 0;
        } else {
          drops[i] = drops[i] + 1;
        }
      }

      raf = requestAnimationFrame(draw);
    }

    draw();

    function onResize() {
      cancelAnimationFrame(raf);
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const newFont = Math.max(12, Math.floor(Math.min(w, h) / 80));
      // recalc columns and drops
      const newCols = Math.floor(w / newFont) + 1;
      columns = newCols;
      ctx.font = `${newFont}px monospace`;
      drops = new Array(columns).fill(0).map(() => Math.floor(Math.random() * h / newFont));
      draw();
    }

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [color, density]);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 10, pointerEvents: 'none' }}
    />
  );
};

export default MatrixCanvas;
