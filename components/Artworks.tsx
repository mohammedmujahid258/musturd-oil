import React from "react";

export function BrandLogoMark({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="22" fill="#D49B1A" fillOpacity="0.14" stroke="#B85D19" strokeWidth="1.5" />
      {/* Golden drop */}
      <path
        d="M24 9C24 9 14 21.5 14 28.5C14 34.299 18.477 39 24 39C29.523 39 34 34.299 34 28.5C34 21.5 24 9 24 9Z"
        fill="url(#dropGrad)"
        stroke="#7C3F0E"
        strokeWidth="1.5"
      />
      {/* Mustard blossom inside */}
      <circle cx="24" cy="28" r="2.2" fill="#FFF8E7" />
      <circle cx="24" cy="23.5" r="1.8" fill="#FFF8E7" fillOpacity="0.85" />
      <circle cx="24" cy="32.5" r="1.8" fill="#FFF8E7" fillOpacity="0.85" />
      <circle cx="19.5" cy="28" r="1.8" fill="#FFF8E7" fillOpacity="0.85" />
      <circle cx="28.5" cy="28" r="1.8" fill="#FFF8E7" fillOpacity="0.85" />
      <defs>
        <linearGradient id="dropGrad" x1="16" y1="12" x2="32" y2="39" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5C438" />
          <stop offset="0.6" stopColor="#D49B1A" />
          <stop offset="1" stopColor="#9A4D12" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function HeroEditorialArtwork() {
  return (
    <svg
      viewBox="0 0 640 560"
      fill="none"
      className="w-full h-auto drop-shadow-sm"
      role="img"
      aria-label="Illustration of an amber apothecary bottle of Sona Sarson wood-pressed mustard oil alongside golden mustard blossoms, brass bowl, and heirloom mustard seeds"
    >
      <defs>
        <radialGradient id="sunGlow" cx="50%" cy="45%" r="52%">
          <stop offset="0%" stopColor="#F6D05A" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#E4A827" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FAF6EC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="amberBottle" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D87D20" />
          <stop offset="40%" stopColor="#9E4810" />
          <stop offset="100%" stopColor="#4F2107" />
        </linearGradient>
        <linearGradient id="oilGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F9CC42" />
          <stop offset="100%" stopColor="#C47414" />
        </linearGradient>
        <linearGradient id="brassBowl" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8F6319" />
          <stop offset="35%" stopColor="#E5B94C" />
          <stop offset="70%" stopColor="#C58E27" />
          <stop offset="100%" stopColor="#704B10" />
        </linearGradient>
      </defs>

      {/* Warm aura */}
      <circle cx="330" cy="270" r="245" fill="url(#sunGlow)" />
      {/* Subtle botanical arch */}
      <path
        d="M120 465C120 275 215 110 330 110C445 110 540 275 540 465"
        stroke="#B85D19"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />

      {/* Mustard stem & yellow blossoms (left background) */}
      <g>
        <path d="M168 460C160 370 155 295 190 190" stroke="#3A4F2B" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M165 340C140 318 122 308 104 312" stroke="#3A4F2B" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M172 280C196 258 212 248 228 248" stroke="#3A4F2B" strokeWidth="2.2" strokeLinecap="round" />
        {/* Leaves */}
        <path d="M148 370C115 358 102 380 125 398C142 410 156 392 148 370Z" fill="#4C6638" fillOpacity="0.88" />
        <path d="M180 315C210 296 228 318 205 335C190 347 174 333 180 315Z" fill="#5D7B44" fillOpacity="0.85" />
        {/* Blossom cluster 1 */}
        {[
          { cx: 190, cy: 185, r: 11 },
          { cx: 170, cy: 200, r: 9 },
          { cx: 210, cy: 202, r: 9 },
          { cx: 185, cy: 222, r: 8 },
          { cx: 102, cy: 310, r: 9 },
          { cx: 230, cy: 245, r: 8.5 },
        ].map((f, idx) => (
          <g key={idx} transform={`translate(${f.cx}, ${f.cy})`}>
            <circle cx="0" cy={-f.r} r={f.r * 0.65} fill="#F4C531" />
            <circle cx="0" cy={f.r} r={f.r * 0.65} fill="#F4C531" />
            <circle cx={-f.r} cy="0" r={f.r * 0.65} fill="#E6AE1E" />
            <circle cx={f.r} cy="0" r={f.r * 0.65} fill="#E6AE1E" />
            <circle cx="0" cy="0" r={f.r * 0.42} fill="#7B4611" />
          </g>
        ))}
      </g>

      {/* Mustard stem & seed pods (right) */}
      <g>
        <path d="M482 462C492 380 500 305 470 212" stroke="#3A4F2B" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M488 320C512 300 532 288 544 270" stroke="#3A4F2B" strokeWidth="2" strokeLinecap="round" />
        <path d="M478 265C452 246 442 232 436 218" stroke="#3A4F2B" strokeWidth="2" strokeLinecap="round" />
        {/* Seed pods (siliquae) */}
        <path d="M470 212C462 190 465 170 472 156" stroke="#7A8C43" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M544 270C554 252 560 236 560 220" stroke="#7A8C43" strokeWidth="4" strokeLinecap="round" />
        <path d="M436 218C426 200 420 186 420 172" stroke="#7A8C43" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Linen stone pedestal */}
      <ellipse cx="330" cy="468" rx="225" ry="28" fill="#E8DEC8" />
      <ellipse cx="330" cy="462" rx="210" ry="22" fill="#F2EAD9" />

      {/* Tall Apothecary Bottle */}
      <g>
        {/* Shadow */}
        <ellipse cx="324" cy="460" rx="76" ry="14" fill="#3B240E" fillOpacity="0.18" />
        {/* Cork & wooden collar */}
        <rect x="297" y="92" width="54" height="32" rx="6" fill="#7D4C22" />
        <rect x="297" y="92" width="54" height="10" rx="4" fill="#A06733" />
        {/* Wax seal ribbon */}
        <path d="M294 122H354V142C354 142 344 148 338 140C332 132 325 148 318 142C312 136 304 146 294 139V122Z" fill="#B85D19" />
        {/* Bottle neck & shoulders */}
        <path
          d="M299 138H349V176C349 194 396 208 396 248V436C396 450 384 460 368 460H280C264 460 252 450 252 436V248C252 208 299 194 299 176V138Z"
          fill="url(#amberBottle)"
        />
        {/* Golden oil luminous core inside glass */}
        <path
          d="M265 256C265 232 292 216 324 216C356 216 383 232 383 256V432C383 442 374 448 364 448H284C274 448 265 442 265 432V256Z"
          fill="url(#oilGlow)"
          fillOpacity="0.48"
        />
        {/* Vertical glass highlight */}
        <rect x="266" y="246" width="12" height="184" rx="6" fill="#FFF7DF" fillOpacity="0.28" />
        <rect x="372" y="256" width="5" height="162" rx="2.5" fill="#FFF7DF" fillOpacity="0.16" />

        {/* Cream Paper Heritage Label */}
        <rect x="264" y="274" width="120" height="142" rx="4" fill="#FCF8EE" stroke="#D8C8A8" strokeWidth="1.5" />
        <rect x="270" y="280" width="108" height="130" rx="2" fill="none" stroke="#B85D19" strokeOpacity="0.45" strokeWidth="1" />
        <text x="324" y="304" textAnchor="middle" fill="#8C3B14" fontSize="9" fontWeight="700" letterSpacing="2">
          EST. 1984 · BHARATPUR
        </text>
        <text x="324" y="330" textAnchor="middle" fill="#1C1912" fontSize="18" fontWeight="700" fontFamily="Georgia, serif">
          Sona Sarson
        </text>
        <line x1="286" y1="340" x2="362" y2="340" stroke="#D49B1A" strokeWidth="1.2" />
        <text x="324" y="357" textAnchor="middle" fill="#4B4333" fontSize="9.5" fontWeight="600">
          WOOD-PRESSED
        </text>
        <text x="324" y="371" textAnchor="middle" fill="#4B4333" fontSize="9.5" fontWeight="600">
          KACHI GHANI
        </text>
        <rect x="289" y="384" width="70" height="16" rx="8" fill="#1C1912" />
        <text x="324" y="395" textAnchor="middle" fill="#F6D05A" fontSize="8" fontWeight="700" letterSpacing="1">
          BATCH #RJ-408
        </text>
      </g>

      {/* Hammered Brass Oil Bowl (foreground right) */}
      <g>
        <ellipse cx="436" cy="466" rx="56" ry="11" fill="#3B240E" fillOpacity="0.2" />
        <path d="M380 420C380 452 405 466 436 466C467 466 492 452 492 420H380Z" fill="url(#brassBowl)" />
        <ellipse cx="436" cy="420" rx="56" ry="13" fill="#B57E1E" stroke="#6E4A10" strokeWidth="1.5" />
        <ellipse cx="436" cy="421" rx="48" ry="9.5" fill="#F5C438" />
        <ellipse cx="426" cy="419" rx="18" ry="3.5" fill="#FFF6C9" fillOpacity="0.65" />
      </g>

      {/* Scattered Black & Yellow Mustard Seeds */}
      <g>
        {[
          { x: 215, y: 458, r: 4, c: "#2E241B" },
          { x: 226, y: 465, r: 3.5, c: "#D99F1A" },
          { x: 238, y: 454, r: 3.8, c: "#3B2C20" },
          { x: 205, y: 466, r: 3.2, c: "#E1AA24" },
          { x: 248, y: 467, r: 3.4, c: "#2E241B" },
          { x: 382, y: 469, r: 3.5, c: "#D99F1A" },
          { x: 371, y: 463, r: 3.8, c: "#3B2C20" },
          { x: 505, y: 458, r: 3.8, c: "#2E241B" },
          { x: 516, y: 465, r: 3.2, c: "#E1AA24" },
          { x: 496, y: 467, r: 3.4, c: "#3B2C20" },
        ].map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.c} />
        ))}
      </g>
    </svg>
  );
}

