// Demo data for presentations: 5 professors, 8 courses, 20 reviews and 4 forum questions.
// Load it from Admin -> Data -> "Load demo data". Remove it the same way before launch.
//
// IMPORTANT: the professors below are FICTIONAL people and the course codes are made up.
// Any resemblance to a real NTHU professor is a coincidence. Never put invented reviews
// under a real person's name.
// Owner: Quang (the loader that writes it to Firestore is in adminService.js, owned by Tung Bach)

export const SAMPLE_PROFESSORS = [
  { id: 'elena-hsu', name: 'Elena Hsu', title: 'Associate Professor', departmentId: 'math' },
  { id: 'marcus-lee', name: 'Marcus Lee', title: 'Assistant Professor', departmentId: 'cs' },
  { id: 'hana-kuo', name: 'Hana Kuo', title: 'Professor', departmentId: 'phys' },
  { id: 'david-tsai', name: 'David Tsai', title: 'Associate Professor', departmentId: 'ee' },
  { id: 'sophie-lin', name: 'Sophie Lin', title: 'Lecturer', departmentId: 'econ' },
];

export const SAMPLE_COURSES = [
  {
    id: 'math1010',
    code: 'MATH 1010',
    name: 'Calculus I',
    nameZh: '微積分一',
    departmentId: 'math',
    credits: 4,
    language: 'en',
    level: 1000,
    description:
      'Limits, derivatives and integrals of one-variable functions, with applications in science and engineering. Required for most science and engineering majors.',
    prerequisites: [],
    professorIds: ['elena-hsu'],
    skills: ['math'],
  },
  {
    id: 'math2010',
    code: 'MATH 2010',
    name: 'Linear Algebra',
    nameZh: '線性代數',
    departmentId: 'math',
    credits: 3,
    language: 'mixed',
    level: 2000,
    description: 'Systems of linear equations, matrices, vector spaces, linear transformations, eigenvalues and eigenvectors.',
    prerequisites: ['MATH 1010 Calculus I (recommended)'],
    professorIds: ['elena-hsu'],
    skills: ['math'],
  },
  {
    id: 'cs1350',
    code: 'CS 1350',
    name: 'Introduction to Programming',
    nameZh: '計算機程式設計一',
    departmentId: 'cs',
    credits: 3,
    language: 'en',
    level: 1000,
    description: 'Programming fundamentals in C++: variables, control flow, functions, arrays and basic problem solving. Weekly hands-on labs.',
    prerequisites: [],
    professorIds: ['marcus-lee'],
    skills: ['programming'],
  },
  {
    id: 'cs2310',
    code: 'CS 2310',
    name: 'Data Structures',
    nameZh: '資料結構',
    departmentId: 'cs',
    credits: 3,
    language: 'mixed',
    level: 2000,
    description: 'Lists, stacks, queues, trees, heaps, hashing and graphs, with analysis of running time. Programming assignments in C++.',
    prerequisites: ['CS 1350 Introduction to Programming'],
    professorIds: ['marcus-lee'],
    skills: ['programming', 'math'],
  },
  {
    id: 'phys1010',
    code: 'PHYS 1010',
    name: 'General Physics I',
    nameZh: '普通物理一',
    departmentId: 'phys',
    credits: 3,
    language: 'en',
    level: 1000,
    description: 'Mechanics, oscillations, waves and thermodynamics. Several sections are offered each semester by different professors.',
    prerequisites: [],
    professorIds: ['hana-kuo', 'david-tsai'],
    skills: ['physics', 'math'],
  },
  {
    id: 'phys1110',
    code: 'PHYS 1110',
    name: 'General Physics Lab I',
    nameZh: '普通物理實驗一',
    departmentId: 'phys',
    credits: 1,
    language: 'mixed',
    level: 1000,
    description: 'Weekly experiments in mechanics and heat, with lab reports and error analysis. Usually taken together with General Physics I.',
    prerequisites: ['PHYS 1010 General Physics I (same semester)'],
    professorIds: ['hana-kuo'],
    skills: ['lab', 'teamwork', 'writing'],
  },
  {
    id: 'ee2140',
    code: 'EE 2140',
    name: 'Electric Circuits',
    nameZh: '電路學',
    departmentId: 'ee',
    credits: 3,
    language: 'zh',
    level: 2000,
    description:
      'Circuit laws, node and mesh analysis, Thevenin and Norton equivalents, first- and second-order circuits, AC steady state.',
    prerequisites: ['PHYS 1010 General Physics I', 'MATH 1010 Calculus I'],
    professorIds: ['david-tsai'],
    skills: ['math', 'physics'],
  },
  {
    id: 'econ1000',
    code: 'ECON 1000',
    name: 'Principles of Economics',
    nameZh: '經濟學原理',
    departmentId: 'econ',
    credits: 3,
    language: 'en',
    level: 1000,
    description:
      'Supply and demand, market structures, national income, inflation and international trade, with examples from Asian economies.',
    prerequisites: [],
    professorIds: ['sophie-lin'],
    skills: ['writing', 'memorization', 'teamwork'],
  },
];

