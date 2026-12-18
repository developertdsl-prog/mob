import s from "./page.module.css";

const ROUTE = "M660 600 C 720 560, 740 500, 800 470 S 900 440, 920 380 S 960 280, 1040 250 S 1100 200, 1120 150";

// Grid of streets, rotated slightly so it reads like a real city map.
const streetsA = Array.from({ length: 26 }, (_, i) => i * 56 - 200);
const streetsB = Array.from({ length: 16 }, (_, i) => i * 72 - 120);

/** Animated stand-in for the Dispatch live map: a car following its route to the pickup. */
export function LiveMap() {
  return (
    <svg className={s.map} viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="1200" height="700" fill="#0b0b0d" />
      <g transform="rotate(-18 600 350)" stroke="#18181c" strokeWidth="3">
        {streetsA.map((x) => <line key={`a${x}`} x1={x} y1="-300" x2={x} y2="1000" />)}
        {streetsB.map((y) => <line key={`b${y}`} x1="-300" y1={y} x2="1500" y2={y} />)}
      </g>
      <g transform="rotate(-18 600 350)" stroke="#202026" strokeWidth="7">
        <line x1="-300" y1="300" x2="1500" y2="300" />
        <line x1="440" y1="-300" x2="440" y2="1000" />
        <line x1="900" y1="-300" x2="900" y2="1000" />
      </g>
      <path d="M-20 120 C 200 180, 260 320, 160 460 S 120 680, 260 760" stroke="#121a22" strokeWidth="58" fill="none" />
      <rect x="820" y="420" width="260" height="170" rx="26" fill="#10140f" transform="rotate(-18 950 505)" />
      <text x="70" y="300" className={s.mapLabel}>Schuylkill River</text>
      <text x="470" y="520" className={s.mapLabel}>Center City</text>
      <text x="1000" y="560" className={s.mapLabel}>Park</text>
      <text x="840" y="120" className={s.mapLabel}>Fishtown</text>

      <path d={ROUTE} stroke="#ece6db" strokeOpacity=".16" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d={ROUTE} className={s.routeLine} stroke="#ece6db" strokeWidth="5" fill="none" strokeLinecap="round" pathLength={1} />

      {/* pickup */}
      <g transform="translate(1120 150)">
        <circle r="22" fill="#ece6db" fillOpacity=".12" className={s.pulse} />
        <circle r="11" fill="#fff" />
        <circle r="5" fill="#000" />
      </g>
      {/* where the driver set off */}
      <rect x="651" y="591" width="18" height="18" fill="#000" stroke="#fff" strokeWidth="4" />

      {/* driver */}
      <g>
        <animateMotion dur="14s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear">
          <mpath href="#mob-route" />
        </animateMotion>
        <circle r="16" fill="#3ecf7a" fillOpacity=".22" />
        <circle r="8" fill="#3ecf7a" stroke="#000" strokeWidth="3" />
        <g transform="translate(-226 -52)">
          <rect width="206" height="38" rx="19" fill="#000" stroke="#fff" strokeWidth="2" />
          <circle cx="20" cy="19" r="5" fill="#3ecf7a" />
          <text x="34" y="25" className={s.chip}>Your driver · on the way</text>
        </g>
      </g>
      <path id="mob-route" d={ROUTE} fill="none" />
    </svg>
  );
}
