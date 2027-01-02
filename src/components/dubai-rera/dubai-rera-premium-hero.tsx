import type { ReactNode } from "react";
import { DubaiArabesquePattern, DubaiGoldRule, DubaiSkylineLineArt } from "./dubai-rera-ornaments";

export function DubaiReraPremiumHeroBand({ children }: { children: ReactNode }) {
  return (
    <section className="relative -mx-6 mb-10 overflow-hidden rounded-none border-b border-[#c9a962]/20 bg-[#060a10] px-6 py-10 sm:-mx-10 sm:px-10 sm:py-14 lg:-mx-12">
      <DubaiArabesquePattern className="pointer-events-none absolute inset-0 h-full w-full scale-[2.5] opacity-100" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080c12]/30 via-transparent to-[#080c12]/90" />
      <div className="relative z-[1]">{children}</div>
      <DubaiGoldRule className="relative z-[1] mx-auto mt-8 max-w-xl justify-center" />
      <DubaiSkylineLineArt className="relative z-[1] mx-auto mt-4 w-full max-w-3xl opacity-90" />
    </section>
  );
}