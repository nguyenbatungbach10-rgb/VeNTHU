# VENTHU

**Know the course before you enroll.** VENTHU is a place where NTHU students read and write honest reviews of courses, and ask each other for course recommendations in a forum, so first-year students can choose classes that fit them instead of withdrawing halfway through the semester.

> VENTHU is a student project, not an official National Tsing Hua University website. Reviews are personal, subjective opinions, and the site says so on every page that shows them.

---

## Features

| # | Feature | Where |
|---|---------|-------|
| 1 | Search and browse courses by name, course code, professor or department. Filter by department, difficulty, rating and teaching language. A plain list of professors' names (no scores) leads to the courses they teach. | `/browse` |
| 2 | VENTHU rates **courses, not people**: no scores, rankings or profile pages for professors. Old professor links open the list of their courses | `/professors/:id` → `/browse` |
| 3 | Course page: description, prerequisites, who teaches it, difficulty, clarity, hours per week, reviews (can be filtered by professor) | `/courses/:id` |
| 4 | Write a review: course, professor, semester, 3 ratings, hours/week, optional grade, up to 5 tags, comment with tips | `/write` |
| 5 | Accounts: sign up with **any email address**, which must be verified (link sent by email). Reviews are anonymous, one review per account per course | `/login` |
| 5b | **Optional profile**: a default forum nickname, the year you entered NTHU and your department, all optional and private. Browse starts with your department, the home page shows questions about it, and you can choose to show your year and department next to your nickname on new forum posts (never on reviews). The Account page also lists your own forum posts | `/account` |
| 6 | Moderation: every review and forum post waits for approval, a Report button on every review and forum post, an admin page, posting rules, Privacy Policy and Terms of Service (both must be accepted to sign up), banning repeat offenders | `/admin`, `/rules`, `/privacy`, `/terms` |
| 7 | **Course advice forum**: anyone can read; signed-in users ask for recommendations, link up to 3 courses, answer with a nickname; every question and answer waits for approval; the asker marks the best answer. Questions also appear on each course page | `/forum` |
| + | English / Traditional Chinese toggle, light / dark toggle, mobile-first design, demo data (20 professors, 22 courses, 40 reviews, 20 forum questions) | everywhere |

### Lessons from Người Đi Trước

Người Đi Trước (a similar site for Vietnamese universities) shut down in November 2026, a little over a month after launch. Its admin could not keep up with toxic comments. VENTHU is built to avoid that:

- Only accounts with a **verified email** can post or read review text. Averages and the forum stay public.
- Every review is **pending** until a moderator approves it. Nothing toxic goes live automatically.
- Forum questions and answers are **pending** too. Until a moderator approves one, only its author and the moderators can see it. Published posts still have a Report button, and moderators can hide any post with one click.
- A course's score and averages are only shown once it has at least **3 approved reviews** (`MIN_REVIEWS_TO_SHOW_SCORE` in `src/config.js`), so one person can't decide a score. Until then, the course comes last when sorting by rating or difficulty.
- Reviews and forum posts block emails, phone numbers and student IDs, and warn when they contain insults.
- Users report posts, moderators remove them, and repeat offenders can be banned.
- Ratings and tags are about the course (difficulty, clarity, workload), never a person. Professors have no scores or rankings.

> **Trade-off of "any email":** sign-up is easier, but someone could make several accounts with different emails to post several reviews of the same course, and people outside NTHU can join. Pre-moderation of reviews and forum posts is what keeps this under control. If abuse becomes a problem, you can go back to school emails only: add a domain check to `isVerifiedUser()` in `firestore.rules` and to `signUp()` in `src/services/authService.js`.

---

## Tech stack (all free)

- **React 19 + Vite 8**: the website. Plain JavaScript, no TypeScript.
- **Motion** (`motion/react`): animations. They are switched off for visitors who prefer reduced motion.
- **Protest Strike, Be Vietnam Pro** (Fontsource): self-hosted fonts. **Noto Sans TC** (heavy weight only) is used for Chinese headings and loads only when the site is in Chinese.
- **React Router 7**: page addresses like `/courses/cs1350`.
- **Firebase Authentication**: email + password accounts, email verification.
- **Cloud Firestore**: the database. `firestore.rules` protects it.
- **Firebase Hosting** or **Vercel**: free hosting.
- No Cloud Functions, so the free **Spark** plan is enough and there is no credit card.

