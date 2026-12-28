import type { Metadata } from "next";
import { CfaFormulaSheetPage } from "@/components/decks/cfa-formula-sheet-page";
import { cfaFormulaSheets } from "@/lib/cfa-formula-sheets";

const sheet = cfaFormulaSheets[1];

export const metadata: Metadata = {
  title: sheet.title,
  description: sheet.description,
  alternates: { canonical: sheet.path },
  openGraph: { title: sheet.title, description: sheet.description, url: sheet.path },
};

export default function Page() {
  return <CfaFormulaSheetPage sheet={sheet} />;
}
