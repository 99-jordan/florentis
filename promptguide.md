# Developer Guidelines

## Purpose
This repository powers our founder-focused MVP studio website. The site is more than a brochure — it’s an explorable journey where founders can reflect, learn, and act. The codebase should reflect the same values: clear, guiding, genuine, and progressive. Every decision in this repo should help us build trust, reduce friction, and move fast without breaking the foundation.

---

## Coding Standards & Best Practice Reference

We stand on the shoulders of best practice. For deeper reading, see:

- **Coding Standards and Best Practices Guide**  
  Practical advice on naming conventions, readability, and maintainability.  
  [devcom.com — Coding Standards Guide](https://devcom.com/tech-blog/coding-standards-and-best-practices-guide-implementation-tips/?utm_source=chatgpt.com)

- **GNU Coding Standards**  
  A classic reference for clarity and structure across projects.  
  [GNU Coding Standards](https://en.wikipedia.org/wiki/GNU_coding_standards)

- **Coding Standards Checklist**  
  Lightweight checklist for consistent software development.  
  [Manifestly — Coding Standards Checklist](https://www.manifest.ly/use-cases/software-development/coding-standards-checklist?utm_source=chatgpt.com)

---

## Core Development Guidelines

### 1. Naming with Clarity
Variables, functions, and components should read like they belong in a conversation with a founder: honest, descriptive, no jargon.  
Example: `getUserFeedback()` not `procUsrFb()`.

### 2. Keep It Simple
Our brand values progress through clarity. Simplicity in code reduces onboarding friction and mirrors the simplicity we want for founders using our site. Apply KISS and YAGNI — build only what’s needed today.

### 3. Don’t Repeat Yourself
Founders shouldn’t have to answer the same question twice — and neither should we in our code. Reuse logic, keep things DRY.

### 4. Modular & Progressive
Design components to be modular and future-proof. Each piece should do one thing well, like our services: Build, Guidance, Partnership, Education. This is SRP in practice.

### 5. Documentation with Purpose
Document like you’re guiding someone new to the journey. Use comments to explain why, not just how. Keep READMEs short, genuine, and helpful.

### 6. Consistent Style
Use tools like ESLint, Prettier, or EditorConfig to enforce consistency. Just as our site has warm, progressive colours, our code should have a consistent style that feels inviting and approachable.

### 7. Version Control with Storytelling
Commits are our trail of progress. Write them like mini-stories:  
`feat: add advisory reflection form`  
`fix: adjust pricing table styling`  
`refactor: simplify onboarding flow`

### 8. Testing as Trust
Our brand is built on trust. Tests ensure stability and prevent regressions, just like our process ensures founders can trust each step.

### 9. Refactor Progressively
We don’t need perfection on day one. Like our partnership tier, we improve over time with small, meaningful iterations.

## Development Philosophy

Our site guides founders to understand themselves and their ideas. The code should do the same for developers. Anyone opening this repo should feel welcomed, supported, and confident they can contribute without confusion.

We write code the way we talk to founders: clearly, honestly, and with progress in mind.

---

## Final Thought

This codebase isn’t just about building a website. It’s about building trust — in our product, in our process, and in the journey we guide founders through. Keep it clean, keep it human, and keep it moving forward.