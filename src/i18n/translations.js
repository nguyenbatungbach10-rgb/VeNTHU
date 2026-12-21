// All the text on the site, in English (en) and Traditional Chinese as used in Taiwan (zh).
// To add a language: copy the whole `en` block, rename it, translate the values,
// and add the language to LANGUAGES in LanguageContext.jsx.
// {name} inside a text is filled in by the code, e.g. t('card.reviews', { n: 3 }).
// Owner: Thinh (everyone adds the keys for their own pages, in BOTH languages)

const en = {
  // common
  'common.loading': 'Loading…',
  'common.pleaseWait': 'Please wait…',
  'common.loadError': 'Could not load data. Check your internet connection and try again.',
  'common.genericError': 'Something went wrong. Please try again.',
  'common.yes': 'Yes',
  'common.no': 'No',
  'common.cancel': 'Cancel',
  'common.seeAll': 'See all',
  'common.demo': 'Demo',

  // navigation
  'nav.browse': 'Browse',
  'nav.write': 'Write a review',
  'nav.rules': 'Rules',
  'nav.admin': 'Admin',
  'nav.signIn': 'Sign in',
  'nav.signOut': 'Sign out',
  'nav.menu': 'Menu',
  'nav.language': 'Language',
  'nav.toDark': 'Switch to dark mode',
  'nav.toLight': 'Switch to light mode',
  'nav.skip': 'Skip to content',
  'nav.forum': 'Forum',

  // footer
  'footer.tagline': 'Made by NTHU students, for NTHU students.',
  'footer.notOfficial': 'VENTHU is a student project. It is not an official website of National Tsing Hua University.',

  // disclaimer
  'disclaimer.full':
    'Reviews on VENTHU are personal, subjective opinions from individual students about their own experience. They are not official NTHU course evaluations, and your experience may be different. Use them as one input, together with the syllabus, your IBP Mate and your academic advisor.',
  'disclaimer.short': 'Reviews are personal opinions of individual students, not facts or official evaluations.',
  'disclaimer.more': 'Read the rules',

  // email verification
  'verify.banner': 'Please verify your email to read and write reviews and to post in the forum.',
  'verify.bannerLink': 'Verify now',
  'verify.title': 'Check your inbox',
  'verify.text': 'We sent a verification link to {email}. Click the link, then come back and press the button below.',
  'verify.tipSpam': 'Can’t find it? Look in the Spam or Junk folder.',
  'verify.check': 'I’ve clicked the link',
  'verify.resend': 'Send the email again',
  'verify.resent': 'Sent! It can take a few minutes to arrive.',
  'verify.notYet': 'Your email isn’t verified yet. Click the link in the email first.',
  'verify.doneTitle': 'You’re verified!',
  'verify.doneText': 'You can now read all reviews, write your own and post in the forum.',
  'verify.continue': 'Start browsing',

  // sign in / sign up
  'login.title': 'Sign in',
  'login.signupTitle': 'Create your account',
  'login.resetTitle': 'Reset your password',
  'login.subtitle': 'Sign up with any email address. Your name is never shown on reviews.',
  'login.tabSignIn': 'Sign in',
  'login.tabSignUp': 'Create account',
  'login.email': 'Email',
  'login.emailHint': 'We’ll send a link to check that the address is yours.',
  'login.password': 'Password',
  'login.confirmPassword': 'Confirm password',
  'login.agree': 'I have read and agree to follow the',
  'login.agreeTerms': 'I have read and agree to the [Terms of Service](/terms) and [Privacy Policy](/privacy)',
  'login.createAccount': 'Create account',
  'login.signIn': 'Sign in',
  'login.sendReset': 'Send reset link',
  'login.forgot': 'Forgot your password?',
  'login.backToSignIn': '← Back to sign in',
  'login.resetSent': 'If an account exists for this email, a reset link is on its way.',
  'login.privacyNote': 'We only use your email to sign you in and to stop spam. It is never shown to other users.',
  'login.emailPlaceholder': 'you@example.com',

  // sign-in errors
  'authErr.notSignedIn': 'Please sign in first.',
  'authErr.emailInUse': 'An account with this email already exists. Try signing in.',
  'authErr.wrongPassword': 'Wrong email or password.',
  'authErr.invalidEmail': 'This email address doesn’t look right.',
  'authErr.weakPassword': 'Use a password with at least 8 characters.',
  'authErr.passwordMismatch': 'The two passwords don’t match.',
  'authErr.mustAgree': 'Please agree to the rules first.',
  'authErr.mustAgreeTerms': 'Please agree to the Terms of Service and Privacy Policy first.',
  'authErr.tooMany': 'Too many attempts. Please wait a few minutes and try again.',
  'authErr.network': 'Network problem. Check your connection.',
  'authErr.generic': 'Something went wrong. Please try again.',

  // locked reviews
  'lock.title': 'Sign in to read the reviews',
  'lock.text': 'Create a free account (any email) to read what other students wrote. The averages are public.',
  'lock.button': 'Sign in to read reviews',
  'lock.verifyTitle': 'Verify your email to read reviews',
  'lock.verifyText': 'We sent a link to your inbox.',
  'lock.verifyButton': 'Verify email',

  // home page
  'home.eyebrow': 'For NTHU students',
  'home.title': 'Know the course before you enroll.',
  'home.subtitle': '{site} collects honest experiences from students who already took the course, so you can pick courses that fit you and avoid a stressful withdrawal later.',
  'home.searchLabel': 'Search professors or courses',
  'home.searchPlaceholder': 'Professor, course name or code (e.g. CS 1350)',
  'home.searchButton': 'Search',
  'home.browseAll': 'Browse everything',
  'home.writeOne': 'Write a review',
  'home.how1Title': 'Search',
  'home.how1Text': 'Find a professor or course by name, code or department.',
  'home.how2Title': 'Compare',
  'home.how2Text': 'See difficulty, weekly workload and teaching style from students who took it.',
  'home.how3Title': 'Give back',
  'home.how3Text': 'After your semester, leave tips for the next first-years. It takes 5 minutes.',
  'home.popularCourses': 'Most reviewed courses',
  'home.recentReviews': 'Latest reviews',
  'home.noRecent': 'No reviews yet. Be the first!',
  'home.emptyTitle': 'No professors or courses yet',
  'home.emptyText': 'The team is adding the course list. Check back soon.',
  'home.emptyAdmin': 'Go to Admin → Data to load the demo data or import the real course list.',
  'home.mentorTitle': 'Still not sure what to take?',
  'home.mentorText':
    'Reviews are one opinion. Ask the community in the forum, and talk to your IBP Mate or academic advisor before you decide.',
  'home.latestQuestions': 'Latest questions in the forum',
  'home.deptQuestions': 'Latest questions about {dept}',
  'home.kiteHint': 'The higher the rating, the higher the kite flies.',
  'home.kiteLabel': 'Most reviewed courses and their ratings',
  'home.kiteItem': '{code} {name}: rated {s} out of 5',

  // browse page
  'browse.title': 'Browse',
  'browse.subtitle': 'Search by name, course code or department, then filter.',
  'browse.professors': 'Professors',
  'browse.courses': 'Courses',
  'browse.search': 'Search',
  'browse.searchProfessors': 'Name or a course they teach',
  'browse.searchCourses': 'Course name, code or professor',
  'browse.department': 'Department',
  'browse.all': 'All',
  'browse.myDept': 'Showing your department: {dept}. Searching looks in every department.',
  'browse.showAllDepts': 'Show all departments',
  'browse.any': 'Any',
  'browse.difficulty': 'Difficulty',
  'browse.easy': 'Easy (≤ 2.5)',
  'browse.medium': 'Medium (2.6–3.5)',
  'browse.hard': 'Hard (> 3.5)',
  'browse.rating': 'Rating',
  'browse.language': 'Teaching language',
  'browse.sort': 'Sort by',
  'browse.sortRating': 'Highest rated',
  'browse.sortReviews': 'Most reviews',
  'browse.sortEasiest': 'Easiest first',
  'browse.sortName': 'Name (A–Z)',
  'browse.resultCount': '{n} results',
  'browse.resultCount_one': '{n} result',
  'browse.reset': 'Clear filters',
  'browse.noResults': 'Nothing found',
  'browse.noResultsHint': 'Try another spelling, or clear the filters.',

  // list cards
  'card.reviews': '{n} reviews',
  'card.reviews_one': '{n} review',
  'card.includesExamples': 'Includes example reviews',
  'card.difficulty': 'Difficulty {d}/5',
  'card.courses': '{n} courses',
  'card.courses_one': '{n} course',
  'card.credits': '{n} credits',
  'card.credits_one': '{n} credit',
  'card.hours': '~{h} h/week',

  // ratings
  'stats.noReviews': 'No reviews yet.',
  'stats.notEnough': 'Not enough reviews yet ({count}/{min})',
  'stats.basedOn': 'Based on {n} reviews',
  'stats.basedOn_one': 'Based on {n} review',
  'stats.includesExamples': 'Includes {n} example reviews',
  'stats.includesExamples_one': 'Includes {n} example review',
  'stats.difficulty': 'Difficulty',
  'stats.difficultyHint': '5 = very hard',
  'stats.clarity': 'Clarity',
  'stats.wouldTakeAgain': 'Would take again',
  'stats.hoursPerWeek': 'Hours per week',
  'stats.hoursValue': '{h} h',

  // review card
  'review.posted': 'posted',
  'review.takeAgain': 'Would take again',
  'review.grade': 'Grade',
  'review.anonymous': 'Anonymous reviewer',
  'review.exampleBadge': 'Example',
  'review.exampleNote':
    'Written by the VENTHU team to show what a review looks like. Not from a real student, and not counted in the ratings.',
  'review.exampleNoteRated':
    'Written by the VENTHU team to show what a review looks like. Not from a real student. Its ratings are examples too.',

  // grades
  'grade.W': 'Withdrew',
  'grade.P': 'Pass',

  // reporting
  'report.button': 'Report',
  'report.reasonLabel': 'Why are you reporting this?',
  'report.detailsLabel': 'Details (optional)',
  'report.send': 'Send report',
  'report.thanks': 'Thanks. A moderator will check it.',
  'report.already': 'You already reported this review.',
  'report.reason.personal_attack': 'Personal attack or insult',
  'report.reason.off_topic': 'Not about the teaching or course',
  'report.reason.false_info': 'Seems false or misleading',
  'report.reason.private_info': 'Contains private information',
  'report.reason.spam': 'Spam or advertising',
  'report.reason.other': 'Other',

  // tags and reviews on the course page
  'professor.commonTags': 'What students mention most',
  'professor.reviews': 'Reviews ({n})',
  'professor.noReviewsYet': 'No reviews yet',
  'professor.beFirst': 'Be the first to write one',

  // sorting
  'sort.newest': 'Newest',
  'sort.highest': 'Highest rating',
  'sort.lowest': 'Lowest rating',

  // course page
  'course.notFound': 'Course not found',
  'course.write': 'Review this course',
  'course.about': 'About this course',
  'course.skills': 'Useful strengths',
  'course.prerequisites': 'Prerequisites',
  'course.noPrerequisites': 'No prerequisites listed.',
  'course.whoTeaches': 'Who teaches it',
  'course.filterProfessor': 'Filter by professor',
  'course.allProfessors': 'All professors',
  'course.questions': 'Questions about this course',
  'course.askAbout': 'Ask about this course',
  'course.noQuestions': 'No questions yet. Unsure about this course? Ask the community.',

  // write a review
  'write.title': 'Write a review',
  'write.subtitle': 'Help the next first-years choose well. Your name is never shown.',
  'write.rulesReminder':
    'Talk about the teaching, not the person. No insults, no private information. A moderator checks every review before it is published.',
  'write.stepWhat': 'Which class?',
  'write.course': 'Course',
  'write.chooseCourse': 'Choose a course',
  'write.professor': 'Professor',
  'write.chooseProfessor': 'Choose the professor',
  'write.chooseCourseFirst': 'Choose a course first',
  'write.semester': 'Semester you took it',
  'write.chooseSemester': 'Choose a semester',
  'write.already': 'You have already reviewed this course. Each student can write one review per course.',
  'write.stepRatings': 'Your ratings',
  'write.overall': 'Overall experience',
  'write.scaleBad': 'poor',
  'write.scaleGreat': 'excellent',
  'write.scaleEasy': 'very easy',
  'write.scaleHard': 'very hard',
  'write.scaleConfusing': 'confusing',
  'write.scaleClear': 'very clear',
  'write.hours': 'Hours per week outside class',
  'write.hoursHint': 'Homework, reading and studying. A rough number is fine.',
  'write.grade': 'Grade received (optional)',
  'write.gradeNone': 'Prefer not to say',
  'write.gradeHint': 'Helps others read your review in context. Never linked to your name.',
  'write.takeAgain': 'Would you take this course again?',
  'write.stepTags': 'Tags',
  'write.tagsHint': 'Pick up to {n} that describe the class.',
  'write.stepComment': 'Your experience and tips',
  'write.prompt1': 'How were the lectures, homework and exams?',
  'write.prompt2': 'What kind of student will do well in this class?',
  'write.prompt3': 'What do you wish you had known before enrolling?',
  'write.comment': 'Comment',
  'write.commentPlaceholder': 'Write in English or Chinese…',
  'write.charCount': '{n} characters (minimum {min}, maximum {max})',
  'write.agree': 'This is my own honest experience, it is about the teaching, and it follows the rules.',
  'write.fixThese': 'Please fix these first:',
  'write.errCourse': 'Choose a course.',
  'write.errProfessor': 'Choose the professor.',
  'write.errSemester': 'Choose the semester.',
  'write.errRatings': 'Give all three ratings (1–5).',
  'write.errHours': 'Enter hours per week as a whole number from 0 to 40.',
  'write.errTakeAgain': 'Answer whether you would take this course again.',
  'write.errGrade': 'Choose a grade from the list.',
  'write.errTags': 'Choose at most {n} tags.',
  'write.errCommentShort': 'Write at least {min} characters so your review is useful.',
  'write.errCommentLong': 'Keep it under {max} characters.',
  'write.errAgree': 'Tick the box to confirm your review follows the rules.',
  'write.errPrivateInfo':
    'Remove emails, phone numbers, student IDs or social-media handles. Reviews must not contain private information.',
  'write.errDenied':
    'The server refused this review. You may have reviewed this course already, or your email is not verified yet.',
  'write.errGeneric': 'Could not save your review. Please try again.',
  'write.insultWarning':
    'Your comment contains words that may break the rules ({words}). Criticise the teaching, not the person. Reviews with insults will be rejected.',
  'write.editIt': 'Edit my review',
  'write.submitAnyway': 'It’s fair, submit anyway',
  'write.submit': 'Submit review',
  'write.afterSubmit': 'A moderator checks every review before it appears, usually within a few days.',
  'write.thanksTitle': 'Thank you!',
  'write.thanksText': 'Your review was sent and is waiting for a moderator. It will appear once it is approved.',
  'write.backToCourse': 'Back to {code}',

  // rules page
  'rules.title': '{site} rules',
  'rules.disclaimerTitle': 'Reviews are opinions',
  'rules.disclaimerMore':
    'A review describes one student’s experience in one semester. Professors change how they teach, and what was hard for one person can be easy for another. Read several reviews and look for patterns.',
  'rules.postingTitle': 'Posting rules',
  'rules.doTitle': 'Do',
  'rules.do1': 'Write about the teaching: lectures, homework, exams, grading, workload.',
  'rules.do2': 'Give concrete tips that help future students succeed.',
  'rules.do3': 'Be honest and fair, including about your own effort.',
  'rules.do4': 'Only review classes you actually took.',
  'rules.dontTitle': 'Don’t',
  'rules.dont1': 'Insult, mock or attack anyone (professors, TAs or students).',
  'rules.dont2': 'Comment on appearance, private life, age, gender, nationality or religion.',
  'rules.dont3': 'Share private information: emails, phone numbers, student IDs, screenshots of chats.',
  'rules.dont4': 'Accuse anyone of crimes or misconduct. Report those through official NTHU channels.',
  'rules.dont5': 'Post exam questions, answers or copyrighted course materials.',
  'rules.dont6': 'Write fake reviews or post on behalf of someone else.',
  'rules.flowTitle': 'What happens after you post a review',
  'rules.step1': 'Your review is saved as pending. Nobody else can see it yet.',
  'rules.step2': 'A student moderator reads it and approves or rejects it using these rules.',
  'rules.step3': 'Once approved, it appears anonymously and counts in the averages.',
  'rules.step4':
    'Anyone can report a review. Moderators remove reviews that break the rules, and repeat offenders lose posting rights.',
  'rules.privacyTitle': 'Your anonymity',
  'rules.privacy1': 'Reviews never show your name or email.',
  'rules.privacy2':
    'The link between you and your review is stored separately. Only moderators can see it, and only to enforce the rules (for example one review per course, or banning abuse).',
  'rules.privacy3':
    'Anonymous does not mean without responsibility. Write as if the professor will read it, because they might.',
  'rules.contactTitle': 'Contact',
  'rules.contactText': 'Professors or students who believe a review breaks these rules can also email the team:',
  'rules.forumTitle': 'Forum rules',
  'rules.forum1': 'Ask and answer about courses, teaching styles, workload and planning your semester.',
  'rules.forum2': 'Answers are personal advice. Say what your own experience was, and don’t present guesses as facts.',
  'rules.forum3': 'The posting rules above apply here too: no insults, no private information, no selling or sharing exam answers. A moderator checks every forum post before it appears.',
  'rules.privacy4': 'Forum posts show the nickname you choose, never your email.',
  'rules.legal': 'Full details: [Privacy Policy](/privacy) and [Terms of Service](/terms).',

  // first-visit notice: the posting rules in short (it reuses the rules.do/dont lines above)
  'notice.title': 'Before you post on {site}',
  'notice.intro':
    'Reviews only help when they are honest, fair and safe for everyone, professors included. When you write a review or post in the forum:',
  'notice.warnTitle': 'If you break the rules',
  'notice.warn1':
    'A moderator checks every review and forum post first. Posts that break the rules are rejected, and published ones can be removed at any time.',
  'notice.warn2': 'Accounts that break the rules can be suspended or deleted. Repeat offenders lose the right to post.',
  'notice.warn3':
    'Posts are anonymous, but you are still legally responsible for them. Defamation, privacy violations or copyright infringement can lead to liability under Taiwanese law and to discipline by NTHU.',
  'notice.agree': 'I understand and will follow the rules',
  'notice.readAll': 'Read all the rules',

  // page not found
  'notFound.title': 'Page not found',
  'notFound.text': 'The link may be old or mistyped.',
  'notFound.home': 'Go home',

  // admin / moderation
  'admin.title': 'Moderation',
  'admin.subtitle': 'Approve reviews and forum posts, handle reports and manage data. Be fair and consistent: follow the posting rules.',
  'admin.noAccess': 'Admins only',
  'admin.noAccessHint': 'Ask a team member to add your account to the admins list.',
  'admin.tab.pending': 'Reviews',
  'admin.tab.posts': 'Forum posts',
  'admin.tab.reports': 'Review reports',
  'admin.tab.data': 'Data',
  'admin.show': 'Show',
  'admin.status.pending': 'Waiting for approval',
  'admin.status.approved': 'Approved',
  'admin.status.rejected': 'Rejected',
  'admin.status.removed': 'Removed',
  'admin.refresh': 'Refresh',
  'admin.pendingHelp':
    'Approve if it describes the teaching and follows the rules, even if it is negative. Reject personal attacks, private information or off-topic posts.',
  'admin.pendingPosts': 'Pending forum posts',
  'admin.pendingPostsHelp': 'Approve posts that follow the rules, even if you disagree with the advice. Reject insults, accusations, private information and spam. Until you approve a post, only its author and moderators can see it.',
  'admin.queueEmpty': 'Nothing here.',
  'admin.approve': 'Approve',
  'admin.reject': 'Reject',
  'admin.remove': 'Remove',
  'admin.reason': 'Reason',
  'admin.note': 'Moderator note',
  'admin.reportCount': '{n} reports',
  'admin.reportCount_one': '{n} report',
  'admin.reviewGone': 'This review no longer exists.',
  'admin.keep': 'Keep review',
  'admin.removeAndBan': 'Remove and ban author',
  'admin.noAuthor': 'This review has no linked author (demo data), so nobody was banned.',
  'admin.noReports': 'No open reports.',
  'admin.reportsHelp':
    'Keep the review if it follows the rules, even if someone dislikes it. Remove it if it breaks the rules. Ban only for serious or repeated abuse.',
  'admin.confirmDelete': 'Click again to confirm',
  'admin.demoTitle': 'Demo data',
  'admin.demoText':
    'Loads 20 fictional professors, 22 courses, 40 approved reviews and 20 forum questions. Running it again overwrites the same demo items. Remove the demo data before launching with real courses.',
  'admin.loadDemo': 'Load demo data',
  'admin.removeDemo': 'Remove demo data',
  'admin.demoLoaded':
    'Loaded {professors} professors, {courses} courses, {reviews} reviews and {threads} forum questions.',
  'admin.demoRemoved': 'Removed {n} demo items.',
  'admin.examplesText':
    'Adds 48 example reviews to 16 real courses (Calculus, Data Structures, Principles of Economics...). They are labelled "Example" and never mention a professor. Text only: not counted in the averages. With ratings (for a presentation): counted in the averages, which then say "Includes example reviews". Afterwards, click "Text only" or "Remove demo data" to restore the real averages. Courses that are not in the catalog are skipped.',
  'admin.loadExamples': 'Add example reviews (text only)',
  'admin.loadExamplesRated': 'Add example reviews with ratings (presentation)',
  'admin.examplesLoaded': 'Added {n} example reviews to {courses} courses ({skipped} courses were not in the catalog).',
  'admin.examplesLoadedRated':
    'Added {n} example reviews with ratings to {courses} courses ({skipped} courses were not in the catalog). They now count in the averages.',
  'admin.statsTitle': 'Averages',
  'admin.statsText':
    'Averages update automatically when you approve or remove a review. Use this if the numbers ever look wrong.',
  'admin.recompute': 'Recalculate all averages',
  'admin.statsDone': 'All averages recalculated.',
  'admin.recountText': 'Answer counts and “solved” labels in the forum update automatically. Use this if they look wrong.',
  'admin.recount': 'Recount forum answers',
  'admin.recountDone': 'Recount finished. Questions corrected: {n}.',
  'admin.addAdminTitle': 'Adding another admin',
  'admin.addAdminText':
    'In the Firebase console, open Authentication and copy the person’s User UID. Then in Firestore, add a document to the “admins” collection with that UID as the document ID.',
  'admin.importTitle': 'Import professors and courses (JSON)',
  'admin.importText':
    'Paste JSON in the format shown. Items with an existing id are updated, and their averages are kept.',
  'admin.import': 'Import',
  'admin.imported': 'Imported {professors} professors and {courses} courses.',
  'admin.tab.forum': 'Forum reports',
  'admin.forumQuestion': 'question',
  'admin.forumReply': 'answer',
  'admin.openThread': 'Open the thread →',
  'admin.postGone': 'This post no longer exists.',
  'admin.keepPost': 'Keep post',
  'admin.hideAndBan': 'Hide and ban author',
  'admin.forumReportsHelp':
    'Keep posts that follow the rules, even if someone disagrees with the advice. Hide insults, private information and spam. You can also hide any post directly on its thread page.',

  // forum
  'forum.title': 'Course advice forum',
  'forum.subtitle':
    'Ask other students for recommendations: which courses to take together, which section fits you, how to plan your semester.',
  'forum.ask': 'Ask a question',
  'forum.note':
    'Answers are personal advice from other students, not official guidance. Check the syllabus and your department’s requirements too.',
  'forum.searchPlaceholder': 'Keyword, course code or name',
  'forum.sortActivity': 'Recent activity',
  'forum.sortNewest': 'Newest questions',
  'forum.sortReplies': 'Most answers',
  'forum.unansweredOnly': 'Unanswered only',
  'forum.emptyTitle': 'No questions yet',
  'forum.emptyText': 'Be the first to ask for course advice.',
  'forum.answered': 'Answered',
  'forum.noRepliesYet': 'No answers yet',
  'forum.repliesShort': 'answers',
  'forum.repliesShort_one': 'answer',
  'forum.askTitle': 'Ask for course advice',
  'forum.askSubtitle': 'The more you tell about your situation, the better the answers.',
  'forum.titleLabel': 'Your question in one line',
  'forum.titlePlaceholder': 'e.g. Calculus I now or next semester?',
  'forum.bodyLabel': 'Details',
  'forum.prompt1': 'Your major and year, and the courses you’re considering',
  'forum.prompt2': 'What matters to you: workload, teaching language, grading, schedule',
  'forum.prompt3': 'Anything you already read in the reviews',
  'forum.count': '{n}/{max} characters',
  'forum.deptLabel': 'Department (optional)',
  'forum.noDept': 'General / not sure',
  'forum.coursesLabel': 'Related courses (up to {n})',
  'forum.addCourse': 'Add a course…',
  'forum.removeCourse': 'Remove {code}',
  'forum.nickname': 'Nickname shown on your post',
  'forum.nicknameHint': 'Shown instead of your email. Don’t use your real name or student ID.',
  'forum.agree': 'My post follows the',
  'forum.post': 'Post question',
  'forum.sent': 'Your post was sent and will appear after a moderator approves it.',
  'forum.seeYourQuestion': 'See your question',
  'forum.myPending': 'Your posts waiting for review',
  'forum.myPendingHint': 'Other students can’t see these yet. Open one to read or delete it.',
  'forum.pendingError': 'Could not load your posts waiting for review.',
  'forum.answerTo': 'Answer to “{title}”',
  'forum.errTitle': 'The title must be {min}–{max} characters.',
  'forum.errBody': 'The details must be {bmin}–{bmax} characters.',
  'forum.errCourses': 'Link at most {n} courses.',
  'forum.errNickname': 'The nickname must be {nmin}–{nmax} characters and must not be an email address.',
  'forum.errAgree': 'Tick the box to confirm your post follows the rules.',
  'forum.errReply': 'Your answer must be {min}–{max} characters.',
  'forum.errTooFast': 'You just posted. Please wait {s} seconds before posting again.',
  'forum.errDenied':
    'The server refused this post. Check that your email is verified. Accounts that broke the rules may be blocked.',
  'forum.notFound': 'This question doesn’t exist or was removed',
  'forum.askedBy': 'Asked by {name} · {when}',
  'forum.relatedCourses': 'Related courses',
  'forum.answersCount': '{n} answers',
  'forum.answersCount_one': '{n} answer',
  'forum.answersTitle': 'Answers',
  'forum.noAnswers': 'No answers yet. If you’ve taken these courses, share your experience!',
  'forum.asker': 'Asker',
  'forum.bestAnswer': 'Best answer',
  'forum.markBest': 'Mark as best answer',
  'forum.unmarkBest': 'Unmark best answer',
  'forum.delete': 'Delete',
  'forum.hide': 'Hide',
  'forum.unhide': 'Unhide',
  'forum.status.hidden': 'Hidden by a moderator',
  'forum.status.deleted': 'Deleted by author',
  'forum.status.pending': 'Waiting for review',
  'forum.yourAnswer': 'Your answer',
  'forum.answerPlaceholder': 'Share what you know: which section you took, workload, tips…',
  'forum.postAnswer': 'Post answer',
  'forum.answerNote': 'A moderator checks every answer before it appears. You can report posts that break the rules.',
  'forum.signInTitle': 'Sign in to answer',
  'forum.signInText': 'Anyone can read the forum. To post, create a free account with any email.',
  'forum.signInButton': 'Sign in or create an account',
  'forum.closed': 'This question is closed for new answers.',
  'forum.notOpenYet': 'Other students can answer once a moderator approves this question.',
  // my account
  'nav.account': 'My account',
  'account.title': 'My account',
  'account.signedInAs': 'Signed in as {email}. Your email is never shown to other students.',
  'account.myReviews': 'My reviews',
  'account.privateNote': 'Only you can see this list. Other students see your reviews without your name, and only after a moderator approves them.',
  'account.noReviews': 'You haven’t written a review yet',
  'account.writeFirst': 'Write your first review',
  'account.missing': 'This review could not be loaded. It may have been deleted by a moderator.',
  'account.reason': 'Reason',
  'account.confirm': 'Click again to confirm',
  'account.status.pending': 'Waiting for a moderator',
  'account.status.approved': 'Published',
  'account.status.removalRequested': 'Removal requested',
  'account.status.rejected': 'Not approved',
  'account.status.removed': 'Removed',
  'account.help.pending': 'Other students can’t see it yet.',
  'account.help.approved': 'Other students can read it.',
  'account.help.removalRequested': 'A moderator will take it down soon.',
  'account.help.rejected': 'It broke a posting rule. You can delete it and write a new one.',
  'account.help.removed': 'A moderator took it down. You can delete it and write a new one.',
  'account.action.delete': 'Delete review',
  'account.action.rewrite': 'Delete and write again',
  'account.action.request': 'Ask to take it down',
  'account.action.clean': 'Remove this record',
  'write.alreadyLink': 'See your reviews',
  'admin.status.removalRequested': 'Removal requests',
  'admin.removalHelp': 'The authors asked to take these reviews down. Click Remove: the averages update automatically.',
  'account.deleteTitle': 'Delete my account',
  'account.deleteText': 'This removes your sign-in account and your email address from VENTHU. It cannot be undone.',
  'account.deleteRemoved': 'Reviews that are not published (waiting, not approved or removed) are deleted.',
  'account.deleteKept': 'Published reviews stay on the site, still anonymous. To remove one first, use “Ask to take it down” above.',
  'account.deleteForum': 'Your forum questions and answers stay under their nickname. Delete them first if you want them gone.',
  // profile (Account page) and the one-time invitation on the home page. Owner: Quang
  'profile.title': 'My profile',
  'profile.optional': 'Everything here is optional. With an empty profile you can still use every part of {site}.',
  'profile.private': 'Only you can see your profile. It is never shown on reviews.',
  'profile.nickname': 'Default forum nickname',
  'profile.nicknameHint': 'Filled in for you when you post in the forum, on any device. Don’t use your real name or student ID.',
  'profile.suggest': 'Suggest one',
  'profile.year': 'Year you entered NTHU',
  'profile.yearHint': 'We count your year of study from it, so you never have to update it.',
  'profile.yearOption': '{y} ({w}) · {now}',
  'profile.yearGrad': 'Graduate student',
  'profile.yearExchange': 'Exchange or visiting student',
  'profile.noAnswer': 'Prefer not to say',
  'profile.department': 'Department or program',
  'profile.departmentHint': 'Browse starts with your department’s courses, and the home page shows questions about it.',
  'profile.showOnForum': 'Show my year and department next to my nickname on forum posts',
  'profile.showOnForumHint': 'Off unless you turn it on. Only posts you write after that show them. Reviews never show them.',
  'profile.showOnForumNeeds': 'Choose a year or a department first.',
  'profile.removeHint': 'To remove something from our server, empty the field (or choose “Prefer not to say”) and save.',
  'profile.save': 'Save profile',
  'profile.saved': 'Saved.',
  'profile.cleared': 'Your profile was empty, so we deleted it.',
  'profile.deleteAll': 'Delete my profile',
  'profile.deleted': 'Your profile was deleted.',
  'profile.yearShort.1': 'Year 1',
  'profile.yearShort.2': 'Year 2',
  'profile.yearShort.3': 'Year 3',
  'profile.yearShort.4': 'Year 4',
  'profile.yearShort.5+': 'Year 5+',
  'profile.yearShort.grad': 'Graduate',
  'profile.yearShort.exchange': 'Exchange',
  'profile.promptTitle': 'Make {site} fit you (optional)',
  'profile.promptText': 'Add your department and year, and Browse and the home page show what matters to you first. Only you can see them, and you can skip this.',
  'profile.promptAdd': 'Add now',
  'profile.promptLater': 'Maybe later',
  'account.myPosts': 'My forum posts',
  'account.myPostsNote': 'Only you can see this list, including posts that are waiting for a moderator or were hidden.',
  'account.noPosts': 'You haven’t posted in the forum yet.',
  'account.question': 'Question',
  'account.answerTo': 'Answer to: {title}',
  'account.answerGone': 'Answer to a question that can no longer be opened',
  'account.postStatus.visible': 'Published',
  'account.postStatus.pending': 'Waiting for a moderator',
  'account.postStatus.hidden': 'Hidden by a moderator',
  'account.deleteProfile': 'Your profile (nickname, year and department) is deleted.',
  'account.deletePassword': 'Your password',
  'account.deleteButton': 'Delete my account',
  'account.deleteConfirm': 'Click again to delete for good',
  'authErr.recentLogin': 'For your safety, sign out, sign in again and retry.',
  'report.reason.author_request': 'The author asked to remove it',
  // course picker (type to search or pick)
  'picker.placeholder': 'Type a course code or name, e.g. CS 1355 or calculus',
  'picker.showAll': 'Show all courses',
  'picker.clear': 'Clear the chosen course',
  'picker.noMatch': 'No course matches “{q}”.',
  // Privacy Policy and Terms of Service: the team's official text. Don't reword it without the team's agreement.
  // If you change it, also change "Last updated" in both languages. LegalText.jsx explains the **bold**, [links] and lists.
  'privacy.title': 'Privacy Policy',
  'privacy.updated': 'Last updated: 2 December 2026',
  'privacy.1.title': '1. Who we are',
  'privacy.1.text': `{site} is an independent, non-commercial project run by a small team of National Tsing Hua University (NTHU) students ("the VENTHU team", "we"). **{site} is not an official NTHU website** and is not operated, endorsed or reviewed by NTHU. We collect and use personal data in accordance with Taiwan's Personal Data Protection Act (個人資料保護法, "PDPA").

Contact: **{email}**`,
  'privacy.2.title': '2. What we collect',
  'privacy.2.text': `**When you create an account**
- Your email address and password. They are handled by **Google Firebase Authentication**. Passwords are stored by Google in protected form, and **the VENTHU team can never see your password**.
- Whether your email address has been verified.
- A random account ID (Firebase UID) that Google assigns to your account.

**When you write a review**
- The course, the section/professor you took it with, the semester, your ratings (overall, difficulty, clarity, hours per week, whether you would take it again), the tags you chose, your comment and, **only if you choose to give it**, the grade you received.
- A private record that links your account to the review. It is stored separately from the review and is never shown publicly.

**When you use the forum**
- The nickname you choose, your questions and answers, and your account ID (to let you manage your own posts and to enforce the rules).

**If you fill in your profile (optional)**
- A default forum nickname, the school year you entered NTHU (or that you are a graduate or exchange student), your department, and whether to show your year and department on your forum posts. Every field is optional. You can change or delete it at any time on the **Account** page.

**When you report content**
- The reason and details you give, and your account ID.

**To prevent spam and abuse**
- The time of your last forum post, and, if an account breaks the rules, a record that the account is suspended.

**Stored only in your own browser**
- Your language and light/dark theme choice, the forum nickname you last used, and the information Firebase needs to keep you signed in. These stay on your device. You can clear them in your browser settings.

**Collected automatically by our hosting providers**
- When you visit the site, **Vercel** (which hosts the website) and **Google** (which runs Firebase) receive technical information such as your IP address, browser type and the time of the request, and may keep it in their server logs under their own policies.

**What we do not do**
- We do **not** use analytics or advertising tools, tracking cookies, or ads.
- We do **not** sell, rent or trade personal data.
- We do **not** ask for your NTHU account password or access any NTHU system on your behalf.`,
  'privacy.3.title': '3. Why we use it',
  'privacy.3.text': `We use personal data only to:
1. create and secure your account and verify your email address;
2. let you write reviews and forum posts, and manage or delete them;
3. if you fill in your profile, fill in your nickname for you and show the courses and forum questions of your department first;
4. allow only one review per course per account;
5. review content before it is published, handle reports, and suspend accounts that break the rules;
6. answer your questions and requests;
7. comply with Taiwanese law.

Our legal basis is your consent when you create an account and our legitimate need to run and protect the service, as permitted by the PDPA.`,
  'privacy.4.title': '4. What other people can see',
  'privacy.4.text': `- **Reviews** are shown without your name, email address or nickname. Ratings and averages are public; review text is shown to signed-in users with a verified email.
- **Forum posts** are shown under the nickname you choose, never your email address.
- **Your profile** is shown only to you on the site. If you turn on “Show my year and department”, your year of study and department appear next to your nickname on the forum posts you write after that. They are never shown on reviews.
- **Moderators** (members of the VENTHU team and student volunteers we appoint) can see which account wrote which review or post. They use this only to enforce the rules (for example, one review per course, or suspending abusive accounts) and must keep it confidential.
- **Anonymous to other students does not mean anonymous to the law.** If we receive a request that Taiwanese law requires us to follow, for example from a prosecutor or a court, we may have to disclose the information we hold about an account.`,
  'privacy.5.title': '5. Where your data is stored',
  'privacy.5.text': `- Reviews, forum posts and other site data are stored in **Google Cloud Firestore in Taiwan (region asia-east1)**.
- Account information (email address and sign-in data) is managed by **Google Firebase Authentication**, which may process data on Google's servers outside Taiwan.
- The website is delivered by **Vercel**, whose servers may be located outside Taiwan.

By using {site}, you understand that these providers may process your data outside Taiwan, under their own security and privacy commitments.`,
  'privacy.6.title': '6. How long we keep it',
  'privacy.6.text': `- **Your account** is kept until you delete it.
- **When you delete your account** (Account page → "Delete my account"):
  - your sign-in account and email address are deleted;
  - your profile is deleted;
  - your reviews that are not published (waiting for review, not approved or removed) are deleted;
  - **published reviews stay on the site, still anonymous**, and can no longer be linked to an email address. If you want a published review removed, use "Ask to take it down" **before** deleting your account;
  - **forum questions and answers stay under their nickname.** Delete them yourself before deleting your account if you want them gone.
- **Reports, moderation decisions and suspension records** are kept only as long as needed to enforce the rules and handle disputes.
- **Hosting logs** are kept by Vercel and Google according to their own policies.`,
  'privacy.7.title': '7. Your rights',
  'privacy.7.text': `Under PDPA Article 3 you may ask us to:
1. tell you whether we hold your personal data and let you review it;
2. give you a copy;
3. correct or complete it;
4. stop collecting, processing or using it;
5. delete it.

You can do much of this yourself on the **Account** page. For anything else, email **{email}** from the address linked to your account. We will reply within the time limits set by the PDPA. We may refuse or limit a request where the law allows, for example when we need the information to handle a legal claim.`,
  'privacy.8.title': '8. Security',
  'privacy.8.text': `We protect data with Firebase security rules that limit who can read and change each type of record, by keeping the data we collect to a minimum, and by storing the link between you and your reviews separately from the reviews. No online service is completely secure. If a data breach affects your personal data, we will notify you as required by the PDPA.`,
  'privacy.9.title': '9. Who this site is for',
  'privacy.9.text': `{site} is intended for university students. If you are under 18, please use it only with the agreement of a parent or guardian.`,
  'privacy.10.title': '10. Changes',
  'privacy.10.text': `We may update this policy. We will change the "Last updated" date and, for important changes, announce them on the site. If you keep using {site} after a change, the updated policy applies.`,
  'privacy.11.title': '11. Contact',
  'privacy.11.text': `Questions, requests or complaints about privacy: **{email}**`,
  'terms.title': 'Terms of Service',
  'terms.updated': 'Last updated: 30 November 2026',
  'terms.1.title': '1. About {site}',
  'terms.1.text': `{site} is a free, non-commercial website where students share experiences of NTHU courses and ask each other for advice. It is run by an independent team of NTHU students ("the VENTHU team", "we"). **{site} is not affiliated with, endorsed by or operated by National Tsing Hua University.** NTHU names, course codes and course information are used only to describe courses. By creating an account or using the site, you agree to these Terms, the [Posting Rules](/rules) and the [Privacy Policy](/privacy).`,
  'terms.2.title': '2. Your account',
  'terms.2.text': `- Give a real email address that you control, and keep your password safe.
- Use one account. Do not create extra accounts to post more than one review of a course, to get around a suspension, or to pretend to be several people.
- Do not share your account or post on behalf of someone else.
- You are responsible for what happens under your account.`,
  'terms.3.title': '3. What you may post',
  'terms.3.text': `- Only review courses **you actually took**, and describe your own experience.
- Write about the course: lectures, homework, exams, grading, workload and tips for future students.
- Follow the [Posting Rules](/rules).

**You must not post:**
1. insults, mockery, harassment, threats or hate speech towards anyone (professors, teaching assistants, staff or students);
2. **accusations of crimes or misconduct.** Report those through official NTHU channels or the authorities instead;
3. comments on anyone's appearance, private life, age, gender, nationality, religion or similar personal characteristics;
4. other students' or staff members' names, or anyone's private information (emails, phone numbers, student IDs, screenshots of chats);
5. exam questions, answers, homework solutions, or copyrighted course materials (slides, textbooks, handouts) that you are not allowed to share;
6. fake reviews, spam, advertising, or anything illegal under the laws of Taiwan.`,
  'terms.4.title': '4. You are responsible for your posts',
  'terms.4.text': `Reviews and forum posts are shown without your name or email address, but **you remain legally responsible for what you post**. Content that harms someone's reputation, invades their privacy or infringes copyright may lead to civil or criminal liability under Taiwanese law, and may also lead to discipline by NTHU. As explained in the Privacy Policy, we may have to disclose account information when Taiwanese law requires it.`,
  'terms.5.title': '5. Moderation',
  'terms.5.text': `- Reviews and forum posts are **checked by a moderator before they appear**.
- We may refuse, edit out private information from, hide or remove any content, at any time, if we believe it breaks these Terms, the Posting Rules or the law, or if it creates a legal risk for the site.
- Anyone can report content. We may temporarily hide reported content while we look into it.
- We may suspend or delete accounts that break the rules. **Accounts that repeatedly break the rules lose posting rights.**
- Moderation is done by students in their free time. We try to act quickly but cannot promise that every post will be reviewed or removed within a particular time.`,
  'terms.6.title': '6. Your content',
  'terms.6.text': `You keep the rights to what you write. By posting, you give the VENTHU team a free, non-exclusive, worldwide permission to store, display and moderate your content on {site} for as long as it stays on the site. You confirm that you wrote it yourself and that posting it does not break anyone's rights.`,
  'terms.7.title': '7. Takedown requests (copyright and other complaints)',
  'terms.7.text': `If you believe content on {site} infringes your copyright, harms your reputation, or contains your private information, including if you are a professor, teaching assistant or staff member mentioned in a review, email **{email}** with:
1. the link to the content;
2. who you are and how you are affected;
3. why the content should be removed (for copyright: which work is yours);
4. a way to contact you.

We will review the request promptly and may hide the content while we do. We remove infringing content and **suspend accounts that repeatedly infringe copyright**.`,
  'terms.8.title': '8. No warranty',
  'terms.8.text': `Reviews are **personal, subjective opinions** of individual students, not facts and not official NTHU course evaluations. Course information may be out of date. Always check the official syllabus and course system, and talk to your academic advisor before choosing courses. The site is provided "as is", without any guarantee that it will be accurate, complete or always available.`,
  'terms.9.title': '9. Limitation of liability',
  'terms.9.text': `To the extent permitted by Taiwanese law, the VENTHU team is not liable for decisions you make based on content on the site, for content posted by other users, or for interruptions or loss of data. Nothing in these Terms limits liability that cannot be limited by law.`,
  'terms.10.title': '10. Ending your use',
  'terms.10.text': `You may stop using {site} and delete your account at any time from the Account page. We may suspend or end access for anyone who breaks these Terms. We may also change or close the service. If we close it, we will try to announce it in advance.`,
  'terms.11.title': '11. Changes to these Terms',
  'terms.11.text': `We may update these Terms. We will change the "Last updated" date and, for important changes, announce them on the site. If you keep using {site} after a change, the updated Terms apply.`,
  'terms.12.title': '12. Governing law',
  'terms.12.text': `These Terms are governed by the laws of the Republic of China (Taiwan). Any dispute will be handled by the Taiwan Hsinchu District Court as the court of first instance, unless the law requires otherwise.`,
  'terms.13.title': '13. Contact',
  'terms.13.text': `**{email}**`,
};

