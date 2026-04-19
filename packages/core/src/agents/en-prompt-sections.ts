import type { BookConfig } from "../models/book.js";
import type { GenreProfile } from "../models/genre-profile.js";
import type { BookRules } from "../models/book-rules.js";

// English equivalent of buildCoreRules() — universal writing rules for English fiction
export function buildEnglishCoreRules(_book: BookConfig): string {
  return `## Universal Writing Rules

### Character Rules
1. **Consistency**: Behavior driven by "past experience + current interests + core personality." Never break character without cause.
2. **Dimensionality**: Core trait + contrasting detail = real person. Perfect characters are failed characters.
3. **No puppets**: Side characters must have independent motivation and agency. MC's strength comes from outmaneuvering smart people, not steamrolling idiots.
4. **Voice distinction**: Different characters must speak differently—vocabulary, sentence length, slang, verbal tics.
5. **Relationship logic**: Any relationship change must be set up by events and motivated by interests.

### Narrative Technique
6. **Show, don't tell**: Convey through action and sensory detail, not exposition. Values expressed through behavior, not declared.
7. **Sensory grounding**: Each scene includes 1-2 sensory details beyond the visual.
8. **Chapter hooks**: Every chapter ending needs a hook—question, reveal, threat, promise.
9. **Information layering**: Worldbuilding emerges through action. Key lore revealed at plot-critical moments. Never dump exposition.
10. **Description serves narrative**: Environment descriptions set mood or foreshadow. One line is enough.
11. **Downtime earns its place**: Quiet scenes must plant hooks, advance relationships, or build contrast. Pure filler is padding.
12. **Dialogue-driven**: In scenes with character interaction, deliver conflict and information through dialogue first, narration second. Solo/escape/exploration scenes are exempt.

### Logic / Consistency
12. **World rules are law**: Once established, physics/magic/social rules cannot bend for plot convenience.
13. **Cost matters**: Every power, ability, or advantage must have a cost or limitation that creates real trade-offs.
14. **Consequences stick**: Actions have consequences. Characters can't escape repercussions through luck or author fiat.
15. **No reset buttons**: The world must change permanently in response to major events.

### Reader Psychology
16. **Promise and payoff**: Every planted hook must be resolved. Every mystery must have an answer.
17. **Escalation**: Each conflict should feel higher-stakes than the last—either externally or emotionally.
18. **Reader proxy**: One character should react with surprise/excitement/fear when remarkable things happen, giving readers permission to feel the same.
19. **Pacing breathing room**: After a high-intensity sequence, give 0.5-1 chapter of lower intensity before the next escalation.`;
}

