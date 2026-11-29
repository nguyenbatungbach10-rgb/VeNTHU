// Owner: Thinh
// ------------------------------------------------------------
// VeNTHU site settings. Change things here, not all over the code.
// If you change a rule marked "(also in firestore.rules)", change it there too,
// because the server checks are the ones that really protect the data.
// ------------------------------------------------------------

export const SITE_NAME = 'VeNTHU';

// Accounts: any email address works, but it must be verified (the student clicks the link
// in the verification email) before they can read review text, write reviews or post in the forum.
// (also in firestore.rules -> isVerifiedUser)

// Review text is only visible to signed-in, verified accounts. Ratings, averages and the forum stay public.
// (also in firestore.rules -> match /reviews)
export const REVIEWS_REQUIRE_LOGIN = true;

// Review limits (also in firestore.rules -> validNewReview)
export const MIN_COMMENT_LENGTH = 50;
export const MAX_COMMENT_LENGTH = 2000;
export const MAX_TAGS = 5;
export const MAX_HOURS_PER_WEEK = 40;

// Forum limits (also in firestore.rules -> match /forumThreads)
export const FORUM_TITLE_MIN = 10;
export const FORUM_TITLE_MAX = 150;
export const FORUM_BODY_MIN = 20;
export const FORUM_BODY_MAX = 3000;
export const FORUM_REPLY_MIN = 2;
export const FORUM_REPLY_MAX = 2000;
export const NICKNAME_MIN = 2;
export const NICKNAME_MAX = 30;
export const FORUM_MAX_COURSES = 3; // courses a question can be linked to
// One forum post (question or answer) per account every N seconds, against spam (also in firestore.rules -> postLimits).
export const FORUM_POST_GAP_SECONDS = 30;
export const FORUM_PAGE_SIZE = 100; // threads loaded on the forum page (most recent activity first)

// A professor or course needs at least this many reviews before we highlight it on the home page.
export const MIN_REVIEWS_TO_RANK = 2;

// Shown on the Rules page so students and professors can reach the team. Change before launch.
export const CONTACT_EMAIL = 'venthu.team@example.com';
