# VENTHU team plan: Thinh, Quang, Tung Bach

The code is complete and was tested end to end in a browser against a simulated Firebase backend. Your first job is to
run it against your real Firebase project (Day 1 below). The split gives each person **their own files**, so you can
work in parallel without Git conflicts. Each person can then understand, test and present their part, and improve it.

```
                ┌─────────────────────── Thinh: foundation ───────────────────────┐
                │ Firebase project · firestore.rules · login & verification      │
                │ Layout/navbar · EN/ZH language system · styles · deploy        │
                └───────────────┬───────────────────────────────┬─────────────────┘
                                │ uses                          │ uses
   ┌──────────── Quang: read side ───────────┐   ┌──────── Tung Bach: write side ────────┐
   │ Home · Browse/search/filters            │   │ Write a review · Report button        │
   │ Course page · names of professors       │   │ Course advice forum (ask, answer,     │
   │ Rating/tag/review cards · averages      │   │ best answer) · Admin moderation       │
   │ demo content (sampleData.js)            │   │ demo-data loader                      │
   └─────────────────────────────────────────┘   └───────────────────────────────────────┘
```

| | Thinh | Quang | Tung Bach |
|---|---|---|---|
| Area | Foundation, accounts, security, look & feel, deploy | Search and reading reviews | Writing reviews, forum, moderation |
| Feature numbers (README) | 5, language toggle, design | 1, 2, 3 | 4, 6, 7 (forum) |
| Main difficulty | Security rules, auth flow | Filtering, sorting, data display | Forms, validation, batch writes, forum rules |

---

## Day 1 together (1–2 hours, everyone)

1. Thinh creates the Firebase project and a **private** GitHub repository, then adds Quang and Tung Bach to both
   (Firebase: Project settings → Users and permissions → Editor; GitHub: Settings → Collaborators).
2. Everyone follows README steps 1, 3 and 5 on their own laptop and sees the site running.
3. Thinh deploys the rules (README step 4) and makes all three of you admins (README step 6, once per person).
4. Read `docs/DATABASE.md` together. It is the contract between the three parts: if you want to add or rename a
   field, agree in the group chat first.
5. Agree on these shared rules:
   - **Text:** never write English directly in a page. Add a key to `src/i18n/translations.js` in **both** `en` and `vi`,
     inside your own section (sections are marked with comments), then use `t('your.key')`.
   - **Styles:** reuse existing classes (`card`, `btn btn-primary`, `stack`, `grid two`, `chip`…). If you need a new
     one, add it at the bottom of `styles.css` under a comment with your name.
   - **Settings:** shared limits live in `src/config.js` and `src/data/constants.js`. Tell the group before changing them.

## Git workflow (simple version)

```bash
git checkout main && git pull                 # always start from the latest main
git checkout -b quang/browse-sorting          # one branch per task: name/what
# ... work, then:
git add -A && git commit -m "Browse: add sort by most reviews"
git push -u origin quang/browse-sorting       # open a Pull Request on GitHub
```

- One teammate reviews every Pull Request before it is merged (read the code, run it locally).
- Pull `main` into your branch every day (`git pull origin main`) so conflicts stay small.
- The two shared files (`translations.js`, `styles.css`) are where conflicts happen. Keep those changes small and push them often.

---

## Part 1: Thinh (foundation, accounts, security, design, deploy)

**Files**

```
package.json  vite.config.js  index.html  .env.example  .gitignore
firebase.json  .firebaserc  firestore.rules  firestore.indexes.json  vercel.json
src/main.jsx  src/App.jsx  src/firebase.js  src/config.js  src/styles.css
src/context/AuthContext.jsx  src/services/authService.js
src/i18n/LanguageContext.jsx  src/i18n/translations.js  src/data/constants.js
src/components/Layout.jsx  Feedback.jsx  Disclaimer.jsx  RequireAuth.jsx  SignInPrompt.jsx  LegalText.jsx
src/pages/LoginPage.jsx  VerifyEmailPage.jsx  RulesPage.jsx  PrivacyPage.jsx  TermsPage.jsx
src/pages/NotFoundPage.jsx  SetupNeededPage.jsx
```

**Understand these ideas:** React context (`useAuth`, `useLanguage`), protected routes (`RequireAuth`), Firebase email
verification and why we refresh the token (`refreshUser`), and how `firestore.rules` checks every write on the server.

**Test checklist**
- [ ] Sign up with any email (Gmail, Outlook, school) → verification page. The same email twice → "already exists".
- [ ] Sign-up is refused until both boxes are ticked: the rules, and the Terms of Service + Privacy Policy.
- [ ] `/privacy` and `/terms` open from the footer and from `/rules`, in both languages, with the email address from `src/config.js`.
- [ ] Before clicking the email link: "I’ve clicked the link" says not verified; `/write` and `/forum/new` redirect to `/verify`.
- [ ] After verifying: sign out, sign in, wrong password message, "Forgot your password?" email arrives.
- [ ] EN/ZH toggle changes every page, and the choice is remembered after a reload.
- [ ] Phone width (Chrome DevTools → device toolbar, 390 px): menu button works, nothing overflows.
- [ ] Rules really protect the data: Firebase console → Firestore → **Rules → Rules Playground**. Simulate a `create` on `/reviews/test` as an authenticated user with data `{ "status": "approved" }` → **denied**. Simulate a `get` on `/reports/abc_uid` as an unauthenticated user → **denied**.
- [ ] `npm run build` + `firebase deploy --only hosting` works, and refreshing `/courses/cs1350` on the live site works.

**Next improvements (pick 1–2)**
- "My account" page: list my reviews and their status (pending/approved). Needs a rules change so authors can read their own pending review.
- Add Traditional Chinese (`zh`) as a third language (see the comment at the top of `translations.js`).
- A manual dark/light switch in the navbar (dark mode currently follows the phone setting).

