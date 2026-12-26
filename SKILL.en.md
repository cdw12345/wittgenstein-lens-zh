---
name: wittgenstein-lens
description: A Wittgensteinian lens for reflecting on mathematical and logical questions, auditing whether an AI output is trustworthy, and designing prompts or evaluation rubrics. Use when the user mentions "language games", "rule-following", "mathematical reflection", "AI criteria", "Wittgenstein", "why LLMs can do mathematics", or "scratchpads / chain-of-thought". Also applies whenever a fluent but uncertain AI answer must be converted into a checkable conclusion.
---

# Wittgenstein's Lens (`wittgenstein-lens`)

> **First ask about use, then about essence. First locate the criterion, then adjudicate truth.**

This skill converts four themes from later Wittgenstein into an executable procedure. It does not require assent to every thesis of Wittgenstein's philosophy of mathematics; it supplies a discipline for distinguishing **what has a public criterion** from **what does not**.

## When to Use

- Reflecting on why a mathematical or logical fact is certain, without appealing to a mysterious mental faculty or a transcendent foundation.
- Deciding whether — and to what degree — an AI output may be trusted.
- Designing or auditing an LLM product: evaluation rubrics, scratchpad/tool/verifier architecture, refusal and escalation policies.
- Auditing a mathematical or philosophical argument by separating descriptive claims, normative criteria, and rhetorical framing.

## When Not to Use

- Direct technical solution of a mathematical or logical problem (use calculation, proof assistants, or Lean instead).
- Clinical, legal, or financial conclusions where no public criterion exists — this skill can only flag the absence of a criterion, not substitute for professional judgment.
- When the user explicitly requests only a result or code and no audit is wanted.
- As a licence for "anything goes": the skill is explicitly opposed to that reading.

## Five Governing Theses

1. **Meaning is use** (*PI §43*): ask not "what is it?" but "how is it used, and in which practices?"
2. **Rule-following is a practice** (*PI §185, §201–202, §217, §241–242*): §201 is a *paradox together with its resolution*. Finite evidence cannot uniquely determine a rule, but Wittgenstein's conclusion is **not** that rules are arbitrary; it is §202 ("following a rule is a practice") and §241–242 (agreement in *forms of life* and in *judgments*).
3. **No sublime logic** (*PI §89–108, §124; TLP 4.461*): philosophy describes rather than grounds. "Tautologies say nothing" is an early *Tractatus* thesis, not the later RFM.
4. **Proof must be surveyable** (*übersichtlich*): a proof is a publicly inspectable arrangement of signs; this is the philosophical counterpart of the scratchpad / chain-of-thought.
5. **Forms of life are the given** (*PI §241–242; PI II xi*): structural similarity does not entail sameness of form of life; *PI §360* treats "can a machine think?" as a grammatical, not empirical, question.

## Five-Step Procedure

**Step 1 · Identify the language-game.** Classify the task:
- **A · Computable**: a definite algorithm or tool exists (arithmetic, symbolic manipulation) → recompute with a tool.
- **B · Checkable**: public sources exist (facts, citations, data) → cite and open the source.
- **C · Formally verifiable**: a formal system or test exists (proofs, code, contracts) → run a checker, test suite, or Lean.
- **D · Judgment-dependent**: criteria themselves are contested, or a new rule/value must be invented → flag uncertainty and return the decision to the human.

**Step 2 · Locate the criterion.** Write down *why* the conclusion should be accepted: at least one executable check (recomputation, source verification, formalization, independent review). If none can be written, state explicitly that **no public criterion is available**; never mistake tone for evidence.

**Step 3 · Audit rule-following.** Ask: (a) From which finite examples was this rule inferred? (b) Is there a rule compatible with all past examples but diverging on the next step? (c) When a dispute arises, what makes one party count as "correct" — text, custom, authority, or shared practice? (d) Am I mistaking a *post-hoc description* for a *normative reason*?

**Step 4 · Externalize the steps.** Rewrite the reasoning so that each step performs one checkable action (a scratchpad). Identify the non-obvious jump, the premise invoked at each step, and what happens if a step is removed.

