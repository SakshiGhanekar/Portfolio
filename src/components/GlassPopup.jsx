const GlassPopup = () => {
  return (
    <div className="glass-popup" aria-hidden="false">
      <div className="glass-screen" role="dialog" aria-label="Intro card">
        <div className="glass-inner">
          <div className="logo-3d" aria-hidden="true">
            {/* abstract 3D geometric logo */}
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#7dd3fc" />
                  <stop offset="50%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#f472b6" />
                </linearGradient>
                <linearGradient id="g2" x1="0" x2="1">
                  <stop offset="0%" stopColor="#0ea5a3" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>

              <g transform="translate(10,10)">
                <rect x="0" y="16" width="40" height="40" rx="6" fill="url(#g1)" opacity="0.95" transform="skewY(-6) rotate(-6 20 20)" />
                <rect x="30" y="0" width="40" height="40" rx="6" fill="url(#g2)" opacity="0.95" transform="skewY(-6) rotate(6 50 20)" />
                <rect x="15" y="28" width="40" height="40" rx="6" fill="rgba(255,255,255,0.06)" />
                <g opacity="0.18" fill="#000"><rect x="12" y="30" width="40" height="2" rx="1"></rect></g>
              </g>
            </svg>
          </div>

          <h1 className="glass-title">Sakshi</h1>
          <p className="glass-sub">Frontend Developer — UI / UX · React · WebGL</p>
        </div>
      </div>
    </div>
  );
};

export default GlassPopup;