---

## Part 2: Quang (search and reading)

**Files**

```
src/services/catalogService.js  src/services/stats.js  src/data/sampleData.js
src/components/Stars.jsx  RatingSummary.jsx  TagList.jsx  ReviewCard.jsx  ItemCards.jsx
src/pages/HomePage.jsx  BrowsePage.jsx  ProfessorPage.jsx  CoursePage.jsx
```

**Understand these ideas:** `useEffect` for loading data (and why we use the `active` flag), `useMemo` for filtering,
URL search params (`?q=…&dept=phys`), how `computeStats` turns reviews into averages, and why the catalog is read
from one summary document (`meta/catalog`).

**Test checklist**
- [ ] Search `cs1350`, `CS 1350`, `calculus`, `微積分`, a professor name without accents. All should find the right items.
- [ ] Filters on the Courses tab: department, difficulty, rating, teaching language, each sort option, "Clear filters".
- [ ] The Professors tab shows names only (no scores, tags or difficulty). Clicking a name shows that professor's courses.
- [ ] A shared link like `/browse?dept=phys` opens with the same filters.
- [ ] Course page numbers match the reviews (count them by hand for one course).
- [ ] Course page with two professors (General Physics I) lists both names without scores, and the reviews can be filtered by professor.
- [ ] A course with 1 or 2 approved reviews shows "Not enough reviews yet (n/3)" and no averages. It comes last in "Highest rated" and "Easiest first", and the rating and difficulty filters leave it out.
- [ ] Home page: only courses with 3 or more reviews fly as kites. With fewer than two such courses there are no kites and no kite hint.
- [ ] Signed out: averages visible, review text replaced by the sign-in card.
- [ ] Old professor links: `/professors/elena-hsu` opens the courses Elena Hsu teaches, and `/professors/nobody` opens `/browse`.

**Next improvements (pick 1–2)**
- Grade distribution bar chart on the course page (how many A / B / C / W).
- "Load more" button when a course has more than 10 reviews.
- "Was this review helpful?" votes (new field + rules change, discuss with Thinh).

---

## Part 3: Tung Bach (writing reviews, the forum, moderation)

**Files**

```
src/services/reviewService.js  forumService.js  adminService.js
src/components/RatingInput.jsx  ReportButton.jsx  ThreadCard.jsx
src/pages/WriteReviewPage.jsx  ForumPage.jsx  NewThreadPage.jsx  ThreadPage.jsx  AdminPage.jsx
```

**Understand these ideas:** controlled forms in React, validating in the browser **and** in `firestore.rules`, batch writes
(review + owner record saved together; forum post + spam limit saved together), transactions (approving an answer also updates the question's counter), sub-collections
(`forumThreads/{id}/replies`), why reviews have no author field while forum posts show a nickname, and how approving a
review recalculates the averages and the catalog summary.

**Test checklist**
- [ ] Review form: empty → list of errors; phone number / email / student ID → blocked; "stupid" or "ngu" → warning.
- [ ] Submit a valid review → "waiting for a moderator". Same course again → "already reviewed".
- [ ] Admin → Reviews: approve → the course's averages change. Reject → stays hidden.
- [ ] Forum: ask a question linked to 2 courses → "waiting for review", and only you see it. Admin → Forum posts → Approve → it appears in the forum list, on the home page and on both course pages.
- [ ] From a second account: answer it. Only that account and moderators see the answer, and the count stays at 0. Approve it → the count goes to 1 and "No answers yet" disappears.
- [ ] Reject an answer → visitors don't see it and the count doesn't change. Delete a pending post of your own → it leaves the moderators' list.
- [ ] Back on the first account: mark the best answer → it moves to the top with a green border. Unmark it.
- [ ] Delete your own answer → it disappears for others. Delete your own question → it leaves the list.
- [ ] Signed out: the forum is readable, and the answer box says "Sign in to answer".
- [ ] Report an answer → Admin → Forum reports → Hide → it disappears for visitors (admins still see it marked "Hidden").
- [ ] Hide and ban → that account can still read but can no longer post (try it).
- [ ] Admin → Data: Load demo data, Remove demo data (forum replies too), Recalculate, Recount forum answers, Import JSON (try one with a mistake → clear error).

**Next improvements (pick 1–2)**
- "Helpful" votes on answers (needs a votes sub-collection so each account votes once; discuss the rules with Thinh).
- Email or LINE notification when someone answers your question (needs Cloud Functions or a bot, so the Blaze plan).
- Show the moderator queue size in the navbar for admins ("Admin (3)").
- Moderator log: who approved/hid what and when (new `modLog` collection, admin-only).

---

## Suggested timeline (3 weeks)

| Week | Thinh | Quang | Tung Bach |
|---|---|---|---|
| 1 | Firebase + repo + rules deployed; everyone running locally; read your files | Read your files; test checklist; fix anything odd | Read your files; test checklist; fix anything odd |
| 2 | Deploy to the web; one improvement | One improvement | One improvement |
| 3 | Real data: import first-year courses (Quang + Tung Bach help); remove demo data; rehearse demo | Write the help text / FAQ with IBP Mates | Recruit and train 3 moderators; seed the forum with 5 real questions from IBP Mates |

## Before you present

- [ ] Everyone can explain their part in 1 minute: what it does, one interesting piece of code, one thing you would improve.
- [ ] Demo data loaded, demo script from README rehearsed on the **live** URL and on a phone.
- [ ] Mention the disclaimer, moderation, and the lesson from Người Đi Trước. Judges will ask "what about toxic reviews?" and "what stops one person making many accounts?" (answer: verified email + pre-moderated reviews and forum posts + bans).