const zh = {
  // common
  'common.loading': '載入中…',
  'common.pleaseWait': '請稍候…',
  'common.loadError': '無法載入資料。請檢查網路連線後再試一次。',
  'common.genericError': '發生錯誤，請再試一次。',
  'common.yes': '是',
  'common.no': '否',
  'common.cancel': '取消',
  'common.seeAll': '查看全部',
  'common.demo': '示範',

  // navigation
  'nav.browse': '查詢課程',
  'nav.write': '撰寫評價',
  'nav.rules': '使用規範',
  'nav.admin': '管理',
  'nav.signIn': '登入',
  'nav.signOut': '登出',
  'nav.menu': '選單',
  'nav.language': '語言',
  'nav.toDark': '切換為深色模式',
  'nav.toLight': '切換為淺色模式',
  'nav.skip': '跳到主要內容',
  'nav.forum': '討論區',

  // footer
  'footer.tagline': '由清大學生製作，為清大學生服務。',
  'footer.notOfficial': 'VENTHU 是學生專案，並非國立清華大學的官方網站。',

  // disclaimer
  'disclaimer.full':
    'VENTHU 上的評價是個別學生依自身經驗提出的主觀意見，並非清大官方的教學評量，你的經驗也可能不同。請把評價當成參考之一，並搭配課程大綱、IBP Mate 和導師的建議一起考量。',
  'disclaimer.short': '評價是個別學生的個人意見，並非事實或官方評量。',
  'disclaimer.more': '閱讀使用規範',

  // email verification
  'verify.banner': '請先驗證電子郵件，才能閱讀和撰寫評價，以及在討論區發文。',
  'verify.bannerLink': '立即驗證',
  'verify.title': '請查看你的信箱',
  'verify.text': '我們已將驗證連結寄到 {email}。請點選連結，再回到這裡按下方的按鈕。',
  'verify.tipSpam': '找不到信嗎？請看看垃圾郵件匣。',
  'verify.check': '我已點選連結',
  'verify.resend': '重新寄送驗證信',
  'verify.resent': '已寄出！可能需要幾分鐘才會收到。',
  'verify.notYet': '你的電子郵件尚未驗證。請先點選信中的連結。',
  'verify.doneTitle': '驗證完成！',
  'verify.doneText': '現在你可以閱讀所有評價、撰寫評價，也能在討論區發文。',
  'verify.continue': '開始查詢',

  // sign in / sign up
  'login.title': '登入',
  'login.signupTitle': '建立帳號',
  'login.resetTitle': '重設密碼',
  'login.subtitle': '任何電子郵件都可以註冊。評價上絕不會顯示你的姓名。',
  'login.tabSignIn': '登入',
  'login.tabSignUp': '建立帳號',
  'login.email': '電子郵件',
  'login.emailHint': '我們會寄送連結，確認這個信箱是你的。',
  'login.password': '密碼',
  'login.confirmPassword': '再次輸入密碼',
  'login.agree': '我已閱讀並同意遵守',
  'login.agreeTerms': '我已閱讀並同意[服務條款](/terms)及[隱私權政策](/privacy)',
  'login.createAccount': '建立帳號',
  'login.signIn': '登入',
  'login.sendReset': '寄送重設連結',
  'login.forgot': '忘記密碼？',
  'login.backToSignIn': '← 返回登入',
  'login.resetSent': '如果這個電子郵件已註冊帳號，你很快就會收到重設密碼的連結。',
  'login.privacyNote': '你的電子郵件只用於登入和防止垃圾訊息，絕不會向其他使用者顯示。',
  'login.emailPlaceholder': 'you@example.com',

  // sign-in errors
  'authErr.notSignedIn': '請先登入。',
  'authErr.emailInUse': '這個電子郵件已經註冊過了，請直接登入。',
  'authErr.wrongPassword': '電子郵件或密碼錯誤。',
  'authErr.invalidEmail': '電子郵件格式不正確。',
  'authErr.weakPassword': '密碼至少需要 8 個字元。',
  'authErr.passwordMismatch': '兩次輸入的密碼不一致。',
  'authErr.mustAgree': '請先同意使用規範。',
  'authErr.mustAgreeTerms': '請先同意服務條款及隱私權政策。',
  'authErr.tooMany': '嘗試次數過多，請等幾分鐘後再試一次。',
  'authErr.network': '網路發生問題，請檢查連線。',
  'authErr.generic': '發生錯誤，請再試一次。',

  // locked reviews
  'lock.title': '登入後即可閱讀評價',
  'lock.text': '建立免費帳號（任何電子郵件皆可），就能閱讀其他同學寫的評價。平均分數則對所有人公開。',
  'lock.button': '登入以閱讀評價',
  'lock.verifyTitle': '驗證電子郵件後即可閱讀評價',
  'lock.verifyText': '我們已將連結寄到你的信箱。',
  'lock.verifyButton': '驗證電子郵件',

  // home page
  'home.eyebrow': '給清大學生',
  'home.title': '選課之前，先了解這門課。',
  'home.subtitle': '{site} 收集修過課的同學的真實經驗，幫你找到適合自己的課程，避免之後為了停修而煩惱。',
  'home.searchLabel': '搜尋教授或課程',
  'home.searchPlaceholder': '教授、課名或課號（例如 CS 1350）',
  'home.searchButton': '搜尋',
  'home.browseAll': '瀏覽全部',
  'home.writeOne': '撰寫評價',
  'home.how1Title': '搜尋',
  'home.how1Text': '用姓名、課名、課號或系所尋找教授和課程。',
  'home.how2Title': '比較',
  'home.how2Text': '從修過課的同學分享中，了解難度、每週花費時間和教學方式。',
  'home.how3Title': '分享',
  'home.how3Text': '學期結束後，為下一屆新生留下建議。只要 5 分鐘。',
  'home.popularCourses': '最多評價的課程',
  'home.recentReviews': '最新評價',
  'home.noRecent': '還沒有評價，來寫第一則吧！',
  'home.emptyTitle': '目前還沒有教授或課程',
  'home.emptyText': '團隊正在新增課程清單，請稍後再回來看看。',
  'home.emptyAdmin': '請到「管理 → 資料」載入示範資料，或匯入真實的課程清單。',
  'home.mentorTitle': '還不確定要修什麼課？',
  'home.mentorText': '評價只是其中一種看法。決定之前，不妨到討論區問問大家，也和 IBP Mate 或導師聊聊。',
  'home.latestQuestions': '討論區最新問題',
  'home.deptQuestions': '{dept}的最新問題',
  'home.kiteHint': '評分越高，風箏飛得越高。',
  'home.kiteLabel': '最多評價的課程與評分',
  'home.kiteItem': '{code} {name}：評分 {s}（滿分 5 分）',

  // browse page
  'browse.title': '查詢課程',
  'browse.subtitle': '先用姓名、課號或系所搜尋，再篩選結果。',
  'browse.professors': '教授',
  'browse.courses': '課程',
  'browse.search': '搜尋',
  'browse.searchProfessors': '教授姓名或授課課程',
  'browse.searchCourses': '課名、課號或教授',
  'browse.department': '系所',
  'browse.all': '全部',
  'browse.myDept': '目前顯示你的系所：{dept}。搜尋時會查詢所有系所。',
  'browse.showAllDepts': '顯示所有系所',
  'browse.any': '不限',
  'browse.difficulty': '難度',
  'browse.easy': '簡單（≤ 2.5）',
  'browse.medium': '中等（2.6–3.5）',
  'browse.hard': '困難（> 3.5）',
  'browse.rating': '評分',
  'browse.language': '授課語言',
  'browse.sort': '排序方式',
  'browse.sortRating': '評分最高',
  'browse.sortReviews': '評價最多',
  'browse.sortEasiest': '由易到難',
  'browse.sortName': '名稱（A–Z）',
  'browse.resultCount': '{n} 筆結果',
  'browse.reset': '清除篩選條件',
  'browse.noResults': '找不到結果',
  'browse.noResultsHint': '請換個寫法，或清除篩選條件。',

  // list cards
  'card.reviews': '{n} 則評價',
  'card.includesExamples': '含範例評價',
  'card.difficulty': '難度 {d}/5',
  'card.courses': '{n} 門課程',
  'card.credits': '{n} 學分',
  'card.hours': '每週約 {h} 小時',

  // ratings
  'stats.noReviews': '還沒有評價。',
  'stats.notEnough': '評價數不足（{count}/{min}）',
  'stats.basedOn': '根據 {n} 則評價',
  'stats.includesExamples': '含 {n} 則範例評價',
  'stats.difficulty': '難度',
  'stats.difficultyHint': '5 = 非常難',
  'stats.clarity': '講解清楚',
  'stats.wouldTakeAgain': '願意再修',
  'stats.hoursPerWeek': '每週時數',
  'stats.hoursValue': '{h} 小時',

  // review card
  'review.posted': '發布於',
  'review.takeAgain': '願意再修',
  'review.grade': '成績',
  'review.anonymous': '匿名評價',
  'review.exampleBadge': '範例',
  'review.exampleNote': '這是 VENTHU 團隊寫的範例，用來示範評價的樣子。不是真實學生的評價，也不計入評分。',
  'review.exampleNoteRated': '這是 VENTHU 團隊寫的範例，用來示範評價的樣子。不是真實學生的評價，評分也只是範例。',

  // grades
  'grade.W': '停修',
  'grade.P': '通過',

  // reporting
  'report.button': '檢舉',
  'report.reasonLabel': '檢舉原因',
  'report.detailsLabel': '詳細說明（選填）',
  'report.send': '送出檢舉',
  'report.thanks': '謝謝你，管理員會進行確認。',
  'report.already': '你已經檢舉過這則評價了。',
  'report.reason.personal_attack': '人身攻擊或侮辱',
  'report.reason.off_topic': '與教學或課程無關',
  'report.reason.false_info': '內容疑似不實或誤導',
  'report.reason.private_info': '含有個人資料',
  'report.reason.spam': '垃圾訊息或廣告',
  'report.reason.other': '其他',
  'report.reason.author_request': '作者要求移除',

  // tags and reviews on the course page
  'professor.commonTags': '同學最常提到',
  'professor.reviews': '評價（{n}）',
  'professor.noReviewsYet': '還沒有評價',
  'professor.beFirst': '來寫第一則評價',

  // sorting
  'sort.newest': '最新',
  'sort.highest': '評分最高',
  'sort.lowest': '評分最低',

  // course page
  'course.notFound': '找不到這門課程',
  'course.write': '評價這門課程',
  'course.about': '課程介紹',
  'course.skills': '有幫助的能力',
  'course.prerequisites': '先修課程',
  'course.noPrerequisites': '沒有列出先修課程。',
  'course.whoTeaches': '授課教授',
  'course.filterProfessor': '依教授篩選',
  'course.allProfessors': '所有教授',
  'course.questions': '這門課程的相關問題',
  'course.askAbout': '詢問這門課程',
  'course.noQuestions': '還沒有人提問。對這門課有疑問嗎？來問問大家吧。',

  // write a review
  'write.title': '撰寫評價',
  'write.subtitle': '幫助下一屆新生選到適合的課。你的姓名絕不會顯示。',
  'write.rulesReminder': '請評論教學，不要針對個人。不得侮辱他人或透露個人資料。每則評價都會先由管理員審核，再公開顯示。',
  'write.stepWhat': '哪一門課？',
  'write.course': '課程',
  'write.chooseCourse': '選擇課程',
  'write.professor': '教授',
  'write.chooseProfessor': '選擇教授',
  'write.chooseCourseFirst': '請先選擇課程',
  'write.semester': '修課學期',
  'write.chooseSemester': '選擇學期',
  'write.already': '你已經評價過這門課程了。每位學生對每門課程只能寫一則評價。',
  'write.alreadyLink': '查看你的評價',
  'write.stepRatings': '你的評分',
  'write.overall': '整體體驗',
  'write.scaleBad': '很差',
  'write.scaleGreat': '非常好',
  'write.scaleEasy': '非常簡單',
  'write.scaleHard': '非常難',
  'write.scaleConfusing': '難以理解',
  'write.scaleClear': '非常清楚',
  'write.hours': '每週課外花費時數',
  'write.hoursHint': '包含作業、閱讀和複習，填大概的數字即可。',
  'write.grade': '獲得的成績（選填）',
  'write.gradeNone': '不願透露',
  'write.gradeHint': '讓其他人更了解你的評價背景，絕不會與你的姓名連結。',
  'write.takeAgain': '你願意再修這門課嗎？',
  'write.stepTags': '標籤',
  'write.tagsHint': '最多選擇 {n} 個符合這門課的標籤。',
  'write.stepComment': '你的經驗與建議',
  'write.prompt1': '上課、作業和考試的情況如何？',
  'write.prompt2': '什麼樣的學生適合這門課？',
  'write.prompt3': '有什麼事是你希望選課前就知道的？',
  'write.comment': '評論',
  'write.commentPlaceholder': '請用中文或英文撰寫…',
  'write.charCount': '{n} 個字元（最少 {min}，最多 {max}）',
  'write.agree': '這是我的真實經驗，內容與教學有關，並遵守使用規範。',
  'write.fixThese': '請先修正以下項目：',
  'write.errCourse': '請選擇課程。',
  'write.errProfessor': '請選擇教授。',
  'write.errSemester': '請選擇學期。',
  'write.errRatings': '請完成三項評分（1–5）。',
  'write.errHours': '每週時數請填 0 到 40 的整數。',
  'write.errTakeAgain': '請回答是否願意再修這門課。',
  'write.errGrade': '請從清單中選擇成績。',
  'write.errTags': '最多只能選擇 {n} 個標籤。',
  'write.errCommentShort': '請至少寫 {min} 個字元，讓評價更有幫助。',
  'write.errCommentLong': '請勿超過 {max} 個字元。',
  'write.errAgree': '請勾選確認你的評價遵守使用規範。',
  'write.errPrivateInfo': '請移除電子郵件、電話號碼、學號或社群帳號。評價不得包含個人資料。',
  'write.errDenied': '伺服器拒絕了這則評價。你可能已經評價過這門課程，或電子郵件尚未驗證。',
  'write.errGeneric': '無法儲存你的評價，請再試一次。',
  'write.insultWarning':
    '你的評論含有可能違反規範的字詞（{words}）。請針對教學提出意見，不要攻擊個人。含有侮辱內容的評價不會通過審核。',
  'write.editIt': '修改評價',
  'write.submitAnyway': '內容合理，仍要送出',
  'write.submit': '送出評價',
  'write.afterSubmit': '每則評價都會先經過管理員審核才會顯示，通常需要幾天。',
  'write.thanksTitle': '謝謝你！',
  'write.thanksText': '你的評價已送出，正在等待管理員審核。通過後就會顯示。',
  'write.backToCourse': '返回 {code}',

  // rules page
  'rules.title': '{site} 使用規範',
  'rules.disclaimerTitle': '評價是個人意見',
  'rules.disclaimerMore':
    '一則評價只代表一位學生在某個學期的經驗。教授的教學方式可能改變，對某個人困難的內容，對另一個人可能很簡單。請多看幾則評價，找出共同點。',
  'rules.postingTitle': '發文規範',
  'rules.doTitle': '請這樣做',
  'rules.do1': '評論教學內容：上課、作業、考試、評分和課業量。',
  'rules.do2': '提供具體建議，幫助之後修課的同學。',
  'rules.do3': '誠實公正，也要如實說明自己付出的努力。',
  'rules.do4': '只評價自己真正修過的課。',
  'rules.dontTitle': '請不要這樣做',
  'rules.dont1': '侮辱、嘲笑或攻擊任何人（包括教授、助教和學生）。',
  'rules.dont2': '評論他人的外貌、私生活、年齡、性別、國籍或宗教。',
  'rules.dont3': '透露個人資料：電子郵件、電話號碼、學號或聊天截圖。',
  'rules.dont4': '指控他人犯罪或行為不當。這類情況請透過清大官方管道通報。',
  'rules.dont5': '張貼考題、答案或受著作權保護的課程教材。',
  'rules.dont6': '撰寫假評價，或代替他人發文。',
  'rules.flowTitle': '送出評價之後',
  'rules.step1': '評價會先儲存為「待審核」，其他同學還看不到。',
  'rules.step2': '學生管理員會閱讀評價，並依照這些規範決定是否通過。',
  'rules.step3': '通過後，評價會以匿名方式顯示，並計入平均分數。',
  'rules.step4': '任何人都可以檢舉評價。管理員會移除違規的評價，多次違規者將失去發文權限。',
  'rules.privacyTitle': '你的匿名保障',
  'rules.privacy1': '評價絕不會顯示你的姓名或電子郵件。',
  'rules.privacy2':
    '你與評價之間的關聯會分開儲存，只有管理員能查看，而且只用於執行規範（例如每門課程限寫一則評價，或將違規者停權）。',
  'rules.privacy3': '匿名不代表不必負責。撰寫時請想像教授會讀到，因為真的有可能。',
  'rules.privacy4': '討論區的貼文會顯示你選擇的暱稱，絕不會顯示電子郵件。',
  'rules.legal': '完整內容請見[隱私權政策](/privacy)及[服務條款](/terms)。',

  // first-visit notice
  'notice.title': '在 {site} 發文之前',
  'notice.intro': '評價必須誠實、公正，並且對每個人（包括教授）都安全，才能真正幫助同學。撰寫評價或在討論區發文時，請遵守以下規範：',
  'notice.warnTitle': '違反規範的後果',
  'notice.warn1': '每則評價和討論區貼文都會先經過版主審核。違規的貼文不會被刊登，已公開的內容也可能隨時被刪除。',
  'notice.warn2': '違規帳號可能被停權或刪除，屢次違規者將失去發文權限。',
  'notice.warn3': '貼文是匿名的，但你仍須負法律責任。損害他人名譽、侵害隱私或侵害著作權，可能依中華民國法律負擔民事或刑事責任，也可能受到清大的懲處。',
  'notice.agree': '我已了解，並會遵守規範',
  'notice.readAll': '閱讀完整規範',
  'rules.contactTitle': '聯絡我們',
  'rules.contactText': '如果教授或同學認為某則評價違反規範，也可以寄信給團隊：',
  'rules.forumTitle': '討論區規範',
  'rules.forum1': '可以詢問和回答有關課程、教學方式、課業量及學期規劃的問題。',
  'rules.forum2': '回答是個人建議。請說明自己的實際經驗，不要把猜測當成事實。',
  'rules.forum3': '上述發文規範也適用於討論區：不得侮辱他人、透露個人資料，也不得販售或分享考試答案。討論區貼文會先經過管理員審核，才會公開顯示。',

  // page not found
  'notFound.title': '找不到頁面',
  'notFound.text': '連結可能已失效或輸入錯誤。',
  'notFound.home': '回首頁',

  // admin / moderation
  'admin.title': '內容審核',
  'admin.subtitle': '審核評價和討論區貼文、處理檢舉並管理資料。請依照發文規範，公平且一致地處理。',
  'admin.noAccess': '僅限管理員',
  'admin.noAccessHint': '請團隊成員將你的帳號加入管理員名單。',
  'admin.tab.pending': '評價',
  'admin.tab.posts': '討論區貼文',
  'admin.tab.reports': '評價檢舉',
  'admin.tab.data': '資料',
  'admin.tab.forum': '討論區檢舉',
  'admin.show': '顯示',
  'admin.status.pending': '待審核',
  'admin.status.approved': '已通過',
  'admin.status.rejected': '未通過',
  'admin.status.removed': '已移除',
  'admin.status.removalRequested': '移除申請',
  'admin.removalHelp': '這些評價的作者要求移除。按下「移除」後，平均分數會自動更新。',
  'admin.refresh': '重新整理',
  'admin.pendingHelp':
    '只要內容與教學有關並遵守規範，即使是負面評價也應通過。若有人身攻擊、個人資料或離題內容，請退回。',
  'admin.pendingPosts': '待審核的討論區貼文',
  'admin.pendingPostsHelp': '只要貼文遵守規範，即使你不同意其中的建議也應通過。若有侮辱內容、指控、個人資料或垃圾訊息，請退回。通過之前，貼文只有作者和管理員看得到。',
  'admin.queueEmpty': '目前沒有項目。',
  'admin.approve': '通過',
  'admin.reject': '退回',
  'admin.remove': '移除',
  'admin.reason': '原因',
  'admin.note': '管理員備註',
  'admin.reportCount': '{n} 則檢舉',
  'admin.reviewGone': '這則評價已不存在。',
  'admin.keep': '保留評價',
  'admin.removeAndBan': '移除並將作者停權',
  'admin.noAuthor': '這則評價沒有連結的作者（示範資料），因此沒有人被停權。',
  'admin.noReports': '目前沒有待處理的檢舉。',
  'admin.reportsHelp':
    '只要評價遵守規範，即使有人不喜歡也應保留。違反規範則移除。只有情節嚴重或多次違規時才停權。',
  'admin.confirmDelete': '再按一次以確認',
  'admin.demoTitle': '示範資料',
  'admin.demoText':
    '載入 20 位虛構教授、22 門課程、40 則已通過的評價和 20 個討論區問題。再次執行會覆寫相同的示範項目。使用真實課程正式上線前，請先移除示範資料。',
  'admin.loadDemo': '載入示範資料',
  'admin.removeDemo': '移除示範資料',
  'admin.demoLoaded': '已載入 {professors} 位教授、{courses} 門課程、{reviews} 則評價和 {threads} 個討論區問題。',
  'admin.demoRemoved': '已移除 {n} 個示範項目。',
  'admin.examplesText':
    '為 16 門真實課程（微積分、資料結構、經濟學原理……）加入 48 則範例評價。它們會標示「範例」，不提及任何教授。僅文字：不計入平均分數。含評分（簡報用）：計入平均分數，並顯示「含範例評價」。簡報結束後，按「僅文字」或「移除示範資料」即可恢復真實的平均分數。目錄中沒有的課程會自動略過。',
  'admin.loadExamples': '加入範例評價（僅文字）',
  'admin.loadExamplesRated': '加入含評分的範例評價（簡報用）',
  'admin.examplesLoaded': '已為 {courses} 門課程加入 {n} 則範例評價（{skipped} 門課程不在目錄中）。',
  'admin.examplesLoadedRated': '已為 {courses} 門課程加入 {n} 則含評分的範例評價（{skipped} 門課程不在目錄中），現在會計入平均分數。',
  'admin.statsTitle': '平均分數',
  'admin.statsText': '通過或移除評價時，平均分數會自動更新。如果發現數字有誤，請使用這個功能。',
  'admin.recompute': '重新計算所有平均分數',
  'admin.statsDone': '已重新計算所有平均分數。',
  'admin.recountText': '討論區的回答數和「已解決」標籤會自動更新。如果發現有誤，請使用這個功能。',
  'admin.recount': '重新計算討論區回答數',
  'admin.recountDone': '重新計算完成，已修正 {n} 個問題。',
  'admin.addAdminTitle': '新增管理員',
  'admin.addAdminText':
    '在 Firebase console 開啟 Authentication，複製對方的 User UID。接著到 Firestore 的「admins」collection 新增一份 document，並以該 UID 作為 document ID。',
  'admin.importTitle': '匯入教授和課程（JSON）',
  'admin.importText': '請依照範例格式貼上 JSON。id 已存在的項目會更新，並保留原本的平均分數。',
  'admin.import': '匯入',
  'admin.imported': '已匯入 {professors} 位教授和 {courses} 門課程。',
  'admin.forumQuestion': '問題',
  'admin.forumReply': '回答',
  'admin.openThread': '開啟討論串 →',
  'admin.postGone': '這則貼文已不存在。',
  'admin.keepPost': '保留貼文',
  'admin.hideAndBan': '隱藏並將作者停權',
  'admin.forumReportsHelp':
    '只要貼文遵守規範，即使有人不同意其中的建議也應保留。請隱藏侮辱內容、個人資料和垃圾訊息。你也可以直接在討論串頁面隱藏任何貼文。',

  // forum
  'forum.title': '選課討論區',
  'forum.subtitle': '向其他同學請教：哪些課適合一起修、哪個班別適合你，以及如何規劃學期。',
  'forum.ask': '發問',
  'forum.note': '回答是其他同學的個人建議，並非官方指引。也請查看課程大綱和系所規定。',
  'forum.searchPlaceholder': '關鍵字、課號或課名',
  'forum.sortActivity': '最近活動',
  'forum.sortNewest': '最新問題',
  'forum.sortReplies': '最多回答',
  'forum.unansweredOnly': '只顯示尚無回答的問題',
  'forum.emptyTitle': '還沒有問題',
  'forum.emptyText': '來提出第一個選課問題吧。',
  'forum.answered': '已解決',
  'forum.noRepliesYet': '尚無回答',
  'forum.repliesShort': '則回答',
  'forum.askTitle': '詢問選課建議',
  'forum.askSubtitle': '把你的情況說得越清楚，得到的回答就越有幫助。',
  'forum.titleLabel': '用一句話描述你的問題',
  'forum.titlePlaceholder': '例如：微積分一要這學期修還是下學期修？',
  'forum.bodyLabel': '詳細說明',
  'forum.prompt1': '你的主修、年級，以及正在考慮的課程',
  'forum.prompt2': '你在意的事：課業量、授課語言、評分方式、上課時間',
  'forum.prompt3': '你已經從評價中了解到的內容',
  'forum.count': '{n}/{max} 個字元',
  'forum.deptLabel': '系所（選填）',
  'forum.noDept': '一般問題／不確定',
  'forum.coursesLabel': '相關課程（最多 {n} 門）',
  'forum.addCourse': '新增課程…',
  'forum.removeCourse': '移除 {code}',
  'forum.nickname': '貼文顯示的暱稱',
  'forum.nicknameHint': '會取代你的電子郵件顯示。請勿使用真實姓名或學號。',
  'forum.agree': '我的貼文遵守',
  'forum.post': '送出問題',
  'forum.sent': '你的貼文已送出，管理員審核通過後就會顯示。',
  'forum.seeYourQuestion': '查看你的問題',
  'forum.myPending': '你待審核的貼文',
  'forum.myPendingHint': '其他同學還看不到這些貼文。點進去即可查看或刪除。',
  'forum.pendingError': '無法載入你待審核的貼文。',
  'forum.answerTo': '回答「{title}」',
  'forum.errTitle': '標題須為 {min}–{max} 個字元。',
  'forum.errBody': '詳細說明須為 {bmin}–{bmax} 個字元。',
  'forum.errCourses': '最多只能連結 {n} 門課程。',
  'forum.errNickname': '暱稱須為 {nmin}–{nmax} 個字元，且不能是電子郵件地址。',
  'forum.errAgree': '請勾選確認你的貼文遵守使用規範。',
  'forum.errReply': '回答須為 {min}–{max} 個字元。',
  'forum.errDenied': '伺服器拒絕了這則貼文。請確認你的電子郵件已驗證。違反規範的帳號可能已被停權。',
  'forum.errTooFast': '你剛剛已經發文。請等 {s} 秒後再發文。',
  'forum.notFound': '這個問題不存在或已被移除',
  'forum.askedBy': '{name} 發問 · {when}',
  'forum.relatedCourses': '相關課程',
  'forum.answersCount': '{n} 則回答',
  'forum.answersTitle': '回答',
  'forum.noAnswers': '還沒有回答。如果你修過這些課，歡迎分享經驗！',
  'forum.asker': '發問者',
  'forum.bestAnswer': '最佳回答',
  'forum.markBest': '選為最佳回答',
  'forum.unmarkBest': '取消最佳回答',
  'forum.delete': '刪除',
  'forum.hide': '隱藏',
  'forum.unhide': '取消隱藏',
  'forum.status.hidden': '已被管理員隱藏',
  'forum.status.deleted': '作者已刪除',
  'forum.status.pending': '等待審核',
  'forum.yourAnswer': '你的回答',
  'forum.answerPlaceholder': '分享你的經驗：修過哪個班別、課業量、建議…',
  'forum.postAnswer': '送出回答',
  'forum.answerNote': '每則回答都會先經過管理員審核才會顯示。你可以檢舉違反規範的貼文。',
  'forum.signInTitle': '登入後即可回答',
  'forum.signInText': '任何人都可以閱讀討論區。若要發文，請用任何電子郵件建立免費帳號。',
  'forum.signInButton': '登入或建立帳號',
  'forum.closed': '這個問題已不再接受新的回答。',
  'forum.notOpenYet': '管理員審核通過這個問題後，其他同學才能回答。',

  // my account
  'nav.account': '我的帳號',
  'account.title': '我的帳號',
  'account.signedInAs': '目前以 {email} 登入。你的電子郵件絕不會向其他同學顯示。',
  'account.myReviews': '我的評價',
  'account.privateNote': '只有你看得到這份清單。評價通過管理員審核後，其他同學才看得到，而且不會顯示你的姓名。',
  'account.noReviews': '你還沒有寫過評價',
  'account.writeFirst': '撰寫第一則評價',
  'account.missing': '無法載入這則評價，可能已被管理員刪除。',
  'account.reason': '原因',
  'account.confirm': '再按一次以確認',
  'account.status.pending': '等待管理員審核',
  'account.status.approved': '已發布',
  'account.status.removalRequested': '已申請移除',
  'account.status.rejected': '未通過',
  'account.status.removed': '已移除',
  'account.help.pending': '其他同學還看不到這則評價。',
  'account.help.approved': '其他同學可以閱讀這則評價。',
  'account.help.removalRequested': '管理員很快就會將它移除。',
  'account.help.rejected': '這則評價違反了發文規範。你可以刪除後重新撰寫。',
  'account.help.removed': '管理員已移除這則評價。你可以刪除後重新撰寫。',
  'account.action.delete': '刪除評價',
  'account.action.rewrite': '刪除並重新撰寫',
  'account.action.request': '申請移除',
  'account.action.clean': '刪除這筆紀錄',
  'account.deleteTitle': '刪除我的帳號',
  'account.deleteText': '這會從 VENTHU 刪除你的登入帳號和電子郵件地址，而且無法復原。',
  'account.deleteRemoved': '尚未發布的評價（待審核、未通過或已移除）會被刪除。',
  'account.deleteKept': '已發布的評價會以匿名方式保留在網站上。若要移除，請先使用上方的「申請移除」。',
  'account.deleteForum': '你在討論區的問題和回答會以原本的暱稱保留。如果不想保留，請先自行刪除。',
  // profile (Account page) and the one-time invitation on the home page. Owner: Quang
  'profile.title': '我的個人資料',
  'profile.optional': '這裡每一項都是選填。個人資料留空，也能使用 {site} 的所有功能。',
  'profile.private': '只有你看得到你的個人資料，評價上永遠不會顯示。',
  'profile.nickname': '論壇預設暱稱',
  'profile.nicknameHint': '在任何裝置上發文時都會自動填入。請勿使用真實姓名或學號。',
  'profile.suggest': '隨機產生',
  'profile.year': '入學學年度',
  'profile.yearHint': '我們用它推算你的年級，所以你不需要每年更新。',
  'profile.yearOption': '{y} 學年度（{w}）· {now}',
  'profile.yearGrad': '研究生',
  'profile.yearExchange': '交換生或訪問學生',
  'profile.noAnswer': '不提供',
  'profile.department': '系所或學程',
  'profile.departmentHint': '「查詢課程」會先顯示你系所的課程，首頁也會顯示相關的論壇問題。',
  'profile.showOnForum': '在論壇貼文的暱稱旁顯示我的年級和系所',
  'profile.showOnForumHint': '除非你開啟，否則不會顯示。只有開啟後發表的貼文會顯示。評價永遠不會顯示。',
  'profile.showOnForumNeeds': '請先選擇年級或系所。',
  'profile.removeHint': '想從伺服器移除某項資料，把欄位清空（或選擇「不提供」）後儲存即可。',
  'profile.save': '儲存個人資料',
  'profile.saved': '已儲存。',
  'profile.cleared': '你的個人資料是空的，所以我們已將它刪除。',
  'profile.deleteAll': '刪除我的個人資料',
  'profile.deleted': '你的個人資料已刪除。',
  'profile.yearShort.1': '大一',
  'profile.yearShort.2': '大二',
  'profile.yearShort.3': '大三',
  'profile.yearShort.4': '大四',
  'profile.yearShort.5+': '大五以上',
  'profile.yearShort.grad': '研究生',
  'profile.yearShort.exchange': '交換生',
  'profile.promptTitle': '讓 {site} 更適合你（選填）',
  'profile.promptText': '填寫系所和入學年度，「查詢課程」和首頁就會先顯示和你相關的內容。只有你看得到，也可以略過。',
  'profile.promptAdd': '現在填寫',
  'profile.promptLater': '以後再說',
  'account.myPosts': '我的論壇貼文',
  'account.myPostsNote': '只有你看得到這份清單，包括等待審核或已被隱藏的貼文。',
  'account.noPosts': '你還沒有在論壇發文。',
  'account.question': '問題',
  'account.answerTo': '回答：{title}',
  'account.answerGone': '回答（該問題已無法開啟）',
  'account.postStatus.visible': '已發布',
  'account.postStatus.pending': '等待版主審核',
  'account.postStatus.hidden': '已被版主隱藏',
  'account.deleteProfile': '你的個人資料（暱稱、年級和系所）會被刪除。',
  'account.deletePassword': '你的密碼',
  'account.deleteButton': '刪除我的帳號',
  'account.deleteConfirm': '再按一次以永久刪除',
  'authErr.recentLogin': '為了安全，請先登出並重新登入，然後再試一次。',
  // course picker (type to search or pick)
  'picker.placeholder': '輸入科號或課名，例如 CS 1355 或 微積分',
  'picker.showAll': '顯示所有課程',
  'picker.clear': '清除已選的課程',
  'picker.noMatch': '找不到符合「{q}」的課程。',
  // Privacy Policy and Terms of Service: the team's official text. Don't reword it without the team's agreement.
  // If you change it, also change "Last updated" in both languages. LegalText.jsx explains the **bold**, [links] and lists.
  'privacy.title': '隱私權政策',
  'privacy.updated': '最後更新：2026 年 12 月 2 日',
  'privacy.1.title': '1. 我們是誰',
  'privacy.1.text': `{site} 是由一群國立清華大學（以下稱「清大」）學生獨立經營的非營利專案（以下稱「VENTHU 團隊」或「我們」）。**{site} 並非清大官方網站**，亦未經清大經營、背書或審查。我們依照中華民國《個人資料保護法》（以下稱「個資法」）蒐集、處理及利用個人資料。

聯絡方式：**{email}**`,
  'privacy.2.title': '2. 我們蒐集哪些資料',
  'privacy.2.text': `**建立帳號時**
- 你的電子郵件地址與密碼。這些資料由 **Google Firebase Authentication** 處理。密碼由 Google 以受保護的形式儲存，**VENTHU 團隊無法看到你的密碼**。
- 你的電子郵件是否已完成驗證。
- Google 為你的帳號產生的隨機帳號 ID（Firebase UID）。

**撰寫評價時**
- 課程、你修課的班別／授課教師、學期、你的評分（整體、難度、清晰度、每週花費時數、是否願意再修）、你選擇的標籤、你的評論，以及**僅在你自願填寫時**的修課成績。
- 一筆將你的帳號與該評價連結的私密紀錄。這筆紀錄與評價分開儲存，絕不公開顯示。

**使用討論區時**
- 你選擇的暱稱、你的提問與回答，以及你的帳號 ID（讓你管理自己的貼文，並用於執行規範）。

**填寫個人資料時（選填）**
- 論壇預設暱稱、你進入清大的學年度（或你是研究生、交換生）、你的系所，以及是否在論壇貼文上顯示年級和系所。每一項都是選填，你可以隨時在「我的帳號」頁面修改或刪除。

**檢舉內容時**
- 你提供的檢舉原因與說明，以及你的帳號 ID。

**為防止垃圾訊息與濫用**
- 你上一次在討論區發文的時間；若帳號違反規範，則有該帳號已被停權的紀錄。

**僅儲存在你自己的瀏覽器中**
- 你選擇的語言、淺色／深色主題、你最近使用的討論區暱稱，以及 Firebase 維持登入狀態所需的資訊。這些資料只存在你的裝置上，你可以在瀏覽器設定中清除。

**由網站託管服務商自動蒐集**
- 當你瀏覽網站時，**Vercel**（網站託管）與 **Google**（Firebase 營運者）會收到技術資訊，例如 IP 位址、瀏覽器類型與存取時間，並可能依其政策保存在伺服器紀錄中。

**我們不做的事**
- 我們**不**使用分析工具、廣告工具、追蹤型 Cookie，也不放廣告。
- 我們**不**出售、出租或交換任何個人資料。
- 我們**不會**要求你提供清大帳號密碼，也不會代你登入任何清大系統。`,
  'privacy.3.title': '3. 我們為何使用這些資料',
  'privacy.3.text': `我們僅將個人資料用於：
1. 建立並保護你的帳號，並驗證你的電子郵件；
2. 讓你撰寫評價與討論區貼文，並管理或刪除它們；
3. 若你填寫了個人資料，為你自動填入暱稱，並優先顯示你系所的課程與討論區問題；
4. 確保每個帳號對每門課只能留下一則評價；
5. 在內容公開前進行審核、處理檢舉，並將違規帳號停權；
6. 回覆你的問題與請求；
7. 遵守中華民國法律。

我們的法律依據為你建立帳號時的同意，以及我們經營與保護本服務的正當需要，符合個資法之規定。`,
  'privacy.4.title': '4. 其他人可以看到什麼',
  'privacy.4.text': `- **評價**不會顯示你的姓名、電子郵件或暱稱。評分與平均分數為公開資訊；評價文字僅向已登入並完成電子郵件驗證的使用者顯示。
- **討論區貼文**以你選擇的暱稱顯示，絕不顯示你的電子郵件。
- **你的個人資料**在網站上只有你看得到。若你開啟「顯示我的年級和系所」，之後發表的論壇貼文會在暱稱旁顯示你的年級和系所。評價上永遠不會顯示。
- **版主**（VENTHU 團隊成員及我們指派的學生志工）可以看到哪個帳號撰寫了哪則評價或貼文。版主僅將此資訊用於執行規範（例如每門課一則評價、將濫用帳號停權），並負有保密義務。
- **對其他同學匿名，不代表對法律匿名。**若我們收到依中華民國法律必須配合的請求（例如檢察機關或法院的要求），我們可能必須提供我們所持有的帳號資訊。`,
  'privacy.5.title': '5. 資料儲存位置',
  'privacy.5.text': `- 評價、討論區貼文及其他網站資料儲存於**位於台灣的 Google Cloud Firestore（asia-east1 區域）**。
- 帳號資訊（電子郵件與登入資料）由 **Google Firebase Authentication** 管理，可能於 Google 位於台灣境外的伺服器上處理。
- 網站由 **Vercel** 提供，其伺服器可能位於台灣境外。

使用 {site} 即表示你了解上述服務商可能依其資安與隱私承諾，於台灣境外處理你的資料。`,
  'privacy.6.title': '6. 資料保存期間',
  'privacy.6.text': `- **你的帳號**會保存至你自行刪除為止。
- **當你刪除帳號時**（「我的帳號」頁面 →「刪除我的帳號」）：
  - 你的登入帳號與電子郵件地址會被刪除；
  - 你的個人資料會被刪除；
  - 你尚未發布的評價（待審核、未通過或已移除）會被刪除；
  - **已發布的評價會以匿名方式保留在網站上**，且無法再與任何電子郵件連結。若你希望移除已發布的評價，請在刪除帳號**之前**使用「申請移除」；
  - **討論區的提問與回答會以原本的暱稱保留。**若不想保留，請在刪除帳號前自行刪除。
- **檢舉、審核決定與停權紀錄**僅在執行規範及處理爭議所需的期間內保存。
- **伺服器紀錄**由 Vercel 與 Google 依其政策保存。`,
  'privacy.7.title': '7. 你的權利',
  'privacy.7.text': `依個資法第 3 條，你可以向我們請求：
1. 查詢或請求閱覽你的個人資料；
2. 製給複製本；
3. 補充或更正；
4. 停止蒐集、處理或利用；
5. 刪除。

許多操作你可以直接在「我的帳號」頁面完成。其他請求請以帳號綁定的電子郵件寄信至 **{email}**。我們將在個資法規定的期限內回覆。在法律允許的情況下（例如處理法律請求時需要該資訊），我們可能拒絕或限制你的請求。`,
  'privacy.8.title': '8. 資料安全',
  'privacy.8.text': `我們透過以下方式保護資料：以 Firebase 安全規則限制每類資料的讀取與修改權限、將蒐集的資料降到最低，以及將你與評價之間的連結和評價本身分開儲存。沒有任何線上服務能保證絕對安全。若發生影響你個人資料的外洩事件，我們將依個資法規定通知你。`,
  'privacy.9.title': '9. 適用對象',
  'privacy.9.text': `{site} 以大學生為對象。若你未滿 18 歲，請在取得父母或監護人同意後使用。`,
  'privacy.10.title': '10. 政策變更',
  'privacy.10.text': `我們可能更新本政策。屆時會更新「最後更新」日期；若為重要變更，會在網站上公告。變更後你繼續使用 {site}，即適用更新後的政策。`,
  'privacy.11.title': '11. 聯絡我們',
  'privacy.11.text': `關於隱私的問題、請求或申訴：**{email}**`,
  'terms.title': '服務條款',
  'terms.updated': '最後更新：2026 年 11 月 30 日',
  'terms.1.title': '1. 關於 {site}',
  'terms.1.text': `{site} 是一個免費、非營利的網站，讓學生分享清大課程的修課經驗，並互相請教建議。本網站由一群清大學生組成的獨立團隊經營（以下稱「VENTHU 團隊」或「我們」）。**{site} 與國立清華大學無任何隸屬關係，亦未經清大背書或經營。**網站上使用的清大名稱、課號及課程資訊僅用於描述課程。建立帳號或使用本網站，即表示你同意本條款、[發文規範](/rules)及[隱私權政策](/privacy)。`,
  'terms.2.title': '2. 你的帳號',
  'terms.2.text': `- 請使用你本人可控制的真實電子郵件，並妥善保管密碼。
- 每人使用一個帳號。不得為了對同一門課留下多則評價、規避停權或假冒多人而建立額外帳號。
- 不得與他人共用帳號，或代替他人發文。
- 你須為你帳號下發生的一切行為負責。`,
  'terms.3.title': '3. 你可以發布的內容',
  'terms.3.text': `- 只評價**你實際修過的課程**，並描述你自己的經驗。
- 內容應聚焦於課程：授課方式、作業、考試、評分方式、課業負擔，以及給學弟妹的建議。
- 請遵守[發文規範](/rules)。

**你不得發布：**
1. 針對任何人（教師、助教、職員或學生）的侮辱、嘲諷、騷擾、威脅或仇恨言論；
2. **指控他人犯罪或有不當行為的內容**。這類事情請透過清大官方管道或向有關機關反映；
3. 評論他人外貌、私生活、年齡、性別、國籍、宗教或其他個人特徵；
4. 其他學生或職員的姓名，或任何人的私人資訊（電子郵件、電話、學號、聊天截圖）；
5. 考題、答案、作業解答，或你無權分享的受著作權保護之課程教材（投影片、教科書、講義）；
6. 虛假評價、垃圾訊息、廣告，或任何違反中華民國法律的內容。`,
  'terms.4.title': '4. 你須為你的貼文負責',
  'terms.4.text': `評價與討論區貼文不會顯示你的姓名或電子郵件，但**你仍須為你發布的內容負法律責任**。損害他人名譽、侵害隱私或侵害著作權的內容，可能使你依中華民國法律負擔民事或刑事責任，也可能受到清大的懲處。如隱私權政策所述，在中華民國法律要求時，我們可能必須提供帳號資訊。`,
  'terms.5.title': '5. 內容審核',
  'terms.5.text': `- 評價與討論區貼文**須經版主審核後才會公開**。
- 若我們認為內容違反本條款、發文規範或法律，或對本網站造成法律風險，我們可隨時拒絕刊登、移除其中的私人資訊、隱藏或刪除任何內容。
- 任何人都可以檢舉內容。調查期間，我們可能暫時隱藏被檢舉的內容。
- 我們可以將違規帳號停權或刪除。**屢次違規的帳號將失去發文權限。**
- 審核工作由學生利用課餘時間進行。我們會盡快處理，但無法保證每則內容都能在特定時間內完成審核或移除。`,
  'terms.6.title': '6. 你的內容',
  'terms.6.text': `你保有你所撰寫內容的權利。發布內容即表示你授予 VENTHU 團隊免費、非專屬、全球性的許可，在內容保留於 {site} 期間，得儲存、顯示及審核該內容。你同時確認該內容為你本人撰寫，且發布該內容不侵害任何人的權利。`,
  'terms.7.title': '7. 移除請求（著作權及其他申訴）',
  'terms.7.text': `若你認為 {site} 上的內容侵害你的著作權、損害你的名譽或包含你的私人資訊（包括你是評價中提及的教師、助教或職員），請寄信至 **{email}**，並提供：
1. 該內容的連結；
2. 你的身分及受影響的情形；
3. 應移除該內容的理由（著作權申訴請說明哪一件作品屬於你）；
4. 你的聯絡方式。

我們會盡速審查你的請求，並可能在審查期間暫時隱藏該內容。我們會移除侵權內容，並**將屢次侵害著作權的帳號停權**。`,
  'terms.8.title': '8. 不提供擔保',
  'terms.8.text': `評價是個別學生**主觀的個人意見**，並非事實，也不是清大官方的教學評量。課程資訊可能已經過時。選課前，請務必查閱官方課程大綱及選課系統，並諮詢你的導師或學業顧問。本網站依「現狀」提供，不保證內容正確、完整或可隨時使用。`,
  'terms.9.title': '9. 責任限制',
  'terms.9.text': `在中華民國法律允許的範圍內，VENTHU 團隊對於你依據本網站內容所做的決定、其他使用者發布的內容，以及服務中斷或資料遺失，不負賠償責任。本條款不限制依法不得限制的責任。`,
  'terms.10.title': '10. 停止使用',
  'terms.10.text': `你可以隨時停止使用 {site}，並在「我的帳號」頁面刪除帳號。對於違反本條款的使用者，我們可以暫停或終止其使用權限。我們也可能變更或關閉本服務；若決定關閉，我們會盡量提前公告。`,
  'terms.11.title': '11. 條款變更',
  'terms.11.text': `我們可能更新本條款。屆時會更新「最後更新」日期；若為重要變更，會在網站上公告。變更後你繼續使用 {site}，即適用更新後的條款。`,
  'terms.12.title': '12. 準據法',
  'terms.12.text': `本條款以中華民國法律為準據法。因本條款所生之爭議，除法律另有規定外，以臺灣新竹地方法院為第一審管轄法院。`,
  'terms.13.title': '13. 聯絡我們',
  'terms.13.text': `**{email}**`,
};

export const translations = { en, zh };
