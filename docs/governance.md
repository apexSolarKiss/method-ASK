# Governance

Governance means the arrangements that establish who may decide what, under which authority and limits, how decisions and actions are checked, challenged, or corrected, and who remains answerable for the outcome.

This doctrine governs **governance architecture**: the arrangement by which a normative source is constituted or recognized, decision rights are allocated and constrained, action is executed and verified, and both rules and their applications remain revisable, adjudicable, and answerable. It may **operationalize** a pre-existing source of intent or help **constitute** a collective one. **Procedure alone does not confer legitimacy on arbitrary intent.**

Governance is articulated separately from the [normative apex](normative-apex.md) — and beside it, not inside it — because it has its own decomposition, its own consumer scope, and its own domain implementations. The two are jointly necessary in consequential, delegated, or collective systems.

## A governed system in practice

A governed system is a defined activity together with the people, roles, tools, rules, and decision paths organized under that arrangement. It need not be a government or a single software application: a publication workflow can be a governed system, and so can a production pipeline or an AI-assisted project.

Consider a team commissioned to produce a report. Its governing arrangement identifies who may adopt the report's purpose and publication standard, who may research or draft it, what review is required, and who may approve publication. During the work, a researcher may find a better framing for the brief. That improvement is a proposal; it does not replace the approved brief until the role entitled to change it adopts the change. Likewise, a reviewer may advise or may hold a binding decision right, depending on the grant. When errors or disputes arise, they go to the person or process authorized to resolve them, with a route to correction and someone answerable for the result. The design problem is keeping those decision rights distinct as the work is interpreted, divided, delegated, or revised.

The source of intent is the role authorized to adopt the purpose and governing standard. Governance is the arrangement that establishes and limits those decision rights and provides the checks, review, and recourse through which they operate. One person may occupy several roles; the functions remain distinct. Governments and corporate boards are examples of governance, not prerequisites for it.

Governing does not mean determining every action. A rule can require approval without the software actually preventing an unapproved release. Enforcement makes particular requirements effective; verification supplies evidence about whether they were met. Calling a workflow governed proves neither that its rules are legitimate nor that its participants or tools comply with them.

## The altitude split

```text
normative apex            purpose · governing standard · ultimate answerability
governance architecture   constitution / recognition of authority · rulemaking · delegated discretion ·
                          execution · verification · adjudication · revision · recourse
operational floor         boundary established through governed rules · thresholds · limits · exceptions
execution substrate       mechanisms that carry, expose, apply, or enforce the floor
```

**Authority and recourse appear in both.** The apex states them as normative *requirements* — authority must be legitimate, recourse must remain locatable. Governance provides their institutional *mechanisms* — how authority is constituted or recognized, how recourse is operated. The two docs are complementary, not duplicative.

## Enforcement is not governance

Enforcement makes a rule effective. Governance asks whether the standard is legitimate, who may specify and revise it, who may apply it, who verifies the application, and who answers when either rule or application proves wrong. A perfectly enforced bad rule is not better governed because it is perfectly enforced; it can be harder to contest. The capacity to stop a system is power; the right to do so, under a standard, with limits, and with someone answerable, is governance.

The existence of machinery built around a rule does not by itself establish that the rule remains justified. Dependent metrics, workflows, and roles can create real transition costs, risks, and obligations. A usable correction path must let material evidence or argument reach examination of the rule itself, rather than test every challenge only for conformity to it. When revision or retirement is authorized, the change must reach the affected operational requirements, not only the rule's text, while necessary protections, surviving obligations, and required evidence remain preserved. This does not require costless reversal, continuous reauthorization, renewed examination of a rejected challenge on unchanged grounds, or an executor's free-standing normative veto.

