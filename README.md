# ASVAB Prep

A study site for the ASVAB (Armed Services Vocational Aptitude Battery): lessons, practice
questions with explanations, vocabulary flashcards, and timed practice tests.

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS. There is no database and no
third-party service: content lives in the repository and study progress is saved in the browser.

## What's in it

| Area | Route | What it does |
| --- | --- | --- |
| Dashboard | `/` | Progress per subject, AFQT readiness, suggested next steps |
| Study | `/study` | Short lessons for every topic, with worked examples |
| Practice | `/practice` | Untimed questions by subject or topic, with an explanation after each |
| Tests | `/test` | Timed AFQT test, full test, or a single section, with answer review |
| Flashcards | `/flashcards` | Vocabulary deck for Word Knowledge |

Subjects covered: Arithmetic Reasoning, Word Knowledge, Paragraph Comprehension, Mathematics
Knowledge (these four make up the AFQT), General Science, Electronics Information, Auto & Shop
Information, and Mechanical Comprehension. Assembling Objects is not included because it needs
picture-based questions.

Practice-test sections use the question counts and time limits of the computer-based test
(CAT-ASVAB). The "AFQT mix" percentage shown in the app is raw accuracy with the verbal sections
counted double; it is a study signal, not an official AFQT percentile.

## Running it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and sign in.

Other commands:

```bash
npm run build        # production build
npm run lint         # ESLint
npm run check:data   # validate the question bank, lessons, and flashcards
```

## Signing in

Everyone shares one username and password; there are no individual accounts. The login is checked
on the server and stored as an HTTP-only cookie for 30 days.

The password is not stored in this repository, only a hash used to verify it. To use your own
login, set two environment variables (locally in `.env.local`, or in your host's project
settings) and redeploy:

```
SITE_USERNAME=yourname
SITE_PASSWORD=your-password
```

To change the built-in default instead, run
`node scripts/make-verifier.mjs <username> <password>` and paste the output into
`DEFAULT_VERIFIER` in `lib/auth.ts`.

Because the login is shared, progress (answers, completed lessons, flashcards, test history) is
kept in each browser's local storage. It does not follow you to another device, and clearing site
data erases it.

## Editing content

| File | Contents |
| --- | --- |
| `data/subjects.ts` | Subjects, their topics, and practice-test section lengths |
| `data/questions/<subject>.ts` | Question bank for one subject |
| `data/lessons/<subject>.ts` | Lessons for one subject |
| `data/vocab.ts` | Flashcard words |
| `lib/types.ts` | The shape every question, lesson, and flashcard must follow |

A question's `topic` must match one of its subject's topics exactly. Answer choices are shuffled
when shown, so don't write choices like "all of the above". Run `npm run check:data` after
editing.
