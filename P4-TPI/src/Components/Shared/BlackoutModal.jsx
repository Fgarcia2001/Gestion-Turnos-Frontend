import { createPortal } from "react-dom";

const IconBulbOff = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18h6M10 22h4" />
    <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" />
    <path d="M3 3l18 18" />
  </svg>
);

// Easter egg del ThemeToggle: pantalla negra con un modal y cuenta regresiva.
const BlackoutModal = ({ secondsLeft }) => {
  if (secondsLeft <= 0) return null;

  return createPortal(
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="blackout-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black p-4"
    >
      <div className="w-full max-w-sm rounded-2xl border border-[#e2ddd8] bg-[#f0ede8] px-8 py-8 text-center text-[#1a1a2e] shadow-2xl">
        <div className="mb-3 flex justify-center">
          <IconBulbOff />
        </div>
        <h2 id="blackout-title" className="text-lg font-semibold">
          Mamaaa cortaste toda la loooz
        </h2>
        <p className="mt-3 text-sm opacity-70">La luz vuelve en</p>
        <p className="text-5xl font-bold tabular-nums" role="timer">
          {secondsLeft}s
        </p>
      </div>
    </div>,
    document.body
  );
};

export default BlackoutModal;