---

## Folder structure

```
venthu/
├── README.md                  ← you are here
├── docs/
│   ├── DATABASE.md            ← every collection and field, who can read/write what
│   └── TEAM_PLAN.md           ← how Thinh, Quang and Tung Bach split the work
├── package.json               ← libraries and the npm scripts (dev, build, preview)
├── vite.config.js             ← build tool settings
├── index.html                 ← the single HTML page React draws into
├── .env.example               ← template for your Firebase keys (copy to .env.local)
├── firebase.json              ← Firebase Hosting + Firestore settings
├── .firebaserc                ← which Firebase project to deploy to
├── firestore.rules            ← SERVER-SIDE SECURITY: who can read/write what
├── firestore.indexes.json     ← indexes for "latest reviews" and the forum lists
├── vercel.json                ← only needed if you host on Vercel
├── demo/
│   └── firebase-demo.js       ← fake Firebase for `npm run demo` (never part of the build)
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx               ← starts the app
    ├── App.jsx                ← list of pages and their addresses
    ├── firebase.js            ← connects to Firebase using .env.local
    ├── config.js              ← site settings (email rule, limits, contact email)
    ├── styles.css             ← all styles, mobile first
    ├── context/
    │   └── AuthContext.jsx    ← who is signed in, are they admin/verified
    ├── i18n/
    │   ├── LanguageContext.jsx← EN/中文 toggle: t('key') and pick({en, zh})
    │   └── translations.js    ← every piece of text in English and Traditional Chinese
    ├── data/
    │   ├── constants.js       ← departments, tags, grades, skills, semesters
    │   └── sampleData.js      ← demo professors, courses, reviews, forum questions
    ├── services/              ← all talking to Firebase happens here
    │   ├── authService.js     ← sign up / in / out, verification, reset password
    │   ├── catalogService.js  ← read professors, courses, approved reviews; search
    │   ├── stats.js           ← turn reviews into averages
    │   ├── reviewService.js   ← validate, submit and report reviews
    │   ├── adminService.js    ← approve/reject reviews, reports, bans, demo data, import
    │   ├── profileService.js  ← the optional profile: nickname, year, department
    │   └── forumService.js    ← questions, answers, best answer, forum approval and reports
    ├── components/            ← reusable pieces of UI
    │   ├── wind/              ← the artwork: the artwork components and the kite sky (drawings are in src/assets/art)
    │   ├── Icon.jsx           ← the few SVG icons
    │   ├── Layout.jsx         ← navbar, language toggle, footer
    │   ├── RequireAuth.jsx    ← protects pages (verified students / admins only)
    │   ├── Feedback.jsx       ← Loading, EmptyState, Alert
    │   ├── Disclaimer.jsx     ← "reviews are opinions" notice
    │   ├── LegalText.jsx      ← shows the Privacy Policy and the Terms
    │   ├── SignInPrompt.jsx   ← lock card shown instead of reviews
    │   ├── Stars.jsx          ← stars + coloured score badge
    │   ├── RatingSummary.jsx  ← big number + difficulty/clarity bars
    │   ├── TagList.jsx
    │   ├── ItemCards.jsx      ← ProfessorCard (name only), CourseCard
    │   ├── ReviewCard.jsx
    │   ├── ReportButton.jsx   ← used on reviews and forum posts
    │   ├── ThreadCard.jsx     ← one forum question in a list
    │   ├── AuthorTag.jsx      ← "Year 1 · IBP" next to a forum nickname, if the author chose to show it
    │   ├── ProfilePrompt.jsx  ← one-time invitation on the home page to fill in the profile
    │   └── RatingInput.jsx    ← the 1–5 buttons in the review form
    └── pages/
        ├── HomePage.jsx  BrowsePage.jsx  ProfessorPage.jsx  CoursePage.jsx
        ├── WriteReviewPage.jsx  AdminPage.jsx
        ├── ForumPage.jsx  NewThreadPage.jsx  ThreadPage.jsx
        ├── LoginPage.jsx  VerifyEmailPage.jsx
        ├── RulesPage.jsx  PrivacyPage.jsx  TermsPage.jsx
        └── NotFoundPage.jsx  SetupNeededPage.jsx
```