export function ProductBottleArtwork({
  tone,
  accentColor,
  labelTitle,
}: {
  tone: "amber" | "gold" | "tin" | "reserve";
  accentColor: string;
  labelTitle: string;
}) {
  if (tone === "tin") {
    return (
      <svg viewBox="0 0 220 240" fill="none" className="w-full h-48 mx-auto" aria-hidden="true">
        <ellipse cx="110" cy="214" rx="58" ry="10" fill="#1C1912" fillOpacity="0.14" />
        {/* Tin handle */}
        <path d="M90 36C90 26 130 26 130 36" stroke="#5A5243" strokeWidth="4" strokeLinecap="round" />
        {/* Tin spout */}
        <rect x="132" y="34" width="16" height="10" rx="2" fill="#B85D19" />
        {/* Tin body */}
        <rect x="56" y="42" width="108" height="168" rx="8" fill="#E6D5A7" stroke="#8C7341" strokeWidth="2" />
        <rect x="64" y="42" width="18" height="168" fill="#FFF9E6" fillOpacity="0.35" />
        {/* Band */}
        <rect x="56" y="80" width="108" height="90" fill="#FCF8EE" />
        <rect x="56" y="80" width="108" height="6" fill={accentColor} />
        <rect x="56" y="164" width="108" height="6" fill={accentColor} />
        <circle cx="110" cy="112" r="14" fill="#D49B1A" fillOpacity="0.2" stroke={accentColor} strokeWidth="1.5" />
        <path d="M110 103C110 103 103 111 103 116C103 119.8 106.1 123 110 123C113.9 123 117 119.8 117 116C117 111 110 103 110 103Z" fill="#D49B1A" />
        <text x="110" y="142" textAnchor="middle" fill="#1C1912" fontSize="11" fontWeight="700" fontFamily="Georgia, serif">
          {labelTitle.split(" ").slice(0, 2).join(" ")}
        </text>
        <text x="110" y="155" textAnchor="middle" fill="#5D5342" fontSize="8" fontWeight="600" letterSpacing="1">
          MILLHOUSE TIN
        </text>
      </svg>
    );
  }

  const glassFill =
    tone === "gold" ? "#E8AF2A" : tone === "reserve" ? "#7C2D0D" : "#9E4810";
  const highlightFill = tone === "gold" ? "#FFF2B2" : "#F8C954";

  return (
    <svg viewBox="0 0 220 240" fill="none" className="w-full h-48 mx-auto" aria-hidden="true">
      <ellipse cx="110" cy="216" rx="44" ry="9" fill="#1C1912" fillOpacity="0.14" />
      {/* Cork */}
      <rect x="96" y="22" width="28" height="18" rx="4" fill="#7D4C22" />
      {/* Neck seal */}
      <rect x="94" y="38" width="32" height="11" rx="2" fill={accentColor} />
      {/* Bottle silhouette */}
      <path
        d="M97 46H123V66C123 76 148 84 148 105V202C148 210 141 215 133 215H87C79 215 72 210 72 202V105C72 84 97 76 97 66V46Z"
        fill={glassFill}
      />
      {/* Oil shimmer */}
      <path
        d="M79 109C79 97 92 89 110 89C128 89 141 97 141 109V199C141 205 136 208 130 208H90C84 208 79 205 79 199V109Z"
        fill={highlightFill}
        fillOpacity="0.32"
      />
      <rect x="80" y="106" width="7" height="90" rx="3.5" fill="#FFFDF5" fillOpacity="0.35" />
      {/* Label */}
      <rect x="78" y="118" width="64" height="72" rx="3" fill="#FCF8EE" stroke="#DFD0B2" strokeWidth="1" />
      <rect x="82" y="122" width="56" height="64" rx="1.5" fill="none" stroke={accentColor} strokeOpacity="0.4" strokeWidth="1" />
      <circle cx="110" cy="136" r="6" fill="#D49B1A" fillOpacity="0.25" />
      <circle cx="110" cy="136" r="2.8" fill={accentColor} />
      <text x="110" y="155" textAnchor="middle" fill="#1C1912" fontSize="10" fontWeight="700" fontFamily="Georgia, serif">
        {labelTitle.split(" ").slice(0, 2).join(" ")}
      </text>
      <text x="110" y="168" textAnchor="middle" fill="#635845" fontSize="7" fontWeight="600" letterSpacing="1">
        KACHI GHANI
      </text>
      <rect x="91" y="175" width="38" height="8" rx="4" fill={accentColor} />
    </svg>
  );
}

