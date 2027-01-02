import type { ReactNode } from "react";
import { DUBAI_CERTIFICATE_DISCLAIMER } from "@/lib/dubai-rera-broker-premium";
import { formatCertificateDate, type Certificate } from "./certificate";

const PAPER = "#faf6ee";
const INK = "#1a1610";
const GOLD = "#b89245";
const GOLD_SOFT = "#dcc99a";
const MUTED = "#5c5348";
const SERIF = "Literata";
const SANS = "Source Sans 3";

function ArabesqueCorner({
  corner,
  rotate,
}: {
  corner: "tl" | "tr" | "bl" | "br";
  rotate: number;
}) {
  const anchor =
    corner === "tl"
      ? { left: 72, top: 72 }
      : corner === "tr"
        ? { right: 72, top: 72 }
        : corner === "bl"
          ? { left: 72, bottom: 72 }
          : { right: 72, bottom: 72 };
  return (
    <svg
      height={130}
      style={{ position: "absolute", ...anchor, transform: `rotate(${rotate}deg)` }}
      viewBox="0 0 160 160"
      width={130}
    >
      <path d="M4 156V72C4 36 36 4 72 4H156" fill="none" stroke={GOLD} strokeWidth="3" />
      <path d="M20 156V86C20 54 54 20 86 20H156" fill="none" stroke={GOLD_SOFT} strokeWidth="2" />
      <path
        d="M28 28 48 18 68 28 58 48 68 68 48 58 28 68 38 48 28 28Z"
        fill="none"
        stroke={GOLD}
        strokeWidth="2"
      />
      <circle cx="28" cy="28" fill={GOLD} r="5" />
    </svg>
  );
}

/** Satori cannot shape Arabic text; ornamental calligraphy-style strokes stand in for شهادة إتمام. */
function OrnamentalArabicTitle() {
  return (
    <svg height={56} style={{ display: "flex", marginTop: 20 }} viewBox="0 0 420 56" width={420}>
      <path
        d="M24 42c40-28 76-28 116 0s76 28 116 0M40 28c28-12 52-12 80 0M300 28c28-12 52-12 80 0"
        fill="none"
        stroke={GOLD}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M198 8c-12 18-12 34 0 48 12-14 12-30 0-48Z"
        fill="none"
        stroke={GOLD_SOFT}
        strokeWidth="2.5"
      />
    </svg>
  );
}

function GulfSeal() {
  const size = 260;
  const c = size / 2;
  return (
    <div style={{ position: "relative", display: "flex", width: size, height: size }}>
      <svg height={size} style={{ position: "absolute", left: 0, top: 0 }} viewBox={`0 0 ${size} ${size}`} width={size}>
        <defs>
          <linearGradient id="dubai-gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#ecd9a8" />
            <stop offset="0.5" stopColor="#b89245" />
            <stop offset="1" stopColor="#dcc188" />
          </linearGradient>
        </defs>
        <circle cx={c} cy={c} fill="url(#dubai-gold)" r={c - 4} />
        <circle cx={c} cy={c} fill="#121820" r={c - 22} />
        <circle cx={c} cy={c} fill="none" r={c - 30} stroke={GOLD_SOFT} strokeWidth="2" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: size,
          height: size,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#f7efd8",
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 26,
          letterSpacing: 3,
          textAlign: "center",
          lineHeight: 1.25,
        }}
      >
        UniPrep2Go
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 480 }}>
      <div style={{ display: "flex", fontFamily: SERIF, fontWeight: 600, fontSize: 30, color: INK }}>{children}</div>
      <div style={{ display: "flex", width: 360, height: 2, marginTop: 12, backgroundColor: GOLD_SOFT }} />
      <div style={{ display: "flex", marginTop: 12, fontFamily: SANS, fontSize: 18, letterSpacing: 4, color: MUTED }}>
        {label}
      </div>
    </div>
  );
}

const nameSize = (name: string) => (name.length <= 22 ? 108 : name.length <= 32 ? 88 : name.length <= 44 ? 64 : 48);
const titleSize = (title: string) => (title.length <= 42 ? 44 : title.length <= 58 ? 36 : 30);

/** Gulf-style completion certificate for Dubai RERA broker practice programme. */
export function DubaiGulfCertificateArt({ certificate, host }: { certificate: Certificate; host: string }) {
  const { name, examTitle, score, correct, total, issuedAt, id } = certificate;
  const date = formatCertificateDate(issuedAt);
  return (
    <div style={{ position: "relative", display: "flex", width: 2000, height: 1414, backgroundColor: "#0c1018" }}>
      <div style={{ position: "absolute", left: 20, top: 20, right: 20, bottom: 20, display: "flex", backgroundColor: PAPER }} />
      <div style={{ position: "absolute", left: 48, top: 48, right: 48, bottom: 48, display: "flex", border: `2.5px solid ${GOLD}` }} />
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 68,
          right: 68,
          bottom: 68,
          display: "flex",
          border: `1px solid ${GOLD_SOFT}`,
        }}
      />
      <ArabesqueCorner corner="tl" rotate={0} />
      <ArabesqueCorner corner="tr" rotate={90} />
      <ArabesqueCorner corner="bl" rotate={270} />
      <ArabesqueCorner corner="br" rotate={180} />

      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 2000,
          height: 1414,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "100px 160px 0",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", fontFamily: SERIF, fontWeight: 600, fontSize: 36, color: "#1f3a5f" }}>UniPrep2Go</div>
        <OrnamentalArabicTitle />
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: 76,
            lineHeight: 1.1,
            letterSpacing: -1,
            color: INK,
          }}
        >
          Certificate of Completion
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 22, gap: 18 }}>
          <div style={{ display: "flex", width: 120, height: 2, backgroundColor: GOLD }} />
          <div style={{ display: "flex", width: 10, height: 10, backgroundColor: GOLD, transform: "rotate(45deg)" }} />
          <div style={{ display: "flex", width: 120, height: 2, backgroundColor: GOLD }} />
        </div>
        <div style={{ display: "flex", marginTop: 28, fontFamily: SANS, fontSize: 30, color: MUTED }}>Presented to</div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 160,
            maxWidth: 1580,
            fontFamily: SERIF,
            fontStyle: "italic",
            fontSize: nameSize(name),
            lineHeight: 1.1,
            color: "#1f3a5f",
          }}
        >
          {name}
        </div>
        <div style={{ display: "flex", width: 960, height: 2, backgroundColor: GOLD_SOFT }} />
        <div style={{ display: "flex", marginTop: 26, fontFamily: SANS, fontSize: 28, color: MUTED }}>
          For completing the timed practice programme
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 14,
            maxWidth: 1500,
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: titleSize(examTitle),
            lineHeight: 1.25,
            color: INK,
          }}
        >
          {examTitle}
        </div>
        <div style={{ display: "flex", marginTop: 12, fontFamily: SANS, fontSize: 28, color: MUTED }}>
          {`Score ${score}% · ${correct} of ${total} correct`}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 150,
          right: 150,
          bottom: 168,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Field label="DATE">{date}</Field>
        <GulfSeal />
        <Field label="VERIFICATION ID">{id}</Field>
      </div>

      <div
        style={{
          position: "absolute",
          left: 200,
          right: 200,
          bottom: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontFamily: SANS,
          fontSize: 19,
          lineHeight: 1.45,
          color: MUTED,
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex" }}>{`Verify at ${host}/certificates/${id}`}</div>
        <div style={{ display: "flex", justifyContent: "center", maxWidth: 1680 }}>{DUBAI_CERTIFICATE_DISCLAIMER}</div>
      </div>
    </div>
  );
}