**Formal assurance.** A proof that an implementation satisfies a specification establishes that relation under stated assumptions. It does not by itself establish that the specification expresses the intended requirement, that the requirement is legitimate, or that deployment meets those assumptions. Formal verification can support protective constraints or authorized correction as well as faithful execution of a harmful rule; its contribution depends on the property established + the conditions under which the result applies. Technical scope: [Lean's proof/meaning distinction](https://lean-lang.org/doc/reference/latest/ValidatingProofs/) + [seL4's proof assumptions](https://www.sel4.systems/Verification/assumptions.html).

## Operational governance

A durable governance architecture keeps these functions distinct, auditable, and answerable, even when one organization or one person occupies several:

- **rulemaking** — translate the governing standard into predicates, limits, and exceptions.
- **delegated discretion** — bounded (Dworkin *weak*) judgment exercised by an authorized decision-maker within the governing standard and delegated scope.
- **execution** — apply the rule.
- **verification** — test whether the rule was applied correctly.
- **adjudication** — hear the disputed case.
- **revision and recourse** — identify who can contest a decision, refusal, delay or omission, who must hear and answer the challenge, and who can correct the rule or its application or provide relief. The challenge may concern authority itself. The applicable arrangement determines the remedy.

The **Montesquieu separation** runs through all of it: rulemaking, execution, and adjudication are different powers, and collapsing them into one unanswerable layer is arbitrary power, however reliable. The same separation is the spine of [`docs/bounded-generativity.md`](bounded-generativity.md) (legislative grammar / executive generation / judicial selection): bounded generativity is the **generative-artifact instance** of this general architecture, not a separate idea.

That separation is functional, not necessarily spatial, organizational, or actor-level. **A control may be internal to the governed system while remaining external to the execution function it constrains.** As with [relative externality](relative-externality.md) between surfaces, the relation must name both sides. Holding the execution role does not itself confer the right to authorize, waive, or revise the control; any such right comes from the governing arrangement. Whether execution can circumvent or rewrite the control is a separate technical question. Neither this division of authority nor technical isolation, by itself, establishes the control's legitimacy, effectiveness, or independence from the relevant error class.

**Timely checking.** Where a check is claimed to protect a consequence, its evidence and authorized response must be capable of affecting the process while that protection remains possible. A later finding may support adjudication, remedy, or prevention of repetition; it does not establish prevention of the completed event. Distinct roles and recorded approvals establish neither an adequate response window nor an effective intervention path. This does not require a person to match execution speed or inspect every act: prior constraints, bounded automation, and delegated judgment may perform that work, with adequacy established for the relevant claim and failure class. Where the system being assessed can alter the evaluator or its evidence channels, that dependence belongs in the assessment; technical dependence alone establishes neither correlated error nor reliable independence. A timing limit does not itself authorize bypassing a required gate or prove that every bounded control is impossible.

**Domain authority** is a bounded instance of delegated discretion: a domain authority exercises weak-discretion judgment within a named subject area. Domain expertise alone confers no project-level decision rights. Name the effect of the contribution. An expert may advise, a delegate may bind within a grant, and the same person may separately own the project intent. In each case identify what the person can settle and who may review it.

**Recursive delegation** stays inside the grant that creates it. A delegate may redelegate only what its own delegation allows, and a downstream scope may not silently exceed the upstream one. Where a parent delegates work to computational subagents, verification and integration of what returns remain assigned to the parent unless the governance arrangement explicitly assigns verification or integration elsewhere; a scoped binding grant elsewhere does not by itself relieve the parent of either. Local binding authority and ultimate recourse stay distinct at every depth: a delegate that may bind within its named scope does not thereby answer for the system, and actor identity or capability — human or computational — establishes no accountable office by itself. Offices are constituted or recognized; they are not inferred from capability.

## Authorization recognition is downstream and defeasible

Governance may encode recognized authority in identities, roles, credentials, signatures, delegated scopes, permissions, and approval paths. The execution layer may verify those carriers against the current governing policy. Absent a policy-defined conflict, revocation, scope breach, constraint, or escalation condition, an authorization result that passes the current governing policy is operative within its recognized scope: the executor does not acquire a free-standing normative veto over a decision the current policy recognizes as authorized.

Operational recognition is evidence of a grant, not the source or final proof of the authority behind it. The apex or an authorized governance process may later determine that the identity, delegation, scope, policy, approval, or its application was invalid, stale, forged, revoked, mistaken, or misapplied. That adjudication governs the disputed case and activates correction and recourse.

Technical access, authenticated identity, system-recognized authorization, and legitimately conferred authority are distinct layers. Governance may connect them through evidence and policy; no layer collapses into the next. Verification recognizes and applies an upstream grant; it neither originates nor legitimates it.

A later policy revision changes the rule going forward and does not, by itself, retroactively invalidate acts that satisfied the policy then in force. Adjudication asks the different question: whether an earlier act actually satisfied the rule that governed it.

## Constitutive governance

Governance does not only operationalize an existing source; it can help constitute a collective one. A democratic polity becomes capable of binding intent through a defined electorate, constitutional offices, procedure, scope, decision, closure + recourse; a corporation through its charter, ownership or membership, board authority, delegated officers, fiduciary duties + review. These arrangements do not make every decision legitimate merely by existing; they make authority, scope, closure + recourse attributable. Arithmetic supplies none of these — **a poll aggregates; a constituted collective decides.** In collective cases the relation is recursive: governance helps constitute the body capable of expressing binding intent, while that governance remains grounded in prior constitutional or normative commitments.

## The non-identities

- **enforcement ≠ governance** — applying or holding an operational floor is not authorizing the standard, governing its application, or judging the disputed case.
- **determinism ≠ a standard** — a perfectly reliable trigger is not the standard it fires on.
- **a reflex ≠ a conscience** — firing when someone else has decided is not deciding what is wrong.

A fourth is argued in full in the essay line and carried here by reference: **incorruptibility ≠ legitimacy** — an incorruptible mechanism can faithfully execute an illegitimate command (see [*Determinism Is Not a Standard*](https://atomicspacekitten.substack.com/p/determinism-is-not-a-standard)).

## Artifact governance

**Artifact governance** is governance applied to a single produced artifact rather than a system: it binds an accepted artifact to its **claim register, permitted use, circulation, approval, and answerability.** It is the domain implementation of governance architecture inside a production pipeline — image-making and asset production are the worked instances ([`examples/image-making-source-of-intent.md`](../examples/image-making-source-of-intent.md); [**pipeline**](https://github.com/apexSolarKiss/pipeline)).

Artifact governance does **not** author the work. **Authorship is attributable through source of intent, bounded discretion, judgment-bearing intervention, selection, and closure.** Artifact governance constrains and records the accepted work's claim, use, and answerability; it preserves attribution and recourse, but it does not itself create authorship.

## Governance record

A **governance record** carries the durable **trace and stated basis** of artifact-governance decisions: capture, provenance, curator, rationale, approval history. It **supports audit and recourse**; it does **not** by itself prove the decision was legitimate, correctly applied, or genuinely reviewed — a record may be incomplete or self-serving. **The record is the carrier, not the governance function.**

## Classification

Governance architecture, generalized beyond any single project. It clears the promotion bar by multi-domain recurrence: state and physical-enforcement cases (the essay line), constituted-collective cases, and artifact-governance instances in image-making and asset production. It is a distinct articulation surface from the apex, ratified on separability and legibility grounds; the stronger "co-primitive" taxonomy is **held**, not asserted.

## Self-superseding clause

This doctrine should be superseded by a refactor if a common parent with [`docs/normative-apex.md`](normative-apex.md) is earned, or if **artifact governance** accrues enough cross-domain implementation detail to warrant its own subordinate doc. The taxonomy of governance relative to the apex is held open for fresh-context review.

## Anchors

Anchor reading lives in [`docs/articles.md`](articles.md). [*Determinism Is Not a Standard*](https://atomicspacekitten.substack.com/p/determinism-is-not-a-standard) (the silicon / limit case, argued in full) and [*You Cannot Build Your Way to the Apex*](https://atomicspacekitten.substack.com/p/you-cannot-build-your-way-to-the) (the synthesis) carry the arguments this doctrine states in compact form; Dworkin (*Taking Rights Seriously*) and the Montesquieu separation are the jurisprudential grounding.