// createdAt is a plain date here; the loader turns it into a Firestore Timestamp.
export const SAMPLE_REVIEWS = [
  {
    id: 'demo-01', courseId: 'math1010', professorId: 'elena-hsu', semester: '114-1', createdAt: '2026-01-20',
    overall: 5, difficulty: 3, clarity: 5, fairness: 5, hoursPerWeek: 6, wouldTakeAgain: true, grade: 'A-',
    tags: ['clear_lectures', 'english_friendly', 'slides_online'],
    comment: 'Prof. Hsu explains every proof slowly and always starts with an example. Weekly homework takes 5–6 hours but it is exactly the style of the exams. Tip: go to the Thursday TA session, they solve problems very close to the midterm. If your high-school calculus is weak, review limits before week 3.',
  },
  {
    id: 'demo-02', courseId: 'math1010', professorId: 'elena-hsu', semester: '113-1', createdAt: '2025-01-18',
    overall: 4, difficulty: 4, clarity: 4, fairness: 4, hoursPerWeek: 8, wouldTakeAgain: true, grade: 'B+',
    tags: ['heavy_homework', 'helpful_tas', 'exam_heavy'],
    comment: '老師教得很仔細，但後半學期（積分的部分）進度蠻快的。每週作業很多，我大概要花 8 小時。期中考和期末考占 70%，千萬不要大意。建議考前把課本習題全部做完，有不懂的地方馬上問助教。',
  },
  {
    id: 'demo-03', courseId: 'math1010', professorId: 'elena-hsu', semester: '114-1', createdAt: '2026-01-25',
    overall: 4, difficulty: 3, clarity: 5, fairness: 4, hoursPerWeek: 5, wouldTakeAgain: true, grade: '',
    tags: ['clear_lectures', 'caring'],
    comment: 'Very approachable in office hours, even for small questions. Lectures are in English and she writes everything on the board, so bring a notebook instead of relying on slides. The quizzes every two weeks keep you on track. I almost dropped in week 4, but her advice on how to study saved me.',
  },
  {
    id: 'demo-04', courseId: 'math2010', professorId: 'elena-hsu', semester: '113-2', createdAt: '2025-06-30',
    overall: 4, difficulty: 4, clarity: 4, fairness: 5, hoursPerWeek: 7, wouldTakeAgain: true, grade: 'A',
    tags: ['fair_grading', 'exam_heavy', 'fast_paced'],
    comment: 'Harder than Calculus because it becomes very abstract after the midterm (vector spaces, eigenvalues). Grading is transparent: she posts the rubric for every exam. Take it after Calculus I and start the problem sets early, because the last questions usually need a proof.',
  },
  {
    id: 'demo-05', courseId: 'math2010', professorId: 'elena-hsu', semester: '114-2', createdAt: '2026-06-28',
    overall: 3, difficulty: 5, clarity: 3, fairness: 4, hoursPerWeek: 10, wouldTakeAgain: false, grade: 'C+',
    tags: ['fast_paced', 'heavy_homework', 'tough_grader'],
    comment: 'Honestly too fast for me as a first-year. The content is good, but the second half moves very quickly and the lectures switch between Mandarin and English. If you are not confident with proofs yet, consider waiting a semester or form a study group from week one.',
  },
  {
    id: 'demo-06', courseId: 'cs1350', professorId: 'marcus-lee', semester: '114-1', createdAt: '2026-01-15',
    overall: 5, difficulty: 2, clarity: 5, fairness: 5, hoursPerWeek: 6, wouldTakeAgain: true, grade: 'A+',
    tags: ['beginner_friendly', 'clear_lectures', 'english_friendly', 'helpful_tas'],
    comment: 'Best course for complete beginners. He live-codes in class and explains his own mistakes, which helped me a lot. Weekly labs are auto-graded so you see your score right away. Tip: do not copy code from friends, the final exam is on paper and you need to really understand loops and functions.',
  },
  {
    id: 'demo-07', courseId: 'cs1350', professorId: 'marcus-lee', semester: '113-1', createdAt: '2025-01-22',
    overall: 4, difficulty: 3, clarity: 4, fairness: 4, hoursPerWeek: 7, wouldTakeAgain: true, grade: 'A-',
    tags: ['lots_of_quizzes', 'slides_online', 'group_projects'],
    comment: '老師講解得很清楚，投影片和錄影都會放上 eLearn，缺一次課也跟得上。期末有小組專題，建議早點找好組員。我之前完全沒寫過程式，也拿到了 A-，只要每週認真做實習作業就好。',
  },
  {
    id: 'demo-08', courseId: 'cs1350', professorId: 'marcus-lee', semester: '114-1', createdAt: '2026-02-02',
    overall: 4, difficulty: 3, clarity: 4, fairness: 3, hoursPerWeek: 9, wouldTakeAgain: true, grade: 'B',
    tags: ['heavy_homework', 'group_projects'],
    comment: 'Good teacher, but the final project took much more time than I expected (about 15 hours in the last two weeks). Some group members did very little and the grade did not fully reflect that, so use the peer-evaluation form honestly. Start the project as soon as it is announced.',
  },
  {
    id: 'demo-09', courseId: 'cs2310', professorId: 'marcus-lee', semester: '114-2', createdAt: '2026-06-25',
    overall: 4, difficulty: 4, clarity: 4, fairness: 4, hoursPerWeek: 10, wouldTakeAgain: true, grade: 'B+',
    tags: ['heavy_homework', 'inspiring', 'fast_paced'],
    comment: 'A big step up from Intro to Programming. Assignments (linked lists, trees, graphs) take 8–12 hours each week. He gives great real-world examples and makes you think like an engineer. Make sure you are comfortable with pointers in C++ before the semester starts.',
  },
  {
    id: 'demo-10', courseId: 'cs2310', professorId: 'marcus-lee', semester: '113-2', createdAt: '2025-07-02',
    overall: 3, difficulty: 4, clarity: 3, fairness: 3, hoursPerWeek: 12, wouldTakeAgain: false, grade: 'B-',
    tags: ['exam_heavy', 'tough_grader'],
    comment: '作業量很大，期中考題目比上課例題難很多。老師人很好但講課速度偏快，建議一定要去助教課。如果同一學期還修了很多重課，可以考慮下學期再修這門。',
  },
  {
    id: 'demo-11', courseId: 'phys1010', professorId: 'hana-kuo', semester: '114-1', createdAt: '2026-01-19',
    overall: 5, difficulty: 3, clarity: 5, fairness: 5, hoursPerWeek: 5, wouldTakeAgain: true, grade: 'A',
    tags: ['clear_lectures', 'inspiring', 'english_friendly'],
    comment: 'Prof. Kuo makes physics feel intuitive. Every lecture starts with a demo (spinning chairs, pendulums) before the equations. Exams are fair and close to the homework. Tip: the textbook chapters she lists are optional reading, but her lecture notes cover everything you need.',
  },
  {
    id: 'demo-12', courseId: 'phys1010', professorId: 'hana-kuo', semester: '113-1', createdAt: '2025-01-21',
    overall: 4, difficulty: 3, clarity: 4, fairness: 4, hoursPerWeek: 6, wouldTakeAgain: true, grade: 'B+',
    tags: ['attendance_matters', 'lots_of_quizzes'],
    comment: '幾乎每堂課一開始都有小考，所以一定要到課。不過小考占分不少，分數很容易維持。老師的英文講得很清楚，很適合國際學生。',
  },
  {
    id: 'demo-13', courseId: 'phys1010', professorId: 'david-tsai', semester: '114-1', createdAt: '2026-01-23',
    overall: 3, difficulty: 4, clarity: 3, fairness: 3, hoursPerWeek: 7, wouldTakeAgain: false, grade: 'B-',
    tags: ['exam_heavy', 'fast_paced', 'curved_grades'],
    comment: 'The content is solid, but lectures go fast and are mostly derivations on slides. The final is 50% of the grade, so one bad day matters a lot. Grades were curved at the end, which helped. If you prefer intuition and demos, compare with the other section first.',
  },
  {
    id: 'demo-14', courseId: 'phys1010', professorId: 'david-tsai', semester: '113-2', createdAt: '2025-06-27',
    overall: 4, difficulty: 4, clarity: 4, fairness: 4, hoursPerWeek: 6, wouldTakeAgain: true, grade: 'A-',
    tags: ['slides_online', 'fair_grading'],
    comment: 'My friends had mixed opinions, but it worked well for me because I like a structured, math-heavy approach. All slides are uploaded the day before, so print them and take notes on them in class. He answers emails within a day and handles regrade requests fairly.',
  },
  {
    id: 'demo-15', courseId: 'phys1110', professorId: 'hana-kuo', semester: '114-2', createdAt: '2026-06-24',
    overall: 4, difficulty: 2, clarity: 4, fairness: 4, hoursPerWeek: 4, wouldTakeAgain: true, grade: 'A',
    tags: ['group_projects', 'beginner_friendly', 'attendance_matters'],
    comment: 'Low stress if you prepare: read the lab manual before each session and you will finish on time. Reports are graded mostly on clear data tables and error analysis. You work with a partner, so pick someone reliable. Missing a lab is hard to make up.',
  },
  {
    id: 'demo-16', courseId: 'phys1110', professorId: 'hana-kuo', semester: '114-1', createdAt: '2026-01-28',
    overall: 3, difficulty: 2, clarity: 3, fairness: 3, hoursPerWeek: 5, wouldTakeAgain: true, grade: 'B+',
    tags: ['group_projects'],
    comment: '這門課不難，但寫報告很花時間，尤其是誤差分析的部分。實驗說明有時只有中文版，看不懂可以問助教或組員。只要準時交報告，評分算公平。',
  },
  {
    id: 'demo-17', courseId: 'ee2140', professorId: 'david-tsai', semester: '114-2', createdAt: '2026-07-01',
    overall: 4, difficulty: 5, clarity: 4, fairness: 4, hoursPerWeek: 10, wouldTakeAgain: true, grade: 'B',
    tags: ['heavy_homework', 'exam_heavy', 'tough_grader'],
    comment: 'The hardest course of my first year, but I learned a lot. Taught mostly in Mandarin with English slides. Homework is long and exams give little partial credit for a wrong setup. Practice Kirchhoff and node analysis until it is automatic. Worth it if you are an EE major.',
  },
  {
    id: 'demo-18', courseId: 'ee2140', professorId: 'david-tsai', semester: '113-2', createdAt: '2025-07-03',
    overall: 3, difficulty: 5, clarity: 3, fairness: 3, hoursPerWeek: 12, wouldTakeAgain: false, grade: 'C',
    tags: ['fast_paced', 'heavy_homework'],
    comment: '電路學本身就很難，老師講課偏快，主要用中文。建議先把普物的電學部分複習好，每週作業一定要自己做，考試題型和作業很像。外籍生可以多利用英文投影片和助教時間。',
  },
  {
    id: 'demo-19', courseId: 'econ1000', professorId: 'sophie-lin', semester: '114-1', createdAt: '2026-01-17',
    overall: 5, difficulty: 2, clarity: 5, fairness: 5, hoursPerWeek: 4, wouldTakeAgain: true, grade: 'A',
    tags: ['inspiring', 'english_friendly', 'caring', 'group_projects'],
    comment: 'A great elective for non-economics majors. She connects every topic to news from Taiwan and Southeast Asia. The workload is light: weekly readings, two short essays and a group presentation. Participation counts, so speak up in discussions even if your English is not perfect.',
  },
  {
    id: 'demo-20', courseId: 'econ1000', professorId: 'sophie-lin', semester: '113-1', createdAt: '2025-01-24',
    overall: 4, difficulty: 2, clarity: 4, fairness: 4, hoursPerWeek: 4, wouldTakeAgain: true, grade: 'A-',
    tags: ['attendance_matters', 'fair_grading'],
    comment: '這門課比較輕鬆，很適合搭配微積分或物理這種比較重的課。老師會點名，課堂討論也算分。報告的評分標準很清楚，仔細看過要求就能拿到不錯的分數。',
  },
];