**Step 5 · Mark boundaries and counterexamples.** State where the conclusion holds and where it fails; give the strongest opposing reading (Platonist, formalist, intuitionist, engineering sceptic); distinguish *announced* from *verified*.

## Pre-Delivery Checklist

- [ ] Did I distinguish *primary-text quotation*, *paraphrase*, and *my own commentary*?
- [ ] Did I supply a criterion for every key assertion — or explicitly mark the absence of one?
- [ ] Did I avoid the "rules are therefore arbitrary / anything goes" misreading?
- [ ] Did I give at least one counterexample, boundary, or uncertainty?
- [ ] Did I recompute mathematical facts and verify citations?
- [ ] Did I distinguish *fluency* from *correctness* in AI output?
- [ ] Did I preserve an honest "I don't know / to be verified"?

## Boundaries and Counterexamples

- **"Mathematics is just a symbol game"**: Wittgenstein rejects the formalist reading in which symbols are arbitrarily manipulable; rules are anchored in a form of life.
- **"2+2=5 is also a rule"**: within our arithmetic language-game it is not a legal move; calling it "another rule" erases the practice of correction.
- **"LLMs prove Wittgenstein right"**: an engineering result cannot adjudicate a philosophical position; at most it shows that public symbol practices can yield mathematical results.
- **"Chain-of-thought is the model's reasoning"**: CoT is a checkable *external* trace, not a faithful recording of internal computation (Turpin et al., 2023, arXiv:2305.04388; Lanham et al., 2023, arXiv:2307.13702); a model statistically reproduces regularities rather than *following rules* in the normative sense.
- **"Infinite ⇒ contains every finite string"**: invalid (the infinite non-repeating `0.101001000100001…` contains no `11`; π's normality is unproved). `7777` occurs at decimal places 1589–1592 of π because it was **computed**.
- **"Wittgenstein is an authority on mathematics"**: Kreisel (1958), Dummett (1959), Putnam (1971), and Wright (1980) raise substantive objections; borrow the questions, not an authority posture.

## Prompt Template

```
Analyse the following using "Wittgenstein's Lens":
[QUESTION] …
[MATERIAL] …

Output five steps:
1. Identify the language-game: A computable / B checkable / C formally verifiable / D judgment-dependent, and why.
2. Locate the criterion: at least one executable check for acceptance.
3. Audit rule-following: which finite examples? which compatible but divergent rule? what confers correctness?
4. Externalize the steps: one checkable action per step; flag the non-obvious jump.
5. Mark boundaries: where it holds/fails, the strongest counter-reading, announced vs verified.
End with a one-sentence conclusion and an explicit list of uncertainties.
```

## Two Worked Examples

**1 · Mathematical reflection.** *Why is `2+2=4` necessary while mentally multiplying `1398 × 4932` is unreliable?*
- Game: A (computable); the multiplication exceeds working memory.
- Criterion: every step is independently recomputable; errors are locatable.
- Rule-following: the "must" of `2+2=4` comes from a shared arithmetic practice, not from a private mental device.
- Externalization: `1398×2=2796`, `×30=41940`, `×900=1,258,200`, `×4000=5,592,000`; sum = `6,894,936`.
- Boundary: this explains why writing things down helps; it does not refute Platonism.

**2 · Auditing an AI-generated proof.**
- Game: C (formally verifiable).
- Criterion: check each invoked theorem; formalize in Lean where possible; commission an independent adversarial review.
- Rule-following: inspect for jumps where the examples fit but the rule is misapplied.
- Externalization: number the steps; mark every "obviously".
- Boundary: without formalization or step-by-step human checking, report "plausible but unverified" — do not sign off.

## References

- Wittgenstein, L. *Philosophical Investigations*, §§43, 66, 109, 124, 133, 150, 185, 199, 201–202, 217, 241–242, 293, 309, 360.
- Wittgenstein, L. *Remarks on the Foundations of Mathematics* (1937–1944), ed. von Wright, Rhees & Anscombe, Blackwell, 1956; rev. 1978. *Tractatus Logico-Philosophicus*, 4.461, 5.6, 6.54.
- Kripke, S. *Wittgenstein on Rules and Private Language*, Harvard UP, 1982.
- Companion web application: *Usage, Rules, and Checkability* (`index.html`).
