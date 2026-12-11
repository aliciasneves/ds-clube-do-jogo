import { createContext, useContext, useState, type ReactNode } from 'react';

const ScreenContext = createContext<HTMLElement | null>(null);

/** A tela do celular, onde ficam drawers e outras camadas que cobrem o app. */
export const useScreen = () => useContext(ScreenContext);

/**
 * Moldura de iPhone para telas largas. Em telas de celular a moldura some
 * e o app ocupa a tela inteira (ver app.css).
 */
export function PhoneFrame({ children, statusSolid }: { children: ReactNode; statusSolid?: boolean }) {
  const [screen, setScreen] = useState<HTMLDivElement | null>(null);
  return (
    <div className="proto-stage">
      <div className="proto-phone">
        <StatusBar solid={statusSolid} />
        <div className="proto-screen" ref={setScreen}>
          <ScreenContext.Provider value={screen}>{children}</ScreenContext.Provider>
        </div>
      </div>
    </div>
  );
}

function StatusBar({ solid }: { solid?: boolean }) {
  return (
    <div className={`proto-status${solid ? ' is-solid' : ''}`} aria-hidden="true">
      <span className="proto-status__side">
        <span className="proto-status__time">9:41</span>
      </span>
      <span className="proto-status__island" />
      <span className="proto-status__side proto-status__side--end">
        <svg width="19" height="12" viewBox="0 0 19 12" fill="currentColor">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.2" y="5" width="3.2" height="7" rx="1" />
          <rect x="10.4" y="2.5" width="3.2" height="9.5" rx="1" />
          <rect x="15.6" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
          <path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8.5.6C5.7.6 3.2 1.7 1.3 3.5l1.2 1.3a8.6 8.6 0 0 1 6-2.4Z" />
          <path d="M8.5 5.9c1.4 0 2.6.5 3.6 1.4l1.2-1.3a7 7 0 0 0-9.6 0l1.2 1.3c1-.9 2.2-1.4 3.6-1.4Z" />
          <path d="M8.5 9.2c.5 0 1 .2 1.3.5L8.5 11.2 7.2 9.7c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" strokeOpacity="0.4" />
          <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
          <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" fillOpacity="0.4" />
        </svg>
      </span>
    </div>
  );
}
