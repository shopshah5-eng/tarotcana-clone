"use client";

export function SunMoonMotif({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="14" stroke="#B99A6A" strokeWidth="1" />
      <circle cx="32" cy="32" r="24" stroke="#B99A6A" strokeWidth="0.6" strokeDasharray="2 3" />
      <path
        d="M35 20.5A11.5 11.5 0 0 0 35 43.5A9 9 0 0 1 35 20.5Z"
        fill="#B99A6A"
        fillOpacity="0.18"
        stroke="#B99A6A"
        strokeWidth="0.8"
      />
      <path d="M32 4V10M32 54V60M4 32H10M54 32H60" stroke="#B99A6A" strokeWidth="0.8" />
    </svg>
  );
}

export function BotanicalSprig({ className = "w-16 h-24" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M40 114C40 80 41 44 40 10"
        stroke="#7D8976"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M40 88C28 84 20 76 18 66C29 68 37 76 40 88Z"
        stroke="#7D8976"
        strokeWidth="0.9"
        fill="#7D8976"
        fillOpacity="0.12"
      />
      <path
        d="M40 72C52 68 60 60 62 50C51 52 43 60 40 72Z"
        stroke="#7D8976"
        strokeWidth="0.9"
        fill="#7D8976"
        fillOpacity="0.12"
      />
      <path
        d="M40 52C29 48 22 41 20 32C30 34 37 41 40 52Z"
        stroke="#7D8976"
        strokeWidth="0.9"
        fill="#7D8976"
        fillOpacity="0.12"
      />
      <path
        d="M40 36C49 32 56 26 58 18C49 20 43 26 40 36Z"
        stroke="#7D8976"
        strokeWidth="0.9"
        fill="#7D8976"
        fillOpacity="0.12"
      />
    </svg>
  );
}

export function SignatureScript({ className = "w-44 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Clara Vale handwritten signature"
    >
      <path
        d="M18 38C12 36 10 24 22 18C32 13 40 20 34 32C28 42 18 44 26 46C34 48 44 36 48 24C50 18 52 14 51 24C50 34 48 43 54 43C60 43 66 34 69 30C71 27 65 27 63 32C61 38 66 42 72 39C77 36 80 30 82 28C82 32 82 38 86 38C91 38 97 31 102 27C100 32 101 38 106 38C114 38 126 22 132 14C135 24 138 38 143 40C147 41 153 26 158 17M158 34C155 34 152 38 156 40C161 42 167 34 170 28C171 33 172 38 177 38C183 38 189 28 193 18C191 28 190 38 196 38C201 38 206 32 210 29"
        stroke="#30271F"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
