# Evaluation Framework

## Interview Format

Live, over-the-shoulder. We watch the candidate work in real-time with their AI tooling. We're not grading a final artifact — we're observing **how they work**.

## The Three Layers

| Layer | Time | Spec Clarity | Stubs Provided | Primary Signal |
|-------|------|-------------|----------------|----------------|
| Layer 1 | ~15 min | Detailed spec, clear acceptance criteria | Yes — typed props, empty files, directory structure | Speed, pattern-following, AI fluency |
| Layer 2 | ~25 min | Partial — "what" not "how" | Minimal — maybe a directory | Product thinking, architecture |
| Layer 3 | ~20 min | Just a goal ("users need X") | None | Ambiguity tolerance, prioritization, system design |

## Evaluation Dimensions

### 1. Orientation (first 5 min)

How do they enter an unfamiliar codebase?

**Strong signals:**
- Reads README / CLAUDE.md before coding
- Explores file structure, reads existing modules
- Looks at DocsModule (the reference implementation) before building their own
- Asks AI to summarize the architecture rather than diving in blind

**Weak signals:**
- Starts coding immediately without reading
- Asks AI to "build X" without giving it codebase context
- Ignores existing patterns, invents their own structure
- Doesn't look at how the server/client/hocuspocus connect

### 2. AI Collaboration (throughout)

How effectively do they use AI as a tool?

**Strong signals:**
- Gives AI specific context: file paths, existing patterns, constraints
- Breaks work into reasonable chunks — not "build the entire feature"
- Reviews AI output — catches mistakes, trims bloat, adjusts
- When AI gets stuck, changes approach rather than re-prompting the same thing
- Uses AI for exploration ("what does this module do?") not just generation

**Weak signals:**
- Copy-pastes AI output without reading it
- Keeps re-prompting the same failing approach
- Lets AI generate 500 lines when 50 would do
- Doesn't verify the code works before moving on
- Uses AI as a crutch — can't explain what the code does when asked

### 3. Technical Execution (Layer 1)

Can they ship working code that fits the codebase?

**Strong signals:**
- Code follows existing patterns (NestJS module structure, API client style, component patterns)
- It works — they test it manually or with automated tests
- Clean code — no dead imports, no commented-out blocks, no AI artifacts
- Proper error handling where it matters

**Weak signals:**
- Code works but looks nothing like the rest of the codebase
- Doesn't test — "it should work" without verification
- AI-generated bloat left in (unnecessary abstractions, over-engineered error handling)
- Breaks existing functionality

### 4. Product Thinking (Layer 2–3)

Can they make decisions in ambiguous situations?

**Strong signals:**
- Makes a decision and articulates the tradeoff ("I'm going with X because Y, but Z would also work if...")
- Scopes intelligently — builds the 80% case first, notes edge cases for later
- Asks good clarifying questions ("should this work for multiple users simultaneously?")
- Considers the user's experience, not just the implementation

**Weak signals:**
- Freezes when requirements are unclear — waits for direction instead of proposing
- Builds for every edge case before the happy path works
- Can't articulate why they made a choice
- Over-engineers: adds config, feature flags, abstraction layers for a 20-min task

### 5. Prioritization (Layer 3)

With limited time and an open-ended goal, what do they do?

**Strong signals:**
- Identifies the highest-value thing to build first
- Ships something working rather than getting halfway through something ambitious
- Cuts scope explicitly: "I'm skipping X to focus on Y because..."
- Leaves the codebase in a clean state — no half-built features with TODO comments everywhere

**Weak signals:**
- Tries to build everything, finishes nothing
- Spends time on polish before core functionality works
- Doesn't communicate what they're prioritizing or why
- Leaves broken code — worse than not attempting

## What Makes a Good Interview Question?

A good question at Layer 2–3 should satisfy ALL of these criteria:

### 1. Forces a Real Decision

Bad: "Add a delete button to comments" (no decision — just implementation)
Good: "Users should be able to respond to comments" (Thread? Reply? Emoji react? Inline? Sidebar? Candidate decides.)

The question is good if two competent engineers would build it differently and both be right.

### 2. Has Observable Tradeoffs

The candidate should be able to articulate why they chose their approach over alternatives. If there's only one reasonable approach, there's no signal.

Examples of good tradeoff surfaces:
- **Where does state live?** (server vs client vs Yjs doc vs URL)
- **What's the interaction model?** (modal vs inline vs sidebar vs floating)
- **What's the data model?** (denormalized for speed vs normalized for correctness)
- **What scope to cut?** (which edge cases matter now vs later)

### 3. Requires Touching Multiple Layers

Bad: "Add a CSS animation to the sidebar" (client-only, no architecture)
Good: "Add version history to documents" (needs: server route, DB schema change, client UI, possibly Hocuspocus integration)

Cross-cutting tasks reveal whether the candidate understands the system or just one layer.

### 4. Has a Natural "Good Enough" vs "Great" Spectrum

The question should have a clear minimum viable answer and a much better answer that requires more thought.

Example: "Add comments to documents"
- **Minimum**: Save comment text + position to server, show in sidebar. Works.
- **Better**: Comments anchored to text ranges, survive document edits, show inline markers.
- **Great**: Threaded replies, resolve/unresolve, real-time sync across users, keyboard navigation.

We don't expect "great" in 20 min — but **where they land on this spectrum** and **whether they consciously chose their stopping point** is the signal.

### 5. Can't Be Fully Solved by AI Alone

If the candidate can type "build comments for a TipTap editor" and get a working solution, the question is too well-documented. Good questions combine:
- Domain-specific context (our specific data model, our specific patterns)
- Product ambiguity (what should the UX be?)
- Integration complexity (touches multiple packages in our monorepo)

AI can generate code for any of these individually. The human's job is to **orchestrate** — decide what to build, in what order, and whether the AI's output fits.

### Question Quality Rubric

Rate each candidate-facing question:

| Criteria | 1 (Bad) | 3 (Okay) | 5 (Great) |
|----------|---------|----------|-----------|
| Decision surface | One right answer | A few options | Multiple valid approaches with real tradeoffs |
| Layer coverage | Single file change | One package | Crosses client + server (+ maybe hocuspocus) |
| AI resistance | First Google result solves it | AI gets 70% right | AI needs heavy guidance + human decisions |
| Scope spectrum | Binary (done/not done) | 2 levels of quality | Clear minimum → good → great progression |
| Observability | Only see final code | Can see some process | Decisions, tradeoffs, and priorities are all visible |

Questions scoring <3 on any dimension should be reworked.

## Evaluation Scorecard (per candidate)

| Dimension | 1 | 2 | 3 | 4 | 5 | Notes |
|-----------|---|---|---|---|---|-------|
| Orientation | | | | | | How they entered the codebase |
| AI Collaboration | | | | | | How they used their tools |
| Technical Execution | | | | | | Does the code work + fit the codebase |
| Product Thinking | | | | | | Quality of decisions under ambiguity |
| Prioritization | | | | | | What they built, what they cut, why |
| **Overall** | | | | | | Would I want to pair with this person? |

Scoring:
- 1: Concerning — red flag
- 2: Below bar — needs significant growth
- 3: Meets bar — solid, would be effective
- 4: Above bar — strong, would raise team quality
- 5: Exceptional — notably impressive

## What We're NOT Evaluating

- **Speed of typing** — AI handles that
- **Memorized API knowledge** — they can look things up
- **Perfect code on first try** — iteration is fine, expected even
- **Completing everything** — we care about what they did with the time, not whether they finished
- **Choosing the "right" architecture** — we care that they chose deliberately and can defend it
