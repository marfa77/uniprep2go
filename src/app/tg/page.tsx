import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { StudyApp } from "./study-app";
import "./tg.css";

export const metadata: Metadata = {
  title: "Study cards · UniPrep2Go",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

/** Telegram Mini App entry: opened from the @uniprep2go_bot menu button or /start. */
export default function TelegramStudyPage() {
  return (
    <>
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      <script
        // Mark the document so the site's cookie banner and page chrome stay hidden inside Telegram.
        dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-tg-app','');" }}
      />
      <StudyApp />
    </>
  );
}
