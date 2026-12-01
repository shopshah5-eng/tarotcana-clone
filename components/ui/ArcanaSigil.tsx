import type { ArcanaCard } from "@/lib/tarot-data";

export function ArcanaSigil({
  sigil,
  className = "h-36 w-36",
}: {
  sigil: ArcanaCard["sigil"];
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="80"
        cy="80"
        r="64"
        stroke="#C89B54"
        strokeOpacity="0.24"
        strokeWidth="0.75"
        strokeDasharray="2 4"
      />
      <circle
        cx="80"
        cy="80"
        r="46"
        stroke="#EDE5D8"
        strokeOpacity="0.16"
        strokeWidth="0.75"
      />

      {sigil === "vesica" && (
        <>
          <circle cx="64" cy="80" r="32" stroke="#C89B54" strokeWidth="1" />
          <circle cx="96" cy="80" r="32" stroke="#C89B54" strokeWidth="1" />
          <circle cx="80" cy="80" r="4" fill="#C89B54" />
        </>
      )}

      {sigil === "monolith" && (
        <>
          <rect
            x="62"
            y="34"
            width="36"
            height="92"
            stroke="#C89B54"
            strokeWidth="1"
          />
          <line
            x1="80"
            y1="20"
            x2="80"
            y2="140"
            stroke="#EDE5D8"
            strokeOpacity="0.45"
            strokeWidth="0.75"
          />
          <polygon
            points="80,52 94,80 80,108 66,80"
            stroke="#C89B54"
            strokeWidth="1"
          />
        </>
      )}

      {sigil === "crescent" && (
        <>
          <path
            d="M92 42A38 38 0 1 0 92 118A29 34 0 1 1 92 42Z"
            stroke="#C89B54"
            strokeWidth="1.1"
          />
          <circle cx="96" cy="80" r="6" stroke="#EDE5D8" strokeWidth="0.9" />
          <line
            x1="34"
            y1="80"
            x2="126"
            y2="80"
            stroke="#C89B54"
            strokeOpacity="0.35"
            strokeWidth="0.75"
          />
        </>
      )}

      {sigil === "axis" && (
        <>
          <rect
            x="48"
            y="48"
            width="64"
            height="64"
            stroke="#C89B54"
            strokeWidth="1"
          />
          <line
            x1="48"
            y1="48"
            x2="112"
            y2="112"
            stroke="#C89B54"
            strokeOpacity="0.55"
            strokeWidth="0.85"
          />
          <line
            x1="112"
            y1="48"
            x2="48"
            y2="112"
            stroke="#C89B54"
            strokeOpacity="0.55"
            strokeWidth="0.85"
          />
          <circle cx="80" cy="80" r="10" fill="#070606" stroke="#C89B54" strokeWidth="1" />
        </>
      )}

      {sigil === "lantern" && (
        <>
          <polygon
            points="80,32 106,62 96,120 64,120 54,62"
            stroke="#C89B54"
            strokeWidth="1"
          />
          <circle cx="80" cy="76" r="10" stroke="#EDE5D8" strokeWidth="1" />
          <circle cx="80" cy="76" r="2.5" fill="#C89B54" />
        </>
      )}

      {sigil === "wheel" && (
        <>
          <circle cx="80" cy="80" r="36" stroke="#C89B54" strokeWidth="1" />
          <circle cx="80" cy="80" r="12" stroke="#C89B54" strokeWidth="1" />
          <line x1="80" y1="34" x2="80" y2="126" stroke="#C89B54" strokeOpacity="0.6" strokeWidth="0.8" />
          <line x1="34" y1="80" x2="126" y2="80" stroke="#C89B54" strokeOpacity="0.6" strokeWidth="0.8" />
          <line x1="47" y1="47" x2="113" y2="113" stroke="#EDE5D8" strokeOpacity="0.3" strokeWidth="0.75" />
          <line x1="113" y1="47" x2="47" y2="113" stroke="#EDE5D8" strokeOpacity="0.3" strokeWidth="0.75" />
        </>
      )}

      {sigil === "pendulum" && (
        <>
          <line x1="40" y1="38" x2="120" y2="38" stroke="#EDE5D8" strokeOpacity="0.5" strokeWidth="0.9" />
          <line x1="80" y1="38" x2="80" y2="108" stroke="#C89B54" strokeWidth="1" />
          <polygon points="80,126 94,104 66,104" stroke="#C89B54" strokeWidth="1" />
        </>
      )}

      {sigil === "alembic" && (
        <>
          <polygon points="80,36 114,98 46,98" stroke="#C89B54" strokeWidth="1" />
          <polygon points="80,124 114,62 46,62" stroke="#EDE5D8" strokeOpacity="0.45" strokeWidth="0.85" />
          <circle cx="80" cy="80" r="5" fill="#C89B54" />
        </>
      )}

      {sigil === "spire" && (
        <>
          <polygon points="80,26 102,126 58,126" stroke="#C89B54" strokeWidth="1" />
          <line x1="48" y1="68" x2="116" y2="46" stroke="#8E2A24" strokeWidth="1.25" />
          <circle cx="80" cy="58" r="3" fill="#C89B54" />
        </>
      )}

      {sigil === "octagram" && (
        <>
          <rect x="52" y="52" width="56" height="56" stroke="#C89B54" strokeWidth="0.95" />
          <rect
            x="52"
            y="52"
            width="56"
            height="56"
            transform="rotate(45 80 80)"
            stroke="#C89B54"
            strokeWidth="0.95"
          />
          <circle cx="80" cy="80" r="6" fill="#C89B54" />
        </>
      )}

      {sigil === "eclipse" && (
        <>
          <circle cx="80" cy="80" r="32" stroke="#C89B54" strokeWidth="1" />
          <circle cx="92" cy="74" r="26" fill="#070606" stroke="#EDE5D8" strokeOpacity="0.35" strokeWidth="0.8" />
        </>
      )}

      {sigil === "helios" && (
        <>
          <circle cx="80" cy="80" r="22" stroke="#C89B54" strokeWidth="1.2" />
          <circle cx="80" cy="80" r="6" fill="#C89B54" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 80 + Math.cos(angle) * 28;
            const y1 = 80 + Math.sin(angle) * 28;
            const x2 = 80 + Math.cos(angle) * 44;
            const y2 = 80 + Math.sin(angle) * 44;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#C89B54"
                strokeOpacity="0.7"
                strokeWidth="0.9"
              />
            );
          })}
        </>
      )}
    </svg>
  );
}
