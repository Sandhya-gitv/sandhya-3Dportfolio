interface ProjectArtworkProps {
  visualKey: 'netflix' | 'train' | 'pomodoro' | 'lung-cnn';
}

export function ProjectArtwork({ visualKey }: ProjectArtworkProps) {
  if (visualKey === 'netflix') {
    return (
      <div
        style={{
          height: '248px',
          background: 'linear-gradient(145deg, #061224 0%, #0B1F3D 58%, #121A3C 100%)',
          position: 'relative',
          padding: '0.95rem 1.05rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.65rem',
          overflow: 'hidden',
        }}
      >
        {/* Atmospheric glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-45px',
            right: '-35px',
            width: '190px',
            height: '190px',
            borderRadius: '999px',
            background: 'radial-gradient(circle, rgba(0, 217, 255, 0.24), transparent 70%)',
          }}
        />

        {/* Studio Window Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            paddingBottom: '0.45rem',
            borderBottom: '1px solid rgba(245, 248, 255, 0.08)',
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '999px', background: '#00D9FF' }} />
            <span className="font-mono" style={{ fontSize: '0.66rem', color: '#00D9FF', letterSpacing: '0.07em' }}>
              POWER BI // CONTENT ANALYTICS
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            {['Genre', 'Year', 'Type'].map((chip) => (
              <span
                key={chip}
                style={{
                  fontSize: '0.62rem',
                  padding: '0.14rem 0.42rem',
                  borderRadius: '6px',
                  background: 'rgba(245, 248, 255, 0.06)',
                  color: '#C5D3EA',
                  border: '1px solid rgba(0, 217, 255, 0.2)',
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Multi-Panel Analytical Canvas */}
        <svg viewBox="0 0 380 165" style={{ width: '100%', height: '168px', zIndex: 1 }} aria-hidden="true">
          <defs>
            <linearGradient id="nfBarCyan" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D9FF" />
              <stop offset="100%" stopColor="#00D9FF" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="nfBarTeal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00C6B8" />
              <stop offset="100%" stopColor="#00C6B8" stopOpacity="0.22" />
            </linearGradient>
            <linearGradient id="nfBarPurple" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8065FF" />
              <stop offset="100%" stopColor="#8065FF" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Top 3 mini structural insight tiles */}
          <rect x="2" y="2" width="114" height="34" rx="7" fill="rgba(11, 28, 56, 0.8)" stroke="rgba(0,217,255,0.22)" />
          <text x="12" y="15" fill="#8FA6C9" fontSize="6.5" fontFamily="JetBrains Mono">CATALOG MIX</text>
          <path d="M 12 29 L 32 24 L 54 27 L 78 19 L 104 22" fill="none" stroke="#00D9FF" strokeWidth="1.8" strokeLinecap="round" />

          <rect x="126" y="2" width="114" height="34" rx="7" fill="rgba(11, 28, 56, 0.8)" stroke="rgba(0,198,184,0.22)" />
          <text x="136" y="15" fill="#8FA6C9" fontSize="6.5" fontFamily="JetBrains Mono">RELEASE TREND</text>
          <path d="M 136 30 L 158 26 L 180 21 L 204 24 L 228 16" fill="none" stroke="#00C6B8" strokeWidth="1.8" strokeLinecap="round" />

          <rect x="250" y="2" width="128" height="34" rx="7" fill="rgba(11, 28, 56, 0.8)" stroke="rgba(128,101,255,0.25)" />
          <text x="260" y="15" fill="#8FA6C9" fontSize="6.5" fontFamily="JetBrains Mono">REGIONAL REACH</text>
          <rect x="260" y="23" width="42" height="5" rx="2.5" fill="#8065FF" />
          <rect x="306" y="23" width="28" height="5" rx="2.5" fill="#00D9FF" />
          <rect x="338" y="23" width="26" height="5" rx="2.5" fill="#00C6B8" />

          {/* Left Main Panel: Grouped Bar + Trend Overlay */}
          <rect x="2" y="44" width="238" height="118" rx="9" fill="rgba(11, 28, 56, 0.72)" stroke="rgba(0,217,255,0.16)" />
          <line x1="14" y1="74" x2="228" y2="74" stroke="rgba(245,248,255,0.06)" strokeDasharray="3 3" />
          <line x1="14" y1="104" x2="228" y2="104" stroke="rgba(245,248,255,0.06)" strokeDasharray="3 3" />
          <line x1="14" y1="144" x2="228" y2="144" stroke="rgba(245,248,255,0.14)" />

          <rect x="22" y="96" width="15" height="48" rx="3.5" fill="url(#nfBarCyan)" />
          <rect x="44" y="76" width="15" height="68" rx="3.5" fill="url(#nfBarTeal)" />
          <rect x="66" y="106" width="15" height="38" rx="3.5" fill="url(#nfBarPurple)" />
          <rect x="92" y="66" width="15" height="78" rx="3.5" fill="url(#nfBarCyan)" />
          <rect x="114" y="84" width="15" height="60" rx="3.5" fill="url(#nfBarTeal)" />
          <rect x="140" y="56" width="15" height="88" rx="3.5" fill="url(#nfBarCyan)" />
          <rect x="162" y="90" width="15" height="54" rx="3.5" fill="url(#nfBarPurple)" />
          <rect x="188" y="70" width="15" height="74" rx="3.5" fill="url(#nfBarTeal)" />
          <rect x="210" y="62" width="15" height="82" rx="3.5" fill="url(#nfBarCyan)" />

          <path
            d="M 29 94 Q 78 68, 118 78 T 217 58"
            fill="none"
            stroke="#F5F8FF"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.88"
          />
          <circle cx="118" cy="78" r="3" fill="#00D9FF" />
          <circle cx="217" cy="58" r="3.5" fill="#00C6B8" />

          {/* Right Panel: Donut Split + Category Bars */}
          <rect x="250" y="44" width="128" height="118" rx="9" fill="rgba(11, 28, 56, 0.72)" stroke="rgba(128,101,255,0.2)" />
          <circle cx="314" cy="88" r="27" fill="none" stroke="rgba(245,248,255,0.08)" strokeWidth="9" />
          <circle
            cx="314"
            cy="88"
            r="27"
            fill="none"
            stroke="#00D9FF"
            strokeWidth="9"
            strokeDasharray="106 170"
            strokeLinecap="round"
            transform="rotate(-90 314 88)"
          />
          <circle
            cx="314"
            cy="88"
            r="27"
            fill="none"
            stroke="#8065FF"
            strokeWidth="9"
            strokeDasharray="52 170"
            strokeDashoffset="-112"
            strokeLinecap="round"
            transform="rotate(-90 314 88)"
          />
          <text x="314" y="86" textAnchor="middle" fill="#F5F8FF" fontSize="7" fontFamily="JetBrains Mono">CONTENT</text>
          <text x="314" y="96" textAnchor="middle" fill="#8FA6C9" fontSize="6" fontFamily="JetBrains Mono">SPLIT</text>

          {/* Horizontal genre indicator bars */}
          <rect x="266" y="130" width="96" height="5" rx="2.5" fill="rgba(245,248,255,0.08)" />
          <rect x="266" y="130" width="74" height="5" rx="2.5" fill="#00D9FF" />
          <rect x="266" y="142" width="96" height="5" rx="2.5" fill="rgba(245,248,255,0.08)" />
          <rect x="266" y="142" width="54" height="5" rx="2.5" fill="#00C6B8" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'train') {
    return (
      <div
        style={{
          height: '248px',
          background: 'linear-gradient(145deg, #061425 0%, #082339 56%, #0D1C3A 100%)',
          position: 'relative',
          padding: '0.95rem 1.05rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.65rem',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-45px',
            left: '-20px',
            width: '190px',
            height: '190px',
            borderRadius: '999px',
            background: 'radial-gradient(circle, rgba(0, 198, 184, 0.24), transparent 70%)',
          }}
        />

        {/* Console Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            paddingBottom: '0.45rem',
            borderBottom: '1px solid rgba(245, 248, 255, 0.08)',
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '999px', background: '#00C6B8' }} />
            <span className="font-mono" style={{ fontSize: '0.66rem', color: '#00C6B8', letterSpacing: '0.07em' }}>
              PYTHON // ETA FORECAST MODEL
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            {['Features', 'ML', 'ETA'].map((chip) => (
              <span
                key={chip}
                style={{
                  fontSize: '0.62rem',
                  padding: '0.14rem 0.42rem',
                  borderRadius: '6px',
                  background: 'rgba(0, 198, 184, 0.12)',
                  color: '#F5F8FF',
                  border: '1px solid rgba(0, 198, 184, 0.26)',
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 380 165" style={{ width: '100%', height: '168px', zIndex: 1 }} aria-hidden="true">
          <defs>
            <linearGradient id="etaRibbon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00C6B8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#00C6B8" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Top Railway Corridor Bar */}
          <rect x="2" y="2" width="376" height="38" rx="8" fill="rgba(11, 28, 56, 0.78)" stroke="rgba(0,198,184,0.2)" />
          <line x1="36" y1="21" x2="344" y2="21" stroke="rgba(245,248,255,0.16)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="36" y1="21" x2="212" y2="21" stroke="#00D9FF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="212" y1="21" x2="344" y2="21" stroke="#00C6B8" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />

          {[
            { x: 36, label: 'ORIGIN', color: '#00D9FF' },
            { x: 124, label: 'STOP A', color: '#00D9FF' },
            { x: 212, label: 'TRANSIT', color: '#00D9FF' },
            { x: 344, label: 'ETA', color: '#00C6B8' },
          ].map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy="21" r="5" fill="#071426" stroke={node.color} strokeWidth="2.4" />
              <text x={node.x} y="34" textAnchor="middle" fill="#8FA6C9" fontSize="6" fontFamily="JetBrains Mono">
                {node.label}
              </text>
            </g>
          ))}

          {/* Main Forecast Chart Panel */}
          <rect x="2" y="48" width="376" height="114" rx="9" fill="rgba(11, 28, 56, 0.72)" stroke="rgba(0,217,255,0.18)" />
          <text x="16" y="64" fill="#F5F8FF" fontSize="7" fontFamily="JetBrains Mono">ACTUAL VS FORECAST ARRIVAL TRAJECTORY</text>

          {/* Grid */}
          <line x1="16" y1="84" x2="364" y2="84" stroke="rgba(245,248,255,0.06)" />
          <line x1="16" y1="112" x2="364" y2="112" stroke="rgba(245,248,255,0.06)" />
          <line x1="16" y1="140" x2="364" y2="140" stroke="rgba(245,248,255,0.14)" />

          {/* Confidence corridor band around prediction */}
          <path
            d="M 196 104 C 248 110, 294 74, 356 66 L 356 88 C 294 94, 248 126, 196 104 Z"
            fill="rgba(0, 198, 184, 0.16)"
          />

          {/* Area fill */}
          <path
            d="M 24 134 C 82 126, 134 94, 196 104 C 248 112, 294 82, 356 76 L 356 140 L 24 140 Z"
            fill="url(#etaRibbon)"
          />

          {/* Historical actual curve */}
          <path
            d="M 24 134 C 82 126, 134 94, 196 104"
            fill="none"
            stroke="#00D9FF"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Predicted trajectory */}
          <path
            d="M 196 104 C 248 112, 294 82, 356 76"
            fill="none"
            stroke="#00C6B8"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />

          <circle cx="24" cy="134" r="4" fill="#00D9FF" />
          <circle cx="110" cy="108" r="4" fill="#00D9FF" />
          <circle cx="196" cy="104" r="5" fill="#F5F8FF" stroke="#00D9FF" strokeWidth="2.2" />
          <circle cx="278" cy="90" r="4" fill="#00C6B8" />
          <circle cx="356" cy="76" r="4.5" fill="#00C6B8" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'lung-cnn') {
    return (
      <div
        style={{
          height: '248px',
          background: 'linear-gradient(145deg, #061326 0%, #0C1B3B 54%, #181744 100%)',
          position: 'relative',
          padding: '0.95rem 1.05rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '0.65rem',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-40px',
            left: '-30px',
            width: '185px',
            height: '185px',
            borderRadius: '999px',
            background: 'radial-gradient(circle, rgba(0, 217, 255, 0.2), transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '-45px',
            right: '-25px',
            width: '185px',
            height: '185px',
            borderRadius: '999px',
            background: 'radial-gradient(circle, rgba(128, 101, 255, 0.25), transparent 70%)',
          }}
        />

        {/* Medical AI Console Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            paddingBottom: '0.45rem',
            borderBottom: '1px solid rgba(245, 248, 255, 0.08)',
            zIndex: 1,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '999px', background: '#00D9FF' }} />
            <span className="font-mono" style={{ fontSize: '0.66rem', color: '#00D9FF', letterSpacing: '0.07em' }}>
              CNN // CT SCAN CLASSIFIER
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.3rem' }}>
            {['OpenCV', 'Keras'].map((chip) => (
              <span
                key={chip}
                style={{
                  fontSize: '0.62rem',
                  padding: '0.14rem 0.42rem',
                  borderRadius: '6px',
                  background: 'rgba(128, 101, 255, 0.16)',
                  color: '#F5F8FF',
                  border: '1px solid rgba(128, 101, 255, 0.34)',
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Left CT Scan Visualization + Right CNN Architecture & 3 Classes */}
        <svg viewBox="0 0 380 165" style={{ width: '100%', height: '168px', zIndex: 1 }} aria-hidden="true">
          <defs>
            <radialGradient id="ctCore" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.22" />
              <stop offset="70%" stopColor="#8065FF" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#071426" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Left CT Axial Viewport */}
          <rect x="2" y="4" width="158" height="156" rx="10" fill="rgba(7, 20, 38, 0.8)" stroke="rgba(0,217,255,0.26)" />
          <circle cx="81" cy="76" r="56" fill="url(#ctCore)" stroke="rgba(0,217,255,0.28)" strokeWidth="1.2" />
          <circle cx="81" cy="76" r="42" fill="none" stroke="rgba(128,101,255,0.26)" strokeDasharray="3 4" />

          {/* Stylized Thoracic Lung Lobes Silhouette */}
          <path
            d="M 75 48 C 58 50, 48 66, 50 86 C 51 98, 63 102, 74 94 C 77 91, 77 56, 75 48 Z"
            fill="rgba(0, 217, 255, 0.12)"
            stroke="#00D9FF"
            strokeWidth="1.3"
          />
          <path
            d="M 87 48 C 104 50, 114 66, 112 86 C 111 98, 99 102, 88 94 C 85 91, 85 56, 87 48 Z"
            fill="rgba(128, 101, 255, 0.14)"
            stroke="#8065FF"
            strokeWidth="1.3"
          />

          {/* Scan Reticle & ROI */}
          <line x1="25" y1="76" x2="137" y2="76" stroke="rgba(0, 217, 255, 0.22)" strokeDasharray="2 3" />
          <line x1="81" y1="20" x2="81" y2="132" stroke="rgba(0, 217, 255, 0.22)" strokeDasharray="2 3" />
          <circle cx="99" cy="73" r="9" fill="none" stroke="#00C6B8" strokeWidth="1.5" />
          <circle cx="99" cy="73" r="2.5" fill="#00D9FF" />

          <text x="81" y="149" textAnchor="middle" fill="#8FA6C9" fontSize="6.5" fontFamily="JetBrains Mono">
            CT AXIAL SLICE // ROI
          </text>

          {/* Right Top: CNN Pipeline Nodes */}
          <rect x="170" y="4" width="208" height="78" rx="10" fill="rgba(11, 28, 56, 0.78)" stroke="rgba(128,101,255,0.28)" />
          <text x="182" y="20" fill="#B4A6FF" fontSize="6.5" fontFamily="JetBrains Mono">
            CONVOLUTIONAL NEURAL PIPELINE
          </text>

          {/* CNN Layer Connections */}
          {[36, 48, 60].map((y1) =>
            [36, 48, 60].map((y2) => (
              <line
                key={`${y1}-${y2}`}
                x1="202"
                y1={y1}
                x2="246"
                y2={y2}
                stroke="rgba(0, 217, 255, 0.25)"
                strokeWidth="0.9"
              />
            ))
          )}
          {[36, 48, 60].map((y1) =>
            [40, 56].map((y2) => (
              <line
                key={`b-${y1}-${y2}`}
                x1="246"
                y1={y1}
                x2="294"
                y2={y2}
                stroke="rgba(128, 101, 255, 0.35)"
                strokeWidth="0.9"
              />
            ))
          )}
          {[40, 56].map((y1) =>
            [36, 48, 60].map((y2) => (
              <line
                key={`c-${y1}-${y2}`}
                x1="294"
                y1={y1}
                x2="342"
                y2={y2}
                stroke="rgba(0, 198, 184, 0.35)"
                strokeWidth="0.9"
              />
            ))
          )}

          {/* Layer Nodes */}
          {[36, 48, 60].map((cy) => (
            <circle key={`l1-${cy}`} cx="202" cy={cy} r="3.5" fill="#00D9FF" />
          ))}
          {[36, 48, 60].map((cy) => (
            <circle key={`l2-${cy}`} cx="246" cy={cy} r="3.5" fill="#8065FF" />
          ))}
          {[40, 56].map((cy) => (
            <circle key={`l3-${cy}`} cx="294" cy={cy} r="4" fill="#00C6B8" />
          ))}
          {[36, 48, 60].map((cy) => (
            <circle key={`l4-${cy}`} cx="342" cy={cy} r="3.5" fill="#F5F8FF" stroke="#00D9FF" strokeWidth="1.2" />
          ))}

          <text x="202" y="74" textAnchor="middle" fill="#8FA6C9" fontSize="5.5" fontFamily="JetBrains Mono">INPUT</text>
          <text x="246" y="74" textAnchor="middle" fill="#8FA6C9" fontSize="5.5" fontFamily="JetBrains Mono">CONV2D</text>
          <text x="294" y="74" textAnchor="middle" fill="#8FA6C9" fontSize="5.5" fontFamily="JetBrains Mono">DENSE</text>
          <text x="342" y="74" textAnchor="middle" fill="#00D9FF" fontSize="5.5" fontFamily="JetBrains Mono">3-CLASS</text>

          {/* Right Bottom: 3 Classification Categories (No Fake Percentages) */}
          <rect x="170" y="90" width="208" height="70" rx="10" fill="rgba(11, 28, 56, 0.78)" stroke="rgba(0,217,255,0.2)" />
          <text x="182" y="106" fill="#F5F8FF" fontSize="6.5" fontFamily="JetBrains Mono">
            TARGET CATEGORIES
          </text>

          {[
            { label: 'Normal', x: 182, color: '#00C6B8' },
            { label: 'Benign', x: 246, color: '#00D9FF' },
            { label: 'Malignant', x: 310, color: '#8065FF' },
          ].map((cat) => (
            <g key={cat.label}>
              <rect
                x={cat.x}
                y="116"
                width="56"
                height="30"
                rx="6"
                fill="rgba(7, 20, 38, 0.75)"
                stroke={cat.color}
                strokeOpacity="0.5"
              />
              <circle cx={cat.x + 11} cy="131" r="3" fill={cat.color} />
              <text x={cat.x + 17} y="133.5" fill="#F5F8FF" fontSize="6.5" fontFamily="JetBrains Mono">
                {cat.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div
      style={{
        height: '248px',
        background: 'linear-gradient(145deg, #091329 0%, #141B3E 56%, #1D1845 100%)',
        position: 'relative',
        padding: '0.95rem 1.05rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '0.65rem',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-35px',
          right: '-30px',
          width: '195px',
          height: '195px',
          borderRadius: '999px',
          background: 'radial-gradient(circle, rgba(128, 101, 255, 0.3), transparent 70%)',
        }}
      />

      {/* App Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          paddingBottom: '0.45rem',
          borderBottom: '1px solid rgba(245, 248, 255, 0.08)',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '999px', background: '#8065FF' }} />
          <span className="font-mono" style={{ fontSize: '0.66rem', color: '#B4A6FF', letterSpacing: '0.07em' }}>
            REACT // PRODUCTIVITY INTERFACE
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.3rem' }}>
          {['Focus', 'Break'].map((mode, idx) => (
            <span
              key={mode}
              style={{
                fontSize: '0.62rem',
                padding: '0.14rem 0.45rem',
                borderRadius: '6px',
                background: idx === 0 ? 'rgba(128, 101, 255, 0.25)' : 'rgba(245, 248, 255, 0.06)',
                color: '#F5F8FF',
                border: idx === 0 ? '1px solid rgba(128, 101, 255, 0.45)' : '1px solid transparent',
              }}
            >
              {mode}
            </span>
          ))}
        </div>
      </div>

      {/* Layered Timer Showcase */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          alignItems: 'center',
          gap: '1rem',
          flex: 1,
          zIndex: 1,
        }}
      >
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <svg viewBox="0 0 130 130" style={{ width: '132px', height: '132px' }} aria-hidden="true">
            <defs>
              <linearGradient id="pomoRingUpgrade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00D9FF" />
                <stop offset="52%" stopColor="#8065FF" />
                <stop offset="100%" stopColor="#00C6B8" />
              </linearGradient>
            </defs>
            <circle cx="65" cy="65" r="56" fill="none" stroke="rgba(128,101,255,0.18)" strokeWidth="1.5" strokeDasharray="3 5" />
            <circle cx="65" cy="65" r="46" fill="rgba(7, 20, 38, 0.65)" stroke="rgba(245,248,255,0.1)" strokeWidth="8" />
            <circle
              cx="65"
              cy="65"
              r="46"
              fill="none"
              stroke="url(#pomoRingUpgrade)"
              strokeWidth="8"
              strokeDasharray="224 289"
              strokeLinecap="round"
              transform="rotate(-90 65 65)"
            />
            <text
              x="65"
              y="64"
              textAnchor="middle"
              fill="#F5F8FF"
              fontSize="19"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              25:00
            </text>
            <text x="65" y="80" textAnchor="middle" fill="#8FA6C9" fontSize="7.5" fontFamily="JetBrains Mono">
              DEEP FOCUS
            </text>
          </svg>
        </div>

        <div style={{ display: 'grid', gap: '0.55rem' }}>
          <div
            style={{
              padding: '0.55rem 0.7rem',
              borderRadius: '10px',
              background: 'rgba(7, 20, 38, 0.55)',
              border: '1px solid rgba(128, 101, 255, 0.28)',
            }}
          >
            <div className="font-mono" style={{ fontSize: '0.62rem', color: '#00D9FF', marginBottom: '0.2rem' }}>
              SESSION RHYTHM
            </div>
            <div style={{ fontSize: '0.76rem', color: '#F5F8FF', fontWeight: 600 }}>
              Work · Short · Long Break
            </div>
          </div>

          <div
            style={{
              padding: '0.5rem 0.7rem',
              borderRadius: '10px',
              background: 'rgba(7, 20, 38, 0.45)',
              border: '1px solid rgba(245, 248, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span className="font-mono" style={{ fontSize: '0.64rem', color: '#C5D3EA' }}>
              Cycle Progress
            </span>
            <div style={{ display: 'flex', gap: '4px' }}>
              <span style={{ width: '10px', height: '5px', borderRadius: '99px', background: '#00D9FF' }} />
              <span style={{ width: '10px', height: '5px', borderRadius: '99px', background: '#8065FF' }} />
              <span style={{ width: '10px', height: '5px', borderRadius: '99px', background: 'rgba(245,248,255,0.18)' }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.45rem' }}>
            <span
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '0.38rem 0.6rem',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, #8065FF, #00D9FF)',
                color: '#04101E',
                fontWeight: 700,
                fontSize: '0.72rem',
              }}
            >
              Start
            </span>
            <span
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '0.38rem 0.6rem',
                borderRadius: '8px',
                background: 'rgba(245, 248, 255, 0.08)',
                color: '#C5D3EA',
                fontSize: '0.72rem',
              }}
            >
              Reset
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