// Forum questions with their replies. Nicknames and people are made up.
// acceptedReply = the reply the person who asked marked as the best answer.
export const SAMPLE_THREADS = [
  {
    id: 'demo-q1',
    title: 'Calculus I now or wait a semester? My high-school math is weak',
    body:
      'I’m a first-year in an international programme. I only did basic calculus in high school and I’m worried about failing Calculus I next semester. Is it better to take it now in the English section, or take a lighter load first and do it next year? I’m also planning to take General Physics I.',
    departmentId: 'math',
    courseIds: ['math1010', 'phys1010'],
    authorId: 'demo-u1',
    authorName: 'Otter 4821',
    createdAt: '2026-11-20T09:15:00+08:00',
    acceptedReply: 'r1',
    replies: [
      {
        id: 'r1', authorId: 'demo-u2', authorName: 'Crane 1203', createdAt: '2026-11-20T13:40:00+08:00',
        body: 'Take it now if your major requires it, because General Physics uses derivatives from week 3 anyway. The reviews mention that the Thursday TA sessions help a lot. Review limits and derivatives during the break (free online videos are enough) and you’ll be fine.',
      },
      {
        id: 'r2', authorId: 'demo-u3', authorName: 'Koi 7710', createdAt: '2026-11-21T10:05:00+08:00',
        body: 'I had the same worry last year and ended up with a B+. Homework is around 6–8 hours a week, so don’t put it in the same semester as Data Structures.',
      },
      {
        id: 'r3', authorId: 'demo-u1', authorName: 'Otter 4821', createdAt: '2026-11-21T18:30:00+08:00',
        body: 'Thanks both! I’ll take it now and drop the extra elective instead.',
      },
    ],
  },
  {
    id: 'demo-q2',
    title: 'Which General Physics I section is better for an international student?',
    body:
      'Two professors teach General Physics I. My Mandarin is still basic. Which section is easier to follow in English, and is the workload very different?',
    departmentId: 'phys',
    courseIds: ['phys1010'],
    authorId: 'demo-u4',
    authorName: 'Panda 3390',
    createdAt: '2026-11-24T20:10:00+08:00',
    acceptedReply: '',
    replies: [
      {
        id: 'r1', authorId: 'demo-u5', authorName: 'Fox 5512', createdAt: '2026-11-25T08:45:00+08:00',
        body: 'Prof. Kuo’s section is fully in English with lots of demos. Prof. Tsai’s is more math-heavy and slide-based, which is good if you like derivations. The comparison table on the course page shows the hours per week are similar.',
      },
    ],
  },
  {
    id: 'demo-q3',
    title: '第一學期想平衡課業，有推薦哪門比較輕鬆的選修嗎？',
    body:
      '我下學期要修微積分一和普通物理，課業會蠻重的。有沒有英文授課又比較輕鬆的選修？比起考很多試，我更喜歡有討論的課。',
    departmentId: '',
    courseIds: ['econ1000'],
    authorId: 'demo-u6',
    authorName: '狐狸 2207',
    createdAt: '2026-11-26T21:00:00+08:00',
    acceptedReply: 'r1',
    replies: [
      {
        id: 'r1', authorId: 'demo-u3', authorName: 'Koi 7710', createdAt: '2026-11-27T09:20:00+08:00',
        body: '林老師的經濟學原理（ECON 1000）蠻適合的：英文授課，每週大約 4 小時，主要是閱讀、寫短篇報告和小組報告。',
      },
    ],
  },
  {
    id: 'demo-q4',
    title: 'Data Structures and Electric Circuits in the same semester: too much?',
    body:
      'I’m a CS major thinking about taking Electric Circuits as an elective together with Data Structures next spring. Reviews say both take 10+ hours a week. Has anyone done both at once? Any tips?',
    departmentId: 'cs',
    courseIds: ['cs2310', 'ee2140'],
    authorId: 'demo-u7',
    authorName: 'Heron 9054',
    createdAt: '2026-11-28T16:35:00+08:00',
    acceptedReply: '',
    replies: [],
  },
];
