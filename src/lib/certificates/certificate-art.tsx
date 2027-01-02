import type { ReactNode } from "react";
import { isDubaiReraBrokerMockSlug } from "@/lib/dubai-rera-broker-premium";
import { DubaiGulfCertificateArt } from "./dubai-gulf-certificate-art";
import { formatCertificateDate, type Certificate } from "./certificate";

export const CERTIFICATE_SIZE = { width: 2000, height: 1414 };

const NAVY = "#1f3a5f";
const DEEP = "#152238";
const GOLD = "#a98142";
const GOLD_SOFT = "#d9c08d";
const PAPER = "#fdfaf2";
const INK = "#18140f";
const MUTED = "#6a6152";

const SERIF = "Literata";
const SANS = "Source Sans 3";

/** One wavy ring. Many of them, each turned a little, make the engraved lace seen on diplomas. */
function wavyRing(center: number, radius: number, wave: number, petals: number, phase: number): string {
  const steps = petals * 16;
  const points = Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2;
    const r = radius + wave * Math.sin(petals * t + phase);
    return `${(center + r * Math.cos(t)).toFixed(1)} ${(center + r * Math.sin(t)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

function Lace({ size }: { size: number }) {
  const c = size / 2;
  const rings = [
    { radius: c * 0.86, wave: c * 0.12, petals: 16, turns: 8 },
    { radius: c * 0.6, wave: c * 0.13, petals: 12, turns: 8 },
    { radius: c * 0.33, wave: c * 0.13, petals: 8, turns: 8 },
  ];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {rings.flatMap(({ radius, wave, petals, turns }) =>
        Array.from({ length: turns }, (_, k) => (
          <path
            d={wavyRing(c, radius, wave, petals, (k / turns) * Math.PI * 2)}
            fill="none"
            key={`${petals}-${k}`}
            stroke={GOLD}
            strokeOpacity={0.17}
            strokeWidth={1.2}
          />
        )),
      )}
    </svg>
  );
}

function Corner({ x, y, rotate }: { x: "left" | "right"; y: "top" | "bottom"; rotate: number }) {
  return (
    <svg
      width={150}
      height={150}
      viewBox="0 0 150 150"
      style={{ position: "absolute", [x]: 74, [y]: 74, transform: `rotate(${rotate}deg)` }}
    >
      <path d="M2 148V62C2 28 28 2 62 2H148" fill="none" stroke={GOLD} strokeWidth="3" />
      <path d="M18 148V74C18 42 42 18 74 18H148" fill="none" stroke={GOLD_SOFT} strokeWidth="2" />
      <path d="M36 36C64 34 84 48 88 88C48 84 34 64 36 36Z" fill="none" stroke={GOLD} strokeWidth="2.5" />
      <path d="M36 36L88 88" stroke={GOLD} strokeWidth="2" />
      <circle cx="36" cy="36" r="6" fill={GOLD} />
    </svg>
  );
}

function Seal({ score }: { score: number }) {
  const size = 270;
  const c = size / 2;
  const edge: string[] = [];
  for (let i = 0; i < 96; i += 1) {
    const r = i % 2 === 0 ? c - 2 : c - 11;
    const t = (i / 96) * Math.PI * 2;
    edge.push(`${(c + r * Math.cos(t)).toFixed(1)} ${(c + r * Math.sin(t)).toFixed(1)}`);
  }
  return (
    <div style={{ position: "relative", display: "flex", width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6cf9c" />
            <stop offset="0.5" stopColor="#b48a45" />
            <stop offset="1" stopColor="#dcc188" />
          </linearGradient>
        </defs>
        <path d={`M${edge.join("L")}Z`} fill="url(#gold)" />
        <circle cx={c} cy={c} r={c - 19} fill={DEEP} />
        <circle cx={c} cy={c} r={c - 27} fill="none" stroke={GOLD_SOFT} strokeWidth="2" />
        <circle cx={c} cy={c} r={c - 34} fill="none" stroke={GOLD_SOFT} strokeOpacity="0.5" strokeWidth="1" />
      </svg>
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: size, height: size, display: "flex",
          flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fbf4e2",
        }}
      >
        <div style={{ display: "flex", fontFamily: SANS, fontSize: 19, letterSpacing: 5, color: GOLD_SOFT }}>SCORE</div>
        <div style={{ display: "flex", fontFamily: SERIF, fontWeight: 600, fontSize: 72, lineHeight: 1.1 }}>{`${score}%`}</div>
        <div style={{ display: "flex", fontFamily: SANS, fontSize: 19, letterSpacing: 5, color: GOLD_SOFT }}>PASSED</div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 480 }}>
      <div style={{ display: "flex", fontFamily: SERIF, fontWeight: 600, fontSize: 32, color: INK }}>{children}</div>
      <div style={{ display: "flex", width: 380, height: 2, marginTop: 14, backgroundColor: GOLD_SOFT }} />
      <div style={{ display: "flex", marginTop: 14, fontFamily: SANS, fontSize: 20, letterSpacing: 4, color: MUTED }}>{label}</div>
    </div>
  );
}

const nameSize = (name: string) => (name.length <= 22 ? 116 : name.length <= 32 ? 92 : name.length <= 44 ? 68 : 52);
const titleSize = (title: string) => (title.length <= 34 ? 58 : title.length <= 52 ? 48 : 38);

/** The certificate, 2000 × 1414 (A4 landscape). Satori markup: flexbox only, every parent has display flex. */
export function CertificateArt({ certificate, host }: { certificate: Certificate; host: string }) {
  if (isDubaiReraBrokerMockSlug(certificate.examSlug)) {
    return <DubaiGulfCertificateArt certificate={certificate} host={host} />;
  }
  const { name, examTitle, score, correct, total, issuedAt, id } = certificate;
  const date = formatCertificateDate(issuedAt);
  return (
    <div style={{ position: "relative", display: "flex", width: 2000, height: 1414, backgroundColor: DEEP }}>
      <div style={{ position: "absolute", left: 26, top: 26, right: 26, bottom: 26, display: "flex", border: `3px solid ${GOLD}` }} />
      <div style={{ position: "absolute", left: 42, top: 42, right: 42, bottom: 42, display: "flex", backgroundColor: PAPER }} />
      <div style={{ position: "absolute", left: 550, top: 257, width: 900, height: 900, display: "flex" }}>
        <Lace size={900} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 60, right: 60, bottom: 60, display: "flex", border: `1.5px solid ${GOLD_SOFT}` }} />
      <Corner rotate={0} x="left" y="top" />
      <Corner rotate={90} x="right" y="top" />
      <Corner rotate={270} x="left" y="bottom" />
      <Corner rotate={180} x="right" y="bottom" />

      <div
        style={{
          position: "absolute", left: 0, top: 0, width: 2000, height: 1414, display: "flex",
          flexDirection: "column", alignItems: "center", padding: "112px 170px 0", textAlign: "center",
        }}
      >
        <div style={{ display: "flex", fontFamily: SERIF, fontWeight: 600, fontSize: 40, color: NAVY }}>UniPrep2Go</div>
        <div style={{ display: "flex", marginTop: 34, fontFamily: SERIF, fontWeight: 600, fontSize: 88, lineHeight: 1.1, letterSpacing: -1, color: DEEP }}>
          Certificate of Achievement
        </div>
        <div style={{ display: "flex", alignItems: "center", marginTop: 26 }}>
          <div style={{ display: "flex", width: 150, height: 2, backgroundColor: GOLD }} />
          <div style={{ display: "flex", width: 12, height: 12, margin: "0 18px", backgroundColor: GOLD, transform: "rotate(45deg)" }} />
          <div style={{ display: "flex", width: 150, height: 2, backgroundColor: GOLD }} />
        </div>
        <div style={{ display: "flex", marginTop: 30, fontFamily: SANS, fontSize: 32, color: MUTED }}>This certificate is awarded to</div>
        <div
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", height: 170, maxWidth: 1600,
            fontFamily: SERIF, fontWeight: 400, fontStyle: "italic", fontSize: nameSize(name), lineHeight: 1.1, color: NAVY,
          }}
        >
          {name}
        </div>
        <div style={{ display: "flex", width: 1000, height: 2, backgroundColor: GOLD_SOFT }} />
        <div style={{ display: "flex", marginTop: 30, fontFamily: SANS, fontSize: 32, color: MUTED }}>
          for passing the complete, timed
        </div>
        <div
          style={{
            display: "flex", justifyContent: "center", marginTop: 12, maxWidth: 1500,
            fontFamily: SERIF, fontWeight: 600, fontSize: titleSize(examTitle), lineHeight: 1.2, color: INK,
          }}
        >
          {examTitle}
        </div>
        <div style={{ display: "flex", marginTop: 14, fontFamily: SANS, fontSize: 30, color: MUTED }}>
          {`with ${correct} of ${total} questions answered correctly`}
        </div>
      </div>

      <div
        style={{
          position: "absolute", left: 160, right: 160, bottom: 172, display: "flex",
          alignItems: "center", justifyContent: "space-between",
        }}
      >
        <Field label="DATE ISSUED">{date}</Field>
        <Seal score={score} />
        <Field label="CERTIFICATE NUMBER">{id}</Field>
      </div>

      <div
        style={{
          position: "absolute", left: 230, right: 230, bottom: 86, display: "flex", flexDirection: "column",
          alignItems: "center", fontFamily: SANS, fontSize: 21, lineHeight: 1.4, color: MUTED, textAlign: "center",
        }}
      >
        <div style={{ display: "flex" }}>{`Check this certificate at ${host}/certificates/${id}`}</div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          Independent, unproctored practice test by UniPrep2Go. Not an official exam result, license or credential, and not issued by the exam body.
        </div>
      </div>
    </div>
  );
}
