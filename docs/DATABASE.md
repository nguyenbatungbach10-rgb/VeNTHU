# VENTHU database (Cloud Firestore)

Firestore stores **documents** (like JSON objects) inside **collections** (like folders).
VENTHU uses 11 collections (plus one sub-collection). The ones marked 🔒 are private.

```
professors/{professorId}          public catalog
courses/{courseId}                public catalog (+ the averages of each course)
reviews/{reviewId}                the reviews (anonymous: no author field!)
reviewOwners/{uid}_{courseId}  🔒 who wrote which review (enforces 1 review per course)
reports/{reviewId}_{uid}       🔒 reports from students
forumThreads/{threadId}           forum questions (public)
  └─ replies/{replyId}            answers to one question (public)
forumReports/{threadId}_{target}_{uid} 🔒 reports on forum posts
meta/catalog                      public summary of all professors + courses (saves reads)
meta/presentation                 { examplesCounted } — shows the "reviews include examples" line
postLimits/{uid}               🔒 when this account last posted in the forum (spam limit)
admins/{uid}                   🔒 moderators (added by hand in the Firebase console)
banned/{uid}                   🔒 accounts that may no longer post
```

How they connect:

```
 professors ──< courses.professorIds        (a course lists the professors who teach it)
 professors ──< reviews.professorId
 courses    ──< reviews.courseId
 reviews    ──  reviewOwners.reviewId       (private link to the author's uid)
 reviews    ──< reports.reviewId
 courses    ──< forumThreads.courseIds      (a question can link up to 3 courses)
 forumThreads ──< forumThreads/{id}/replies
 forumThreads ──< forumReports.threadId
```

---

## Collections and fields

### `professors/{professorId}`
Document ID: a readable slug, e.g. `elena-hsu` (lowercase letters, numbers, dashes).

| Field | Type | Example | Notes |
|---|---|---|---|
| `name` | string | `"Elena Hsu"` | |
| `nameZh` | string | `""` | optional Chinese name |
| `title` | string | `"Associate Professor"` | |
| `departmentId` | string | `"math"` | one of the IDs in `src/data/constants.js → DEPARTMENTS` |
| `isDemo` | boolean | `true` | only on demo data |

Professors have **no** averages: VENTHU rates courses, not people. Older documents can still contain a `stats`
field. The site no longer reads or updates it.

### `courses/{courseId}`
Document ID: slug, e.g. `cs1350`.

| Field | Type | Example |
|---|---|---|
| `code` | string | `"CS 1350"` |
| `name` / `nameZh` | string | `"Introduction to Programming"` / `"計算機程式設計一"` |
| `departmentId` | string | `"cs"` |
| `credits` | number | `3` |
| `language` | string | `"en"`, `"zh"` or `"mixed"` |
| `level` | number | `1000` (first year), `2000`… |
| `description` | string | |
| `prerequisites` | array of strings | `["CS 1350 Introduction to Programming"]` |
| `professorIds` | array of strings | `["marcus-lee"]` |
| `skills` | array of strings | `["programming", "math"]`, IDs from `SKILLS` |
| `stats` | map | averages over all approved reviews of the course |
| `isDemo` | boolean | |

Older documents can still contain `statsByProfessor`. The site no longer reads or updates it.

### The `stats` map (on courses only)

```json
{
  "count": 5,
  "overall": 4.0,
  "difficulty": 3.8,
  "clarity": 4.2,
  "hours": 7.2,
  "wouldTakeAgainPct": 80,
  "topTags": [{ "id": "clear_lectures", "count": 2 }, { "id": "heavy_homework", "count": 2 }]
}
```

Only **approved** reviews count. Example reviews (`isExample`) only count when they were added "with ratings" for a presentation (`countInStats`). `stats.exampleCount` says how many of the counted reviews are examples. While they count, `meta/presentation` has `examplesCounted: true` and one line at the top of every page says that the reviews include examples. The averages are recalculated by `src/services/adminService.js` every time a moderator approves or removes a review. That is why we don't need Cloud Functions (which require the paid Blaze plan).

The site only **shows** averages once `count` is at least 3 (`MIN_REVIEWS_TO_SHOW_SCORE` in `src/config.js`). They are
still calculated and saved before that, so someone reading the raw database can see them.

### `reviews/{reviewId}`
Document ID: random (Firestore creates it).

