/**
 * Mocks marked live whose question bank cannot fill a session, so Google should not index them.
 * A plain list instead of a bank lookup: importing the banks here put 33 MB of questions and
 * answers into the browser bundle. The test next to this file keeps it in step with the banks.
 */
export const LIVE_MOCKS_WITHOUT_BANK: ReadonlySet<string> = new Set<string>([]);
