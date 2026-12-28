import Link from "next/link";

/** Links a CFA practice test or deck page to the free formula sheet of the same level. */
export function CfaFormulaSheetLink({ slug }: { slug: string }) {
  const level = slug.match(/^cfa-level-([12])-/)?.[1];
  if (!level) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold tracking-tight">Free formula sheet</h2>
      <p className="mt-3 max-w-2xl leading-7 text-muted">
        The{" "}
        <Link className="font-medium text-navy underline underline-offset-4" href={`/cfa-level-${level}-formula-sheet`}>
          CFA Level {level} formula sheet
        </Link>{" "}
        lists the key formulas by topic, with when to use each one and the mistake to avoid.
      </p>
    </section>
  );
}
