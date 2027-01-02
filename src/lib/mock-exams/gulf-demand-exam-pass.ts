import { getLocalStorage } from "@/lib/safe-storage";

const PREFIX = "uniprep2go:demand-exam-pass:";

export function demandExamPassStorageKey(mockSlug: string): string {
  return `${PREFIX}${mockSlug}`;
}

export function readDemandExamPassActive(mockSlug: string): boolean {
  return getLocalStorage()?.getItem(demandExamPassStorageKey(mockSlug)) === "1";
}

export function setDemandExamPassActive(mockSlug: string): void {
  getLocalStorage()?.setItem(demandExamPassStorageKey(mockSlug), "1");
}

export const DEMAND_EXAM_PASS_ACTIVE_EVENT = "uniprep2go:demand-exam-pass-active";