export function KolhuDiagramArtwork() {
  return (
    <svg
      viewBox="0 0 520 380"
      fill="none"
      className="w-full h-auto rounded-2xl border border-amber-900/15 bg-[#F4ECD8]"
      role="img"
      aria-label="Technical illustration of a traditional Babool-wood Lakdi Kolhu oil press extracting golden mustard oil below 38 degrees Celsius"
    >
      <rect width="520" height="380" fill="#F4ECD8" />
      {/* Grid lines */}
      <path d="M0 76H520M0 152H520M0 228H520M0 304H520" stroke="#B85D19" strokeOpacity="0.08" />
      <path d="M104 0V380M208 0V380M312 0V380M416 0V380" stroke="#B85D19" strokeOpacity="0.08" />

      {/* Ground stone plinth */}
      <rect x="80" y="310" width="360" height="24" rx="4" fill="#C9BCA2" />

      {/* Outer Babool Wood Mortar */}
      <path d="M150 130H350L334 310H166L150 130Z" fill="#6F4423" stroke="#452811" strokeWidth="2.5" />
      {/* Inner cavity cutaway */}
      <path d="M178 130H322L305 270C302 288 282 296 250 296C218 296 198 288 195 270L178 130Z" fill="#3B2312" />

      {/* Seed bed inside cavity */}
      <path d="M188 205C210 218 290 218 312 205L304 270C300 286 280 294 250 294C220 294 200 286 196 270L188 205Z" fill="#D49B1A" fillOpacity="0.35" />
      {[
        [204, 224], [216, 232], [228, 220], [272, 226], [286, 234], [295, 220],
        [212, 248], [225, 258], [276, 255], [289, 244], [250, 276],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.5" fill={i % 2 === 0 ? "#2E241B" : "#E5AE24"} />
      ))}

      {/* Wooden Pestle (Latth) */}
      <path d="M236 52L272 52L262 276C260 285 240 285 238 276L236 52Z" fill="#9D6234" stroke="#452811" strokeWidth="2.5" />
      <rect x="228" y="42" width="52" height="14" rx="4" fill="#5A3316" />

      {/* Rotation Sweep Arm */}
      <path d="M268 78L405 148L396 164L262 94Z" fill="#8A542B" stroke="#452811" strokeWidth="2" />
      <circle cx="253" cy="84" r="10" fill="#D49B1A" stroke="#452811" strokeWidth="2" />

      {/* Copper Drip Spout & Vessel */}
      <path d="M332 254H396V266H332V254Z" fill="#B85D19" />
      <path d="M390 266C390 278 390 286 390 294" stroke="#F5C438" strokeWidth="5" strokeLinecap="round" />
      {/* Copper pot */}
      <path d="M366 292H414L408 326C407 332 373 332 372 326L366 292Z" fill="#C46B27" stroke="#6E350B" strokeWidth="2" />
      <ellipse cx="390" cy="292" rx="24" ry="5.5" fill="#F5C438" />

      {/* Annotations */}
      <g fontFamily="monospace" fontSize="11" fill="#3C2A1A" fontWeight="600">
        <line x1="254" y1="36" x2="254" y2="20" stroke="#3C2A1A" strokeDasharray="3 3" />
        <text x="254" y="16" textAnchor="middle">11 RPM SLOW PESTLE</text>

        <line x1="154" y1="190" x2="72" y2="190" stroke="#3C2A1A" strokeDasharray="3 3" />
        <text x="68" y="186" textAnchor="end">BABOOL</text>
        <text x="68" y="200" textAnchor="end">WOOD WALL</text>

        <text x="390" y="352" textAnchor="middle" fill="#8C3B14">FIRST-PRESS OIL &lt; 38°C</text>
      </g>
    </svg>
  );
}
