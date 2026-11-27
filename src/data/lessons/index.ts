import type { LessonContent } from "@/lib/types";
import { NA_ADJECTIVES } from "./na-adjectives";
import { WA_VS_GA } from "./wa-vs-ga";
import { TE_FORM } from "./te-form";
import { CAUSATIVE } from "./causative";
import { PARTICLES_WO_NI_DE } from "./particles-wo-ni-de";
import { FOUR_CONDITIONALS } from "./four-conditionals";
import { PASSIVE_VOICE } from "./passive-voice";
import { KEIGO_INTRO } from "./keigo-intro";
import { N5_FINAL_ADJECTIVES } from "./n5-final-adjectives";
import { NI_IKU_PURPOSE } from "./ni-iku-purpose";
import { PINK_VERBS_EXAM } from "./pink-verbs-exam";
import { PINK_VERBS_2 } from "./pink-verbs-2";
import { BIG_REVIEW_1 } from "./big-review-1";
import { TSUMORI_NOT_YET } from "./tsumori-not-yet";
import { INDEFINITE_PRONOUNS } from "./indefinite-pronouns";
import { KAKARU_NO_YATSU } from "./kakaru-no-yatsu";
import { HISASHIBURI_TARI } from "./hisashiburi-tari";
import { BIG_REVIEW_2 } from "./big-review-2";
import { TE_FORM_NEGATIVES } from "./te-form-negatives";
import { KA_EMBEDDED_QUESTIONS } from "./ka-embedded-questions";
import { KINOU_NIKKI } from "./kinou-nikki";

// Registry of all built lesson content. Phase 2 agents: import a new file
// (one per lesson, matching the curriculum slug) and add it here.
export const LESSON_CONTENT: Record<string, LessonContent> = {
  [NA_ADJECTIVES.slug]: NA_ADJECTIVES,
  [WA_VS_GA.slug]: WA_VS_GA,
  [TE_FORM.slug]: TE_FORM,
  [CAUSATIVE.slug]: CAUSATIVE,
  [PARTICLES_WO_NI_DE.slug]: PARTICLES_WO_NI_DE,
  // The composite particle lesson serves both curriculum entries (A2 wo-particle and A3 ni-vs-de)
  "wo-particle": PARTICLES_WO_NI_DE,
  "ni-vs-de": PARTICLES_WO_NI_DE,
  [FOUR_CONDITIONALS.slug]: FOUR_CONDITIONALS,
  [PASSIVE_VOICE.slug]: PASSIVE_VOICE,
  [KEIGO_INTRO.slug]: KEIGO_INTRO,
  [N5_FINAL_ADJECTIVES.slug]: N5_FINAL_ADJECTIVES,
  [NI_IKU_PURPOSE.slug]: NI_IKU_PURPOSE,
  [PINK_VERBS_EXAM.slug]: PINK_VERBS_EXAM,
  [PINK_VERBS_2.slug]: PINK_VERBS_2,
  [BIG_REVIEW_1.slug]: BIG_REVIEW_1,
  [TSUMORI_NOT_YET.slug]: TSUMORI_NOT_YET,
  [INDEFINITE_PRONOUNS.slug]: INDEFINITE_PRONOUNS,
  [KAKARU_NO_YATSU.slug]: KAKARU_NO_YATSU,
  [HISASHIBURI_TARI.slug]: HISASHIBURI_TARI,
  [BIG_REVIEW_2.slug]: BIG_REVIEW_2,
  [TE_FORM_NEGATIVES.slug]: TE_FORM_NEGATIVES,
  [KA_EMBEDDED_QUESTIONS.slug]: KA_EMBEDDED_QUESTIONS,
  [KINOU_NIKKI.slug]: KINOU_NIKKI,
};

export function getLessonContent(slug: string): LessonContent | undefined {
  return LESSON_CONTENT[slug];
}