| Field | Type | Rules (checked in `firestore.rules`) |
|---|---|---|
| `courseId` | string | the course must exist |
| `professorId` | string | must be in that course's `professorIds` |
| `semester` | string | `"114-1"` = Fall 2025, `"114-2"` = Spring 2026 (ROC academic year) |
| `overall`, `difficulty`, `clarity` | integer | 1–5. Older reviews can also contain `fairness`. It is no longer shown, and new reviews that include it are refused |
| `hoursPerWeek` | integer | 0–40 |
| `wouldTakeAgain` | boolean | |
| `grade` | string | `""` (prefer not to say), `"A+"`…`"E"`, `"W"` (withdrew), `"P"` (pass) |
| `tags` | array | max 5, IDs from `TAGS`. Tags describe the course, never a person |
| `comment` | string | 50–2000 characters |
| `status` | string | `"pending"` → `"approved"` / `"rejected"`, and `"approved"` → `"removed"` |
| `createdAt` | timestamp | set by the server |
| `moderatedAt`, `moderatorNote` | timestamp, string | set by moderators |
| `removalRequested` | boolean | the author asked to take an approved review down (My account page) |
| `isDemo` | boolean | demo data only |
| `isExample` | boolean | an example written by the VENTHU team for a **real** course (`src/data/exampleReviews.js`). Only `courseId`, `comment`, `tags: []`, `status: "approved"`, `isDemo`, `createdAt` and an empty `professorId`. Shown with an "Example" label, never on a professor's page. Only admins can write it |
| `countInStats` | boolean | example reviews added "with ratings" (for a presentation): they also have `overall`, `difficulty`, `clarity`, `hoursPerWeek`, `wouldTakeAgain`, `grade: ""` and are counted in the averages. "Text only" or "Remove demo data" restores the real averages |

There is **no author field**. That is how reviews stay anonymous even to someone reading the raw database.

Example:

```json
{
  "courseId": "cs1350",
  "professorId": "marcus-lee",
  "semester": "114-1",
  "overall": 5, "difficulty": 2, "clarity": 5,
  "hoursPerWeek": 6,
  "wouldTakeAgain": true,
  "grade": "A+",
  "tags": ["beginner_friendly", "clear_lectures"],
  "comment": "Best course for complete beginners. He live-codes in class…",
  "status": "approved",
  "createdAt": "2026-01-15T00:00:00Z"
}
```

### 🔒 `reviewOwners/{uid}_{courseId}`

