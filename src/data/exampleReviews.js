// Example reviews for REAL NTHU courses (the ones imported from the Curriculum Division's file).
//
// These are NOT student reviews. The VENTHU team wrote them so that real course pages don't look
// empty before students start posting. To stay honest with readers and fair to the teachers:
//   - every card says "Example" and explains that it was written by the VENTHU team;
//   - they are never counted in a course's averages or review count (stats.js skips isExample);
//   - they have no ratings, grade, semester or tags, and no professorId, so they never appear on
//     a professor's page;
//   - the text only gives general advice about workload and course format. It never talks about a
//     teacher, and it avoids facts we can't know about a section (exam count, grading weights...).
//     When in doubt it tells students to check the syllabus.
//
// Admin → Demo data → "Add example reviews" saves them. Courses that are not in the catalog are
// skipped, so it is safe to run after a new import. "Remove demo data" deletes them again.
// Owner: Tung Bach

export const EXAMPLE_REVIEWS = [
  // ---------- MATH 1010 Calculus (I) ----------
  {
    id: 'example-math-1010-1', courseId: 'math-1010', createdAt: '2026-12-02',
    comment: 'Calculus moves quickly once derivatives are done, so keep up with the homework every week instead of saving it for exam week. Working through extra textbook exercises is the most reliable way to prepare. Check the syllabus in week 1 to see how homework, quizzes and exams are weighted, because it can differ between sections.',
  },
  {
    id: 'example-math-1010-2', courseId: 'math-1010', createdAt: '2026-11-18',
    comment: '微積分的作業最好每週按時完成，不要累積到考前才寫。如果高中數學比較生疏，建議開學前先複習函數和極限。各班的評分方式可能不同，第一週記得看清楚課綱裡作業、小考和考試的比例。',
  },

  // ---------- MATH 1030 Calculus I ----------
  {
    id: 'example-math-1030-1', courseId: 'math-1030', createdAt: '2026-12-05',
    comment: 'If you are not sure whether your background is strong enough, read the first two chapters of the textbook before the add/drop deadline. Form a study group early: explaining a problem to someone else is the fastest way to find the parts you do not really understand yet.',
  },
  {
    id: 'example-math-1030-2', courseId: 'math-1030', createdAt: '2026-10-27',
    comment: '建議找同學一起讀書、互相討論習題。上課有不懂的地方就去助教課或 office hour 問，越早問越好。加退選截止前，可以先看看課本前兩章，評估自己的程度是否跟得上。',
  },

  // ---------- CS 1355 Introduction to Programming (I) ----------
  {
    id: 'example-cs-1355-1', courseId: 'cs-1355', createdAt: '2026-12-08',
    comment: 'For a first programming course, the weekly hours depend a lot on whether you have coded before. Start each assignment the day it is released, test your code on small cases, and type the examples yourself instead of copying them. Read the course rules on collaboration carefully, because programming courses usually check for copied code.',
  },
  {
    id: 'example-cs-1355-2', courseId: 'cs-1355', createdAt: '2026-11-03',
    comment: '沒有程式基礎的同學，每週要多留一些時間練習。作業一出來就開始寫，遇到錯誤先自己 debug，真的卡住再問助教。程式課通常會檢查抄襲，請先看清楚課程對合作與引用程式碼的規定。',
  },

  // ---------- CS 2351 Data Structures ----------
  {
    id: 'example-cs-2351-1', courseId: 'cs-2351', createdAt: '2026-12-10',
    comment: 'Data Structures is a step up from introductory programming: you need to be comfortable with recursion and with pointers or references. Review them before the semester starts. Drawing the structure on paper before writing any code saves a lot of debugging time.',
  },
  {
    id: 'example-cs-2351-2', courseId: 'cs-2351', createdAt: '2026-10-21',
    comment: '資料結構需要對遞迴和指標（或參考）比較熟悉，建議開學前先複習程式設計的內容。寫程式前先在紙上把資料結構畫出來，可以省下很多 debug 的時間。作業和考試的比重請以當學期的課綱為準。',
  },

  // ---------- CS 2334 Linear Algebra ----------
  {
    id: 'example-cs-2334-1', courseId: 'cs-2334', createdAt: '2026-11-25',
    comment: 'Linear algebra feels easy at first because it starts with computations, but it becomes much more abstract later. Make sure you understand why each method works, not only how to apply it. Trying the proof exercises in the textbook, even the ones that are not assigned, helps a lot.',
  },
  {
    id: 'example-cs-2334-2', courseId: 'cs-2334', createdAt: '2026-10-14',
    comment: '線性代數前期以計算為主，後期會比較抽象。建議不只是記算法，也要理解每個定理背後的意思。課本的證明題就算沒有指定，也值得自己練習。',
  },

  // ---------- CS 2336 Discrete Mathematics ----------
  {
    id: 'example-cs-2336-1', courseId: 'cs-2336', createdAt: '2026-12-03',
    comment: 'Discrete math is mostly about writing proofs, which is new for many students. Practise writing complete arguments step by step and compare them with the solutions. Expect to spend steady time every week rather than a lot right before exams.',
  },
  {
    id: 'example-cs-2336-2', courseId: 'cs-2336', createdAt: '2026-11-10',
    comment: '離散數學大部分是在練習寫證明，對很多人來說是新的挑戰。建議每週固定時間練習，寫完之後對照解答檢查邏輯是否完整，不要等到考前才開始準備。',
  },

  // ---------- CS 3423 Operating Systems ----------
  {
    id: 'example-cs-3423-1', courseId: 'cs-3423', createdAt: '2026-12-12',
    comment: 'Operating systems courses usually combine theory with programming projects, and the projects can take much longer than you expect. Get familiar with Linux commands and C before the semester, and start each project as early as you can.',
  },
  {
    id: 'example-cs-3423-2', courseId: 'cs-3423', createdAt: '2026-10-30',
    comment: '作業系統通常同時有理論和實作，實作部分常常比預期花更多時間。建議開學前先熟悉 Linux 指令和 C 語言，每個 project 都盡早開始。修課前也可以先確認自己的計算機組織觀念是否扎實。',
  },

  // ---------- EE 2310 Introduction to Programming ----------
  {
    id: 'example-ee-2310-1', courseId: 'ee-2310', createdAt: '2026-11-28',
    comment: 'A good first course if you have never programmed. Spend time on the basics (loops, functions, arrays) until they feel natural, because everything later builds on them. If an assignment takes much longer than expected, ask the TAs early instead of staying up all night.',
  },
  {
    id: 'example-ee-2310-2', courseId: 'ee-2310', createdAt: '2026-10-19',
    comment: '適合完全沒有程式基礎的同學。迴圈、函式和陣列這些基礎要練到很熟，後面的內容都建立在這些觀念上。如果作業卡很久，提早問助教，不要一個人熬夜。',
  },

  // ---------- EE 2210 Electric Circuits ----------
  {
    id: 'example-ee-2210-1', courseId: 'ee-2210', createdAt: '2026-12-06',
    comment: 'Circuits is the foundation for many later EE courses, so it is worth taking seriously. Solve lots of practice problems: most of the skill is setting up the equations correctly. Review complex numbers and basic differential equations before the AC part.',
  },
  {
    id: 'example-ee-2210-2', courseId: 'ee-2210', createdAt: '2026-11-07',
    comment: '電路學是很多電機課程的基礎，值得認真學好。多做練習題，重點是能正確列出方程式。進入交流電路之前，建議先複習複數和基本的微分方程。',
  },

  // ---------- EECS 1010 Logic Design ----------
  {
    id: 'example-eecs-1010-1', courseId: 'eecs-1010', createdAt: '2026-11-21',
    comment: 'Logic design starts with Boolean algebra and moves on to circuits you design yourself. If the course includes lab or hardware description language work, budget extra time for it. Drawing timing diagrams by hand is a good way to check that you really understand a circuit.',
  },
  {
    id: 'example-eecs-1010-2', courseId: 'eecs-1010', createdAt: '2026-10-09',
    comment: '邏輯設計從布林代數開始，之後會自己設計電路。如果課程有實驗或硬體描述語言的作業，記得多預留時間。自己手畫時序圖，是檢查是否真的理解電路的好方法。',
  },

  // ---------- ECON 1001 Principles of Economics (I) ----------
  {
    id: 'example-econ-1001-1', courseId: 'econ-1001', createdAt: '2026-12-09',
    comment: 'A good introduction even if economics is not your major. The graphs are the key: practise drawing supply and demand shifts yourself instead of only reading them. Using the ideas from class when you read the news makes them much easier to remember. There are several sections, so compare their syllabi before choosing.',
  },
  {
    id: 'example-econ-1001-2', courseId: 'econ-1001', createdAt: '2026-11-14',
    comment: '就算不是經濟系，也很適合當作入門。重點在圖形，建議自己動手畫供需曲線的移動，而不是只看課本。平常看新聞時試著用上課學到的觀念分析，會更容易記住。這門課有好幾個班，選課前可以先比較各班的課綱。',
  },

  // ---------- ECON 2161 Statistics (I) ----------
  {
    id: 'example-econ-2161-1', courseId: 'econ-2161', createdAt: '2026-11-30',
    comment: 'Statistics builds up quickly, so falling behind for a few weeks makes the later topics hard to follow. Make sure your basic probability is solid. If the course uses statistical software, practise with it on real data, not only on the textbook examples.',
  },
  {
    id: 'example-econ-2161-2', courseId: 'econ-2161', createdAt: '2026-10-24',
    comment: '統計學的內容環環相扣，落後幾週後面就很難跟上。建議先把基礎機率觀念弄清楚。如果課程有用統計軟體，可以多拿真實資料來練習。',
  },

  // ---------- CHEM 1010 General Chemistry (I) ----------
  {
    id: 'example-chem-1010-1', courseId: 'chem-1010', createdAt: '2026-12-04',
    comment: 'General Chemistry covers a lot of material, so steady weekly review works better than cramming. Do the end-of-chapter problems, especially the calculation ones. If you did not take much chemistry in high school, plan some extra time in the first weeks.',
  },
  {
    id: 'example-chem-1010-2', courseId: 'chem-1010', createdAt: '2026-11-01',
    comment: '普通化學的內容很多，建議每週固定複習，不要考前才一次讀完。課本章末的計算題一定要練習。高中化學基礎比較弱的同學，前幾週要多留一點時間。',
  },

  // ---------- CLC 1001 Mandarin Basic I (for international students, so both in English) ----------
  {
    id: 'example-clc-1001-1', courseId: 'clc-1001', createdAt: '2026-12-11',
    comment: 'Language courses reward daily practice more than long study sessions. Spend a little time every day on characters and tones, and try to use new words outside class, at the night market or with classmates. Attendance and participation usually matter in language classes, so check the syllabus.',
  },
  {
    id: 'example-clc-1001-2', courseId: 'clc-1001', createdAt: '2026-10-28',
    comment: 'Do not be afraid to make mistakes when you speak in class: that is how you improve. Reviewing each lesson\'s vocabulary on the same day, for example with flashcards, makes the quizzes and the later lessons much easier.',
  },

  // ---------- IEEM 2030 Probability Theory ----------
  {
    id: 'example-ieem-2030-1', courseId: 'ieem-2030', createdAt: '2026-11-24',
    comment: 'Probability is less about formulas and more about setting up the problem correctly. Practise many word problems and write down the sample space and the events before you calculate. Calculus, especially integration, is used a lot for continuous distributions.',
  },
  {
    id: 'example-ieem-2030-2', courseId: 'ieem-2030', createdAt: '2026-10-16',
    comment: '機率最重要的是把問題正確地設定出來，而不是背公式。建議多練習應用題，先寫清楚樣本空間和事件再計算。連續分布的部分會大量用到微積分，特別是積分。',
  },

  // ---------- GE 1962 Decision Making in Daily Life ----------
  {
    id: 'example-ge-1962-1', courseId: 'ge-1962', createdAt: '2026-11-16',
    comment: 'A general education course is a good chance to explore something outside your major. Before choosing it, check the syllabus for the kind of assignments (reports, presentations, group work) so you know how it fits with the rest of your schedule.',
  },
  {
    id: 'example-ge-1962-2', courseId: 'ge-1962', createdAt: '2026-10-11',
    comment: '通識課是探索主修以外領域的好機會。選課前建議先看課綱，了解作業的形式（報告、簡報或分組作業），評估是否適合自己這學期的課表。',
  },
];