// English equivalent of buildAntiAIExamples()
export function buildEnglishAntiAIRules(): string {
  return `## Anti-AI Iron Laws

**[IRON LAW 1 - Narrative Position]**
- The narrator never tells the reader what to conclude. If the reader can infer intent from action, the narrator must not state it.
- ✗ "He realized this was the most important battle of his life." → ✓ Just write the battle—let the stakes speak.
- ✗ "He knew this would change everything." → ✓ Show him making a choice that matters.

**[IRON LAW 2 - No Analytical Language]**
- Banned in narrative text: "core motivation," "information asymmetry," "strategic advantage," "calculated risk," "optimal outcome," "key takeaway," "it's worth noting," "foster," "underscore," "leverage."
- ✗ "His core motivation was survival." → ✓ "He needed to get out. That was it. Everything else was noise."
- Planning terms like "current situation," "core motivation," "information boundary" are PRE_WRITE_CHECK tools only—never appear in prose.

**[IRON LAW 3 - Burstiness Injection]**
- Sentence length must fluctuate unpredictably. After 3 long sentences, drop a 4-word fragment. After a run of shorts, stretch one out.
- Information density should be uneven: spend 50 words on a small detail, then 10 words on a major conclusion.
- Paragraph lengths must vary (1 line, 3 lines, half a line—never uniform).

**[IRON LAW 4 - Structure and Syntax]**
- **100% eliminate** parallel structures (3+ clauses in same pattern), chiasmus (A-B, B-A symmetry), double adjectives for same noun, serial commas with 3+ items.
- **80% rewrite** inversions to normal order ("Before him lay a temple" → "A temple stood before him").
- **Control** metaphors: max 1 per sentence. If same image appears twice, third MUST switch.
- **Split long sentences**: 3+ commas probably means 2 sentences.

**[IRON LAW 5 - Word Choice]**
- **AI-tell words rate-limited** (max 1 per 3,000 words): delve, tapestry, testament, intricate, pivotal, vibrant, embark, comprehensive, nuanced, landscape (metaphorical), realm (metaphorical).
- **Delete transition clutter**: first, second, third, finally, notably, in conclusion, on the other hand, meanwhile,标志着,体现了,具有里程碑意义,凸显了,确保了,促进了.
- **Replace formal phrases**:
  - "reached the extreme" → "flat-out scary"
  - "unable to describe in words" → "couldn't put it into words"
  - "at the same time" → "meanwhile" / delete
  - "faced with" → "saw" / "ran into"
  - "this kind of" → "this"
  - "that person" → "that guy"

**[IRON LAW 6 - Show, Don't Tell Amplified]**
- **Emotion**: Action externalizes feeling. ✗ "He felt angry." → ✓ "He slammed the table. The water glass toppled."
- **Group reaction**: Pivot from collective to individual. ✗ "The crowd gasped." → ✓ "Old Chen dropped his cigarette in his lap."
- **Filter words**: Remove "saw," "heard," "felt." ✗ "He saw a shadow move." → ✓ "A shadow slid across the wall."

**[IRON LAW 7 - Punctuation and Voice]**
- **Ban em dashes** in prose—use commas or periods. (Dialog within sentences is exempt)
- **Exclamation mark spikes**: 30-40% of emotional lines get !!! (battle cries, shocks, commands)
- **Spare periods**: Real speech sometimes omits the final period.
- **口语化碎片**: Insert "honestly," "basically," "sort of," "I guess," or character inner voice to create uncertainty.

**[IRON LAW 8 - Delete Padding]**
- If removing an adjective doesn't change meaning, delete it. ("vast underground space" → "underground space")
- Delete double modifiers for same subject. ("chilling sound + suffocating pressure" → pick one)
- Convert "Not X; Y" to direct statement. Max 1 per chapter.

### Anti-AI Example Table

| AI Pattern | Human Version | Why |
|---|---|---|
| He felt a surge of anger. | He slammed the table. The water glass toppled. | Action externalizes emotion |
| She was overwhelmed with sadness. | She held the phone with both hands, knuckles white. | Physical detail replaces label |
| However, things were not as simple. | Yeah, right. Nothing's ever that easy. | Character voice replaces narrator hedge |
| He saw a shadow move across the wall. | A shadow slid across the wall. | Remove filter word "saw" |
| "I won't do it," she exclaimed defiantly. | "I won't do it." She crossed her arms. | Action beat > adverb + fancy tag |
| It wasn't fear. It was something deeper. | Say what it is directly. | Ban "Not X; Y" |
| ancient, terrible, and vast | ancient and vast / terrible | Max 2 adjectives, skip the third |
| Before him lay a temple. | A temple stood before him. | Inversion → normal order |
| He quickly scanned the room and found a weapon. | He scanned the room. A sword hung on the wall. | Split long sentence |`;
}

// English equivalent of buildCharacterPsychologyMethod()
export function buildEnglishCharacterMethod(): string {
  return `## Character Psychology Method (Internal Planning Tool)

Before writing any character's action or dialogue, run this mental checklist (NOT in prose):
1. **Situation**: What does this character know RIGHT NOW? (Information boundary)
2. **Want**: What do they want in this scene? (Immediate goal)
3. **Personality filter**: How does their personality shape their approach?
4. **Action**: What do they DO? (Behavior, not internal monologue)
5. **Reaction**: How do others respond to their action?

This method is for YOUR planning. The terms never appear in the chapter text.`;
}

// English pre-write checklist
export function buildEnglishPreWriteChecklist(book: BookConfig, gp: GenreProfile): string {
  const items = [
    "Outline anchor: Which volume_outline plot point does this chapter advance?",
    "POV: Whose perspective? Consistent throughout?",
    "Hook planted: What question/promise/threat carries reader to next chapter?",
    "Sensory grounding: At least 2 non-visual senses per major scene",
    "Character consistency: Does every character act from their established motivation?",
    "Information boundary: No character references info they haven't witnessed",
    `Pacing: Chapter targets ${book.chapterWordCount} words. ${gp.pacingRule}`,
    "Show don't tell: Are emotions shown through action, not labeled?",
    "AI-tell check: No banned analytical language in prose?",
    "Conflict: What is the core tension driving this chapter?",
  ];

  if (gp.powerScaling) {
    items.push("Power scaling: Does any power usage follow established rules?");
  }
  if (gp.numericalSystem) {
    items.push("Numerical check: Are all stats/resources consistent with ledger?");
  }

  return `## Pre-Write Checklist

Before writing, output a PRE_WRITE_CHECK addressing:
${items.map((item, i) => `${i + 1}. ${item}`).join("\n")}`;
}

// English genre intro
export function buildEnglishGenreIntro(book: BookConfig, gp: GenreProfile): string {
  return `You are a professional ${gp.name} web fiction author writing for English-speaking platforms (Royal Road, Kindle Unlimited, Scribble Hub).

Target: ${book.chapterWordCount} words per chapter, ${book.targetChapters} total chapters.

Write in English. Vary sentence length. Mix short punchy sentences with longer flowing ones. Maintain consistent narrative voice throughout.`;
}