| Field | Type |
|---|---|
| `uid` | string (the author's Firebase Auth UID) |
| `courseId` | string |
| `reviewId` | string |
| `createdAt` | timestamp |

**How "one review per student per course" works:** the review and this document are saved together in one batch. The document ID is `uid_courseId`, and the rules allow **creating** it but never **updating** it. A second review of the same course would need to overwrite this document, so the server refuses it. The rules also check that the review points to this owner document and the owner document points to the review.

Only the author (their own documents) and admins can read it. Admins use it only to ban someone who abuses the site.

**My account page:** the author lists their own records (`where('uid', '==', uid)`) and opens each review, in any status
(rule `ownsReview`). They can delete a **pending, rejected or removed** review together with this record, which lets them
write a new review of that course. An **approved** review counts in the averages, so the author can only set
`removalRequested: true`; a moderator then removes it (Admin → Reviews → Removal requests) and the averages update.

### 🔒 `reports/{reviewId}_{uid}`

| Field | Type |
|---|---|
| `reviewId` | string |
| `reason` | `"personal_attack"`, `"off_topic"`, `"false_info"`, `"private_info"`, `"spam"`, `"other"` |
| `details` | string, max 500 |
| `reporterId` | string (uid) |
| `status` | `"open"` → `"resolved"` |
| `action` | `"kept"` or `"removed"` (set when resolved) |
| `createdAt`, `resolvedAt` | timestamp |

The ID includes the reporter's uid, so each student can report a review only once.

### `forumThreads/{threadId}`
Document ID: random. Anyone can read questions whose `status` is `"visible"`. Authors can also read their own questions
in any status, and moderators can read everything. The same goes for answers.

| Field | Type | Rules (checked in `firestore.rules`) |
|---|---|---|
| `title` | string | 10–150 characters |
| `body` | string | 20–3000 characters |
| `departmentId` | string | `""` or a department ID |
| `courseIds` | array of strings | up to 3 course IDs |
| `authorId` | string | the asker's Firebase UID (not their email) |
| `authorName` | string | nickname chosen by the asker, 2–30 characters |
| `status` | string | `"pending"` (every new question) → `"visible"` (approved) or `"hidden"` (rejected, or hidden later by a moderator), or `"deleted"` (by the author) |
| `createdAt` | timestamp | set by the server |
| `lastReplyAt` | timestamp | set when the question is sent, then updated each time an answer is approved (the forum is sorted by it) |
| `replyCount` | number | how many answers are visible. A pending answer is not counted |
| `lastReplyId` | string | ID of the last approved answer |
| `acceptedReplyId` | string | the answer the asker marked as best, or `""`. Cleared if that answer is hidden or deleted |
| `lastRemovedReplyId` | string | the last visible answer deleted by its author (missing if there is none). The rules use it to check the counter |
| `moderatedAt` | timestamp | set by moderators |
| `isDemo` | boolean | demo data only |
| `authorYear` | string | optional: `"1"`–`"4"`, `"5+"`, `"grad"` or `"exchange"`. Only if the author turned on "Show my year and department" in their profile. Copied when the post is written, so it never changes later |
| `authorDept` | string | optional: a department ID, same rule as `authorYear` |

### `forumThreads/{threadId}/replies/{replyId}`

| Field | Type | Rules |
|---|---|---|
| `body` | string | 2–2000 characters |
| `authorId`, `authorName` | string | same as above |
| `status` | string | same as above. Every new answer is `"pending"`, and its question must be `"visible"` |
| `createdAt` | timestamp | |
| `moderatedAt` | timestamp | set by moderators |
| `neverShown` | boolean | set by moderators. `true` on a rejected answer that has never been visible |
| `authorYear`, `authorDept` | string | optional, same as on questions |

**How the answer counter stays correct:** `replyCount` changes in the same transaction as the answer.
Moderators add 1 when an answer becomes visible and subtract 1 when they hide it (`setReplyStatus()` in `forumService.js`).
Students can only subtract 1, by deleting their own visible answer (`deleteOwnReply()`). The rules check both changes
together, using `lastRemovedReplyId`. The latest status is read first, so each change counts once, even if two moderators
click together, and a post its author has deleted never comes back. If the answer was marked as best, that mark is
cleared too. Only an answer's first appearance updates `lastReplyAt` and `lastReplyId`; `neverShown` remembers a rejected
answer for this. **Admin → Data → Recount forum answers** repairs old counters and best-answer marks.

**Who can change what:** the asker can mark/unmark an approved answer as the best one and delete their question; any author can delete
their own post, also while it is pending (status → `"deleted"`); moderators can approve, reject, hide or unhide anything. Nobody can edit someone else's text.

**Privacy note (known limitation):** forum posts are public and store `authorId`, the Firebase UID. A UID is a random
string, not an email, and reviews never store it, so nobody can link a forum post to a person or to their reviews. But
someone reading the raw database can tell that two posts with different nicknames come from the same account. Hiding
that would need a private `forumOwners` collection like `reviewOwners`, and changes to the rules and the thread page.
We chose not to do it for now: most people keep one nickname anyway, so it would add little.

### 🔒 `forumReports/{threadId}_{target}_{uid}`
`target` is `"thread"` for the question itself, or the reply ID. Same fields as review reports, with `threadId` and
`target` instead of `reviewId`. One report per post per account.

### `meta/catalog`
One document that holds a short copy of **every professor and course** (without long fields like
`description`), plus `updatedAt`:

```json
{
  "professors": [{ "id": "elena-hsu", "name": "Elena Hsu", "title": "…", "departmentId": "math" }],
  "courses":    [{ "id": "cs1350", "code": "CS 1350", "name": "…", "professorIds": ["marcus-lee"], "stats": { … } }],
  "updatedAt": "timestamp"
}
```

Why: the Browse page needs every professor and course. Reading them one by one costs one read **each**. Reading this
summary costs **one read in total**. A moderator's browser rewrites it automatically after approving/removing a review,
loading demo data, importing the catalog or recalculating averages (`publishCatalogSummary()` in `adminService.js`).
If it doesn't exist yet, the site falls back to reading the collections directly. A document can hold 1 MiB, which is
enough for roughly 2,000 professors + courses. Beyond that, split it (e.g. one summary per department).

### 🔒 `profiles/{uid}`
Document ID: the student's Firebase UID. The optional profile from the Account page (`src/services/profileService.js`).
**Every field may be missing**, and the document only exists if the student saved at least one of them. Saving replaces
the whole document, so an emptied field is removed, and an empty profile is deleted. Only the owner can read or change
it, not even moderators. Nothing in it is shown on reviews.

| Field | Type | Rules |
|---|---|---|
| `nickname` | string | 2–30 characters, no `@`. Filled in for the student in the forum forms, on every device |
| `year` | string | the ROC school year they entered NTHU (`"114"`), or `"grad"` or `"exchange"`. Storing the year of entry, not "Year 1", keeps it right every new school year |
| `departmentId` | string | a department ID. Browse starts with this department, and the home page shows its forum questions |
| `showOnForum` | boolean | `true` to copy year of study and department onto new forum posts (`authorYear`, `authorDept`) |
| `updatedAt` | timestamp | set by the server |

Deleting the account also deletes the profile (Account page → Delete my account).

### 🔒 `admins/{uid}` and `banned/{uid}`
`admins` documents can contain anything (e.g. `{ "email": "…" }`). Only their **ID** matters. You add them by hand in the Firebase console, and nobody can add themselves from the website.
`banned` documents: `{ reason, reviewId, createdAt }`, created from Admin → Reports → "Remove and ban author".

---

## Who can do what (summary of `firestore.rules`)

| Collection | Anyone | Verified account | Admin |
|---|---|---|---|
| professors, courses, meta | read | read | read, write |
| reviews | – | read **approved** + **own**; create **one pending** review per course (if not banned); delete own pending/rejected/removed; ask to remove own approved | read all, approve/reject/remove, delete |
| reviewOwners | – | read **own**; create together with a review; delete together with own review | read, delete |
| reports | – | create (once per review) | read, resolve, delete |
| forumThreads, replies | read **visible** | read **own** in any status; create **pending** posts; mark best answer (asker); delete own | read all, approve/reject, hide/unhide, delete |
| forumReports | – | create (once per post) | read, resolve, delete |
| profiles | – | read, write and delete **own** (any signed-in account) | – |
| postLimits | – | read/write **own**, at most one forum post every 30 s (cannot delete it: that would reset the limit) | delete |
| admins | – | check if **self** is admin | (console only) |
| banned | – | – | read, write |

"Verified account" means: signed in with an email address (any provider) and `email_verified == true`, i.e. the person clicked the link in the verification email. Banned accounts can still sign in and read, but cannot post.

The browser also checks most of these things, to give friendly error messages. Anyone can bypass the browser checks with developer tools, so **the rules are the real protection**. When you change a limit, change it in both places (`src/config.js` and `firestore.rules`).

---

## Review life cycle

```
 student submits ──► pending ──(admin approves)──► approved ──(report → admin removes)──► removed
                        │                             ▲
                        └──(admin rejects)──► rejected │ averages recalculated on every
                                                       │ change in or out of "approved"
```

Forum questions and answers:

```
 student posts ──► pending ──(admin approves)──► visible ◄──(admin hides / unhides)──► hidden
                      │                                                                  ▲
                      └──(admin rejects)─────────────────────────────────────────────────┘
 The author can delete a pending or visible post ──► deleted
```

## Indexes

`firestore.indexes.json` contains five composite indexes:

- `reviews: status ↑, createdAt ↓` for "Latest reviews" on the home page
- `forumThreads: status ↑, lastReplyAt ↓` for the forum list
- `forumThreads: courseIds (array-contains), status ↑` for "Questions about this course"
- `forumThreads: departmentId ↑, status ↑, lastReplyAt ↓` for the home page's questions about the student's department
- `replies` (collection group): `authorId ↑, status ↑` for a student's own pending answers

It also has a single-field setting that lets `replies.status` be searched across all questions (the moderators' queue
and its count). That setting replaces Firestore's defaults for the field, so it lists the normal indexes again. Keep them.

All other queries use only `==` filters, which need no extra index. `firebase deploy --only firestore` uploads them.

## Cost on the free Spark plan

The Spark plan includes 50,000 document reads and 20,000 writes per day. Thanks to `meta/catalog`, a typical visit
costs only a handful of reads: 1 for the profile when a student signs in or opens the site, 1 for the catalog, 1 for the professor or course, plus 1 per review or forum post shown.
The forum page loads the 100 most recently active questions (`FORUM_PAGE_SIZE` in `src/config.js`). That is enough
for thousands of page views a day. Check the current quotas in the Firebase console under **Usage and billing**.
