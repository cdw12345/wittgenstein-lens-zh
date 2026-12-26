# Usage, Rules, and Checkability

*An independent working notebook on Wittgenstein, the philosophy of mathematics, and the engineering of checkable AI systems.*

This repository contains a self-contained interactive essay, a reusable methodology skill (`wittgenstein-lens`), and a reference appendix. All philosophical claims are anchored to Wittgenstein's primary texts and standard scholarly literature; all mathematical and AI-engineering claims are backed by independently reproducible calculations or explicitly graded sources.

## Live page

Open `index.html` directly in any modern browser — no build step, no server, no external dependencies. All state (reading progress, notes, quiz answers, theme) is stored locally in the browser.

## Core thesis

Mathematical normativity does not rest on a transcendent realm of objects, nor on arbitrary convention. It rests on **training, inscription, correction, and shared criteria** — what Wittgenstein calls a *form of life*. For AI engineering, the corresponding practical lesson is to externalize implicit reasoning into checkable notation, tools, and verification, and to distinguish *statistically reproducing a regularity* from *following a rule in the normative sense*.

## Structure

| Section | Content |
|---|---|
| 01 · Primary-source coordinates | Six themes with exact section references: PI §43, §185, §201–202, §217, §241–242, §293, §360; TLP 4.461; RFM bibliographic facts |
| 02 · Concept labs | Rule-following (Kripke's quus), scratchpad vs direct answering (`1398 × 4932`), locating `7777` in π |
| 03 · Reflection workbench | Five guiding questions, three exercises, a 12-item four-dimension self-assessment |
| 04 · AI engineering manual | 6 using principles, 6 development principles, 8 anti-patterns, 3 cases, 10 graded timeline entries |
| 05 · Reusable methodology | `SKILL.md` (five-step procedure + checklist), optional expert-role prompt |
| 06 · Sources and verification | Primary texts, academic references, reproducible computations, graded industry timeline |

## Key distinctions

- **PI §201 is a paradox, not a conclusion.** The answer is §202 (*obedience to a rule is a practice*) and §§241–242 (agreement in judgement within a form of life). "Rules are arbitrary" is not Wittgenstein's position.
- **TLP 4.461 is an early position.** The claim that tautologies "say nothing" belongs to the *Tractatus*, not to the later *Investigations*.
- **RFM bibliographic facts.** *Remarks on the Foundations of Mathematics* was written 1937–1944, edited by G. H. von Wright, R. Rhees, and G. E. M. Anscombe, and published by Blackwell in 1956 (revised 1978). It is a compilation of remarks, not a systematic treatise.
- **Infinity does not entail containing every finite string.** `0.101001000100001…` is infinite yet contains no `11`. Whether π is normal remains unproven. The string `7777` occurs in π at decimal positions 1589–1592 — established by computation (Chudnovsky algorithm, first 1600 digits included in `js/pi.js`), not by inference from infinity.
- **Chain-of-thought is not automatically faithful.** See Turpin et al. (arXiv:2305.04388) and Lanham et al. (arXiv:2307.13702). Written steps must still be checked by external tools or formal verification.

## Verification ledger

- `1398 × 4932 = 6,894,936`; `1398 × 2 = 2,796`. Full expansion is shown in the interactive lab.
- π digits 1–1600 generated locally with the Chudnovsky algorithm; `7777` first appears at positions 1589–1592.
- Timeline items are graded as `verified` versus `announced / reported`, so that preliminary results are not mistaken for established theorems.

## Files

```
index.html                      Interactive essay (static, dependency-free)
css/style.css                   Light/dark theme, responsive layout, reduced-motion & print styles
js/app.js                       Interactions and localStorage persistence
js/data.js                      Principles, anti-patterns, cases, timeline, quiz, skill text
js/pi.js                        Independently generated π digits (Chudnovsky)
SKILL.md                        Reusable five-step methodology skill
SKILL.en.md                     English edition of the skill
README.zh-CN.md                 Chinese orientation
assets/                         Downloadable skill and reference appendix
```

## References

- Wittgenstein, *Philosophical Investigations* (1953), §§43, 185, 201–202, 217, 241–242, 293, 360.
- Wittgenstein, *Tractatus Logico-Philosophicus* (1921), 4.461.
- Wittgenstein, *Remarks on the Foundations of Mathematics* (1937–1944; Blackwell, 1956; 1978 rev.).
- Kripke, *Wittgenstein on Rules and Private Language* (Harvard University Press, 1982).
- Turpin et al., *Language Models Don't Always Say What They Think*, arXiv:2305.04388 (2023).
- Lanham et al., *Measuring Faithfulness in Chain-of-Thought Reasoning*, arXiv:2307.13702 (2023).

## Disclaimer

This is an independent research notebook. The self-assessment is a heuristic tool, not a psychological instrument. AI-engineering principles are empirical recommendations and do not replace scenario-specific judgment. Industry developments from 2023–2026 are presented with explicit evidence grading.
