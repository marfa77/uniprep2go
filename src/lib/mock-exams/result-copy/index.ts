import type { MockRunnerUiLocale } from "../runner-ui-locale-types";
import type { MockResultCopy } from "../mock-result-copy-types";
import { localeCopyOrEn } from "../locale-copy-fallback";
import { EN } from "./en";
import { FR } from "./fr";
import { ES } from "./es";
import { DE } from "./de";
import { NL } from "./nl";
import { IT } from "./it";
import { PT } from "./pt";
import { CS } from "./cs";
import { PL } from "./pl";
import { DA } from "./da";
import { FI } from "./fi";
import { NB } from "./nb";
import { SV } from "./sv";

const TABLE: Partial<Record<MockRunnerUiLocale, MockResultCopy>> = {
  fr: FR,
  es: ES,
  de: DE,
  nl: NL,
  it: IT,
  pt: PT,
  cs: CS,
  pl: PL,
  da: DA,
  fi: FI,
  nb: NB,
  sv: SV,
};

export function getMockResultCopy(locale: MockRunnerUiLocale): MockResultCopy {
  return localeCopyOrEn(locale, TABLE, EN);
}