The database structure is in **[docs/DATABASE.md](docs/DATABASE.md)**. The team split is in **[docs/TEAM_PLAN.md](docs/TEAM_PLAN.md)**.

---

## See the design without Firebase

```bash
npm install
npm run demo
```

This opens the site with the sample data. Sign in with any email and password to see the student pages, or with an
email that starts with `admin` to see the moderator pages. Nothing is saved, and the security rules are **not**
checked, so test permissions on a real Firebase project.

## Step-by-step: run it on your computer

### 1. Install the tools (once per computer)

1. **Node.js 22 or 24 (LTS)** from <https://nodejs.org>. Vite needs Node 20.19 or newer. Check in a terminal:
   ```bash
   node -v     # should print v22.x or v24.x
   ```
2. **Git** (<https://git-scm.com>) and **VS Code** (<https://code.visualstudio.com>).
3. **Firebase CLI** (used to deploy rules and the website):
   ```bash
   npm install -g firebase-tools
   ```

### 2. Create the Firebase project (one person does this once, about 15 minutes)

1. Go to <https://console.firebase.google.com> → **Create a project** → name it `venthu` (Google Analytics: off is fine).
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save.** Leave "Email link" off.
3. **Build → Firestore Database → Create database.** Pick location **asia-east1 (Taiwan)**, then **Start in production mode**. Our own rules replace the defaults in step 4.
4. **⚙ Project settings → General → Your apps → Web (`</>`)**, give it a nickname, and click **Register app**. Firebase shows a `firebaseConfig` object. Keep that page open.
5. Add your teammates: **⚙ Project settings → Users and permissions → Add member → role Editor**.

### 3. Get the code and connect it

```bash
# unzip the project (or git clone your team repository), then:
cd venthu
npm install
```

Create your secrets file by copying the template:

```bash
cp .env.example .env.local        # macOS / Linux
copy .env.example .env.local      # Windows (Command Prompt)
```

Open `.env.local` and paste the values from `firebaseConfig`:

```
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=venthu-xxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=venthu-xxxx
VITE_FIREBASE_STORAGE_BUCKET=venthu-xxxx.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abc123
```

These values are not secret: they end up in the browser anyway. The security comes from `firestore.rules`. `.env.local` is still kept out of Git (see `.gitignore`), so each teammate creates their own copy.

### 4. Upload the security rules (must do before testing)

```bash
firebase login              # opens the browser, sign in with the Google account that owns the project
firebase use --add          # choose your project, type "default" as the alias
firebase deploy --only firestore
```

⚠️ Do **not** run `firebase init`. The config files already exist and `init` may overwrite `firestore.rules`.

### 5. Start the website

```bash
npm run dev
```

Open <http://localhost:5173>. You will see an empty site. That is expected.

### 6. Make yourself admin and load the demo data

1. On the site click **Sign in → Create account** with any email address you can open.
2. Open your inbox, click the verification link (check Spam), then press **"I’ve clicked the link"** on the site.
3. Firebase console → **Authentication → Users** → copy your **User UID**.
4. Firebase console → **Firestore Database → + Start collection** → Collection ID `admins` → Document ID = **your UID** → add a field `email` (string) with your email → **Save**.
5. Reload the site. An **Admin** link appears. Go to **Admin → Data → Load demo data**.

You now have 20 fictional professors, 22 courses, 40 approved reviews and 20 forum questions to demo with.

---

## Deploy (put it on the internet)

### Option A: Firebase Hosting (recommended: same tool as the database)

```bash
npm run build                      # creates the dist/ folder
firebase deploy --only hosting
```

Your site is live at `https://<your-project-id>.web.app`. Run both commands again after every change.

### Option B: Vercel

1. Push the project to GitHub (`.env.local` stays on your computer, which is correct).
2. On <https://vercel.com> → **Add New → Project** → import the repository. Vercel detects Vite automatically (build `npm run build`, output `dist`).
3. Before clicking Deploy, open **Environment Variables** and add the six `VITE_FIREBASE_…` values from your `.env.local`.
4. Click **Deploy**. `vercel.json` makes page refreshes on addresses like `/courses/cs1350` work.
5. You still upload security rules with `firebase deploy --only firestore` (Vercel only hosts the website).
6. Firebase console → **Authentication → Settings → Authorized domains → Add domain** → your Vercel address
   (e.g. `venthu.vercel.app`). Then the verification and password-reset emails end with a **Continue** button
   that brings students back to the site. Without it the emails still work, just without that button.

---

## 2-minute demo script

1. Home → search `cs1350` → open **Introduction to Programming**: averages, tags and reviews.
2. Open **General Physics I** → two professors teach it, without scores. Filter the reviews by professor.
3. Switch to **VI**: the whole interface changes language.
4. **Write a review** for Calculus I. Type a phone number to show it gets blocked, then write a normal review → "waiting for a moderator".
5. **Admin → Reviews** → approve it → the course's averages update.
6. **Report** a review → **Admin → Reports** → remove it.
7. **Forum** → open "Calculus I now or wait a semester?" (best answer pinned on top) → **Ask a question** linked to a course → approve it in **Admin → Forum posts** → answer it from a second account → approve the answer → mark it as the best answer.
8. Sign out → reviews are locked, but averages and the forum stay visible.

---

## Before a real launch (checklist)

- [ ] **Admin → Data → Remove demo data.** Demo professors are fictional. Never publish invented reviews under a real person’s name.
- [ ] Import the real professor/course list (**Admin → Data → Import**, JSON format shown on the page).
- [ ] Make sure someone on the team reads the `CONTACT_EMAIL` inbox (set in `src/config.js`). The Privacy Policy and the Terms show it as the only contact.
- [ ] Check that the Privacy Policy still matches the code, and that Firestore really is in **asia-east1**. If the site goes live on another date, change "Last updated" on both pages, in both languages.
- [ ] Recruit **at least 3 moderators** and agree on how fast you review the queue. Moderation capacity is what killed Người Đi Trước.
- [ ] Talk to the Division of Student Affairs / Office of Global Affairs / student association before launching publicly. Reviews of named people raise reputation and personal-data questions. Ask the university how they view it. (This README is not legal advice.)
- [ ] Decide whether review text should be public or only for signed-in accounts (default: signed-in). See `REVIEWS_REQUIRE_LOGIN` in `src/config.js` and the comment in `firestore.rules`.
- [ ] Decide who checks the pending forum posts and the forum reports every day. A question can't get answers until it is approved.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Page says **"VENTHU needs Firebase settings"** | `.env.local` is missing or misspelled. It must sit next to `package.json`. Stop `npm run dev` (Ctrl+C) and start it again. |
| **"Missing or insufficient permissions"** in the browser console | Rules not deployed (`firebase deploy --only firestore`), email not verified yet, or you are not in `admins`. |
| Verification email never arrives | Look in Spam/Junk, then press "Send the email again". It can take a few minutes. Some school mail servers delay or block automatic emails, so try a personal address (Gmail, Outlook…). |
| "Latest reviews", the forum or the list of pending forum posts fails to load and the console mentions **an index** | Run `firebase deploy --only firestore` and wait 2–5 minutes while Firebase builds the indexes. |
| After a review is approved, the numbers look wrong | **Admin → Data → Recalculate all averages.** |
| A question shows the wrong number of answers, or is still marked as solved after its best answer was hidden or deleted | **Admin → Data → Recount forum answers.** |
| `npm install` fails | Check `node -v` (needs 20.19+). Delete `node_modules` and `package-lock.json`, then run `npm install` again. |
| 404 when refreshing a page on the live site | Firebase: keep the `rewrites` in `firebase.json`. Vercel: keep `vercel.json`. |

---

## Useful commands

```bash
npm run dev            # local development server with hot reload
npm run build          # production build into dist/
npm run preview        # preview the production build locally
firebase deploy --only firestore   # upload rules + indexes
firebase deploy --only hosting     # upload the website (after npm run build)
```
