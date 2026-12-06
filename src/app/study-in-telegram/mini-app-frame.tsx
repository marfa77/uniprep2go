import type { ReactNode } from "react";

/** iPhone with Telegram's Mini App header around the real study UI (.sa classes from /tg). */
export function MiniAppFrame({
  children,
  label,
  short,
}: {
  children: ReactNode;
  label?: string;
  short?: boolean;
}) {
  return (
    <div
      className={`tg-phone ma-phone${short ? " ma-short" : ""}`}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div className="tg-screen">
        <div className="tg-status">
          <span>9:41</span>
          <span className="tg-status-icons" aria-hidden="true">
            <i className="tg-sig">
              <b />
              <b />
              <b />
              <b />
            </i>
            <i className="tg-bat" />
          </span>
        </div>
        <div className="ma-head" aria-hidden="true">
          <span className="ma-close">Close</span>
          <span className="ma-title">
            UniPrep2Go
            <small>mini app</small>
          </span>
          <span className="ma-more" />
        </div>
        <div className="sa ma-app">{children}</div>
      </div>
    </div>
  );
}
