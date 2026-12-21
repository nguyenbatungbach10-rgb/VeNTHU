// Example reviews for REAL NTHU courses (the ones imported from the Curriculum Division's file).
//
// These are NOT student reviews. The VENTHU team wrote them so that real course pages don't look
// empty before students start posting. To stay honest with readers and fair to the teachers:
//   - every card says "Example" and explains that it was written by the VENTHU team;
//   - they have no grade, semester or tags, and no professorId, so they never appear on a
//     professor's page;
//   - the text only gives general advice about workload and course format. It never talks about a
//     teacher, and it avoids facts we can't know about a section (exam count, grading weights...).
//     When in doubt it tells students to check the syllabus.
//
// Two ways to add them (Admin → Data):
//   - "Text only": no ratings, never counted in the averages (stats.js skips isExample).
//   - "With ratings (presentation)": the ratings below are saved too (countInStats: true) and are
//     counted, so the course shows averages. The cards then have no label; instead one line at the
//     top of every page says that the reviews include examples. Click "Text only" or "Remove demo
//     data" afterwards to restore the real averages.
// Courses that are not in the catalog are skipped. Running a button again overwrites the same examples.
//
// Ratings: overall, difficulty, clarity (1–5), hoursPerWeek, wouldTakeAgain. 3 per course, because a
// course needs MIN_REVIEWS_TO_SHOW_SCORE (3) reviews before its average is shown.
// They follow the course's difficulty, like real reviews usually do: challenging courses score lower
// overall (about 3.0–3.3), easier ones higher (about 4.0–4.3). Only 4 of the 48 are 5 stars, and
// none is below 3, so made-up numbers never make a real course look bad.
// Owner: Tung Bach

export const EXAMPLE_REVIEWS = [
  // ---------- MATH 1010 Calculus (I) ----------
  {
    id: 'example-math-1010-1', courseId: 'math-1010', createdAt: '2026-12-02',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'Calculus moves quickly once derivatives are done, so keep up with the homework every week instead of saving it for exam week. Working through extra textbook exercises is the most reliable way to prepare. Check the syllabus in week 1 to see how homework, quizzes and exams are weighted, because it can differ between sections.',
  },
  {
    id: 'example-math-1010-2', courseId: 'math-1010', createdAt: '2026-11-18',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 7, wouldTakeAgain: true,
    comment: '微積分的作業最好每週按時完成，不要累積到考前才寫。如果高中數學比較生疏，建議開學前先複習函數和極限。各班的評分方式可能不同，第一週記得看清楚課綱裡作業、小考和考試的比例。',
  },
  {
    id: 'example-math-1010-3', courseId: 'math-1010', createdAt: '2026-09-30',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'The first weeks review limits and functions quickly, so if you feel rusty, do some practice problems before the semester. Keep a list of the problems you got wrong on homework and quizzes and redo them before each exam. That list becomes your best study guide.',
  },

  // ---------- MATH 1030 Calculus I ----------
  {
    id: 'example-math-1030-1', courseId: 'math-1030', createdAt: '2026-12-05',
    overall: 3, difficulty: 3, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'If you are not sure whether your background is strong enough, read the first two chapters of the textbook before the add/drop deadline. Form a study group early: explaining a problem to someone else is the fastest way to find the parts you do not really understand yet.',
  },
  {
    id: 'example-math-1030-2', courseId: 'math-1030', createdAt: '2026-10-27',
    overall: 4, difficulty: 3, clarity: 5, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: '建議找同學一起讀書、互相討論習題。上課有不懂的地方就去助教課或 office hour 問，越早問越好。加退選截止前，可以先看看課本前兩章，評估自己的程度是否跟得上。',
  },
  {
    id: 'example-math-1030-3', courseId: 'math-1030', createdAt: '2026-09-26',
    overall: 4, difficulty: 4, clarity: 3, hoursPerWeek: 7, wouldTakeAgain: true,
    comment: '前幾週進度不算快，但很快就會進入新的內容，建議一開始就養成每週複習的習慣。把作業和小考做錯的題目整理成一本筆記，考前重做一次，效果比只看解答好很多。',
  },

  // ---------- CS 1355 Introduction to Programming (I) ----------
  {
    id: 'example-cs-1355-1', courseId: 'cs-1355', createdAt: '2026-12-08',
    overall: 4, difficulty: 2, clarity: 5, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'For a first programming course, the weekly hours depend a lot on whether you have coded before. Start each assignment the day it is released, test your code on small cases, and type the examples yourself instead of copying them. Read the course rules on collaboration carefully, because programming courses usually check for copied code.',
  },
  {
    id: 'example-cs-1355-2', courseId: 'cs-1355', createdAt: '2026-11-03',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 7, wouldTakeAgain: true,
    comment: '沒有程式基礎的同學，每週要多留一些時間練習。作業一出來就開始寫，遇到錯誤先自己 debug，真的卡住再問助教。程式課通常會檢查抄襲，請先看清楚課程對合作與引用程式碼的規定。',
  },
  {
    id: 'example-cs-1355-3', courseId: 'cs-1355', createdAt: '2026-09-29',
    overall: 5, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'Learn to use a debugger, or at least print statements, early on. It saves hours later. Read the error messages carefully instead of changing code at random. If you already know some programming, the first weeks may feel slow, but the later topics still need practice.',
  },

  // ---------- CS 2351 Data Structures ----------
  {
    id: 'example-cs-2351-1', courseId: 'cs-2351', createdAt: '2026-12-10',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 9, wouldTakeAgain: true,
    comment: 'Data Structures is a step up from introductory programming: you need to be comfortable with recursion and with pointers or references. Review them before the semester starts. Drawing the structure on paper before writing any code saves a lot of debugging time.',
  },
  {
    id: 'example-cs-2351-2', courseId: 'cs-2351', createdAt: '2026-10-21',
    overall: 3, difficulty: 4, clarity: 3, hoursPerWeek: 10, wouldTakeAgain: false,
    comment: '資料結構需要對遞迴和指標（或參考）比較熟悉，建議開學前先複習程式設計的內容。寫程式前先在紙上把資料結構畫出來，可以省下很多 debug 的時間。作業和考試的比重請以當學期的課綱為準。',
  },
  {
    id: 'example-cs-2351-3', courseId: 'cs-2351', createdAt: '2026-09-24',
    overall: 4, difficulty: 4, clarity: 4, hoursPerWeek: 8, wouldTakeAgain: true,
    comment: 'Much of the work is implementing structures like linked lists, trees and hash tables yourself and analysing their running time. Practise tracing algorithms by hand, since that is a common way to check understanding. Start every assignment early, because edge cases take time.',
  },

  // ---------- CS 2334 Linear Algebra ----------
  {
    id: 'example-cs-2334-1', courseId: 'cs-2334', createdAt: '2026-11-25',
    overall: 4, difficulty: 4, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'Linear algebra feels easy at first because it starts with computations, but it becomes much more abstract later. Make sure you understand why each method works, not only how to apply it. Trying the proof exercises in the textbook, even the ones that are not assigned, helps a lot.',
  },
  {
    id: 'example-cs-2334-2', courseId: 'cs-2334', createdAt: '2026-10-14',
    overall: 3, difficulty: 4, clarity: 3, hoursPerWeek: 7, wouldTakeAgain: false,
    comment: '線性代數前期以計算為主，後期會比較抽象。建議不只是記算法，也要理解每個定理背後的意思。課本的證明題就算沒有指定，也值得自己練習。',
  },
  {
    id: 'example-cs-2334-3', courseId: 'cs-2334', createdAt: '2026-09-22',
    overall: 3, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'Do not skip the geometric intuition: picturing vectors, projections and transformations makes the abstract chapters much easier. Reading a second textbook or watching extra videos alongside the course helps when one explanation does not click.',
  },

  // ---------- CS 2336 Discrete Mathematics ----------
  {
    id: 'example-cs-2336-1', courseId: 'cs-2336', createdAt: '2026-12-03',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'Discrete math is mostly about writing proofs, which is new for many students. Practise writing complete arguments step by step and compare them with the solutions. Expect to spend steady time every week rather than a lot right before exams.',
  },
  {
    id: 'example-cs-2336-2', courseId: 'cs-2336', createdAt: '2026-11-10',
    overall: 4, difficulty: 4, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: '離散數學大部分是在練習寫證明，對很多人來說是新的挑戰。建議每週固定時間練習，寫完之後對照解答檢查邏輯是否完整，不要等到考前才開始準備。',
  },
  {
    id: 'example-cs-2336-3', courseId: 'cs-2336', createdAt: '2026-09-27',
    overall: 3, difficulty: 4, clarity: 3, hoursPerWeek: 6, wouldTakeAgain: false,
    comment: '這門課像是很多主題的組合：邏輯、集合、計數、圖論等等。每個主題都不算太難，但需要練習才能熟練。遇到證明題不知道怎麼下手時，先試幾個小例子找規律。',
  },

  // ---------- CS 3423 Operating Systems ----------
  {
    id: 'example-cs-3423-1', courseId: 'cs-3423', createdAt: '2026-12-12',
    overall: 3, difficulty: 5, clarity: 4, hoursPerWeek: 12, wouldTakeAgain: false,
    comment: 'Operating systems courses usually combine theory with programming projects, and the projects can take much longer than you expect. Get familiar with Linux commands and C before the semester, and start each project as early as you can.',
  },
  {
    id: 'example-cs-3423-2', courseId: 'cs-3423', createdAt: '2026-10-30',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 10, wouldTakeAgain: true,
    comment: '作業系統通常同時有理論和實作，實作部分常常比預期花更多時間。建議開學前先熟悉 Linux 指令和 C 語言，每個 project 都盡早開始。修課前也可以先確認自己的計算機組織觀念是否扎實。',
  },
  {
    id: 'example-cs-3423-3', courseId: 'cs-3423', createdAt: '2026-09-21',
    overall: 3, difficulty: 5, clarity: 4, hoursPerWeek: 12, wouldTakeAgain: false,
    comment: 'Read each project specification twice before you start coding, and write down what every part must do. Debugging code with threads and locks is the hardest part for many students, so leave extra time for it and test often.',
  },

  // ---------- EE 2310 Introduction to Programming ----------
  {
    id: 'example-ee-2310-1', courseId: 'ee-2310', createdAt: '2026-11-28',
    overall: 4, difficulty: 2, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'A good first course if you have never programmed. Spend time on the basics (loops, functions, arrays) until they feel natural, because everything later builds on them. If an assignment takes much longer than expected, ask the TAs early instead of staying up all night.',
  },
  {
    id: 'example-ee-2310-2', courseId: 'ee-2310', createdAt: '2026-10-19',
    overall: 5, difficulty: 2, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: '適合完全沒有程式基礎的同學。迴圈、函式和陣列這些基礎要練到很熟，後面的內容都建立在這些觀念上。如果作業卡很久，提早問助教，不要一個人熬夜。',
  },
  {
    id: 'example-ee-2310-3', courseId: 'ee-2310', createdAt: '2026-09-25',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: '程式設計需要大量練習，光看投影片是不夠的。建議每週除了作業之外，再多寫幾題練習題。和同學討論解題思路很有幫助，但程式碼一定要自己寫。',
  },

  // ---------- EE 2210 Electric Circuits ----------
  {
    id: 'example-ee-2210-1', courseId: 'ee-2210', createdAt: '2026-12-06',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 7, wouldTakeAgain: true,
    comment: 'Circuits is the foundation for many later EE courses, so it is worth taking seriously. Solve lots of practice problems: most of the skill is setting up the equations correctly. Review complex numbers and basic differential equations before the AC part.',
  },
  {
    id: 'example-ee-2210-2', courseId: 'ee-2210', createdAt: '2026-11-07',
    overall: 3, difficulty: 4, clarity: 3, hoursPerWeek: 8, wouldTakeAgain: false,
    comment: '電路學是很多電機課程的基礎，值得認真學好。多做練習題，重點是能正確列出方程式。進入交流電路之前，建議先複習複數和基本的微分方程。',
  },
  {
    id: 'example-ee-2210-3', courseId: 'ee-2210', createdAt: '2026-09-23',
    overall: 4, difficulty: 4, clarity: 4, hoursPerWeek: 8, wouldTakeAgain: true,
    comment: 'Keep your sign conventions consistent from the start: many mistakes come from mixing up current directions or voltage polarities. Checking your answers with a quick estimate or a circuit simulator is a good habit.',
  },

  // ---------- EECS 1010 Logic Design ----------
  {
    id: 'example-eecs-1010-1', courseId: 'eecs-1010', createdAt: '2026-11-21',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'Logic design starts with Boolean algebra and moves on to circuits you design yourself. If the course includes lab or hardware description language work, budget extra time for it. Drawing timing diagrams by hand is a good way to check that you really understand a circuit.',
  },
  {
    id: 'example-eecs-1010-2', courseId: 'eecs-1010', createdAt: '2026-10-09',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: '邏輯設計從布林代數開始，之後會自己設計電路。如果課程有實驗或硬體描述語言的作業，記得多預留時間。自己手畫時序圖，是檢查是否真的理解電路的好方法。',
  },
  {
    id: 'example-eecs-1010-3', courseId: 'eecs-1010', createdAt: '2026-09-20',
    overall: 3, difficulty: 3, clarity: 5, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'The material builds step by step, from gates to combinational and then sequential circuits. If you understand Karnaugh maps and flip-flops well, the rest follows more easily. Practise with exam-style problems whenever they are available.',
  },

  // ---------- ECON 1001 Principles of Economics (I) ----------
  {
    id: 'example-econ-1001-1', courseId: 'econ-1001', createdAt: '2026-12-09',
    overall: 4, difficulty: 2, clarity: 4, hoursPerWeek: 4, wouldTakeAgain: true,
    comment: 'A good introduction even if economics is not your major. The graphs are the key: practise drawing supply and demand shifts yourself instead of only reading them. Using the ideas from class when you read the news makes them much easier to remember. There are several sections, so compare their syllabi before choosing.',
  },
  {
    id: 'example-econ-1001-2', courseId: 'econ-1001', createdAt: '2026-11-14',
    overall: 4, difficulty: 2, clarity: 4, hoursPerWeek: 3, wouldTakeAgain: true,
    comment: '就算不是經濟系，也很適合當作入門。重點在圖形，建議自己動手畫供需曲線的移動，而不是只看課本。平常看新聞時試著用上課學到的觀念分析，會更容易記住。這門課有好幾個班，選課前可以先比較各班的課綱。',
  },
  {
    id: 'example-econ-1001-3', courseId: 'econ-1001', createdAt: '2026-09-28',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 4, wouldTakeAgain: true,
    comment: 'Expect a mix of concepts and simple calculations. Learning the vocabulary early (elasticity, opportunity cost, marginal analysis) makes the later chapters much easier to follow. TA sessions and office hours are useful for going through practice problems.',
  },

  // ---------- ECON 2161 Statistics (I) ----------
  {
    id: 'example-econ-2161-1', courseId: 'econ-2161', createdAt: '2026-11-30',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'Statistics builds up quickly, so falling behind for a few weeks makes the later topics hard to follow. Make sure your basic probability is solid. If the course uses statistical software, practise with it on real data, not only on the textbook examples.',
  },
  {
    id: 'example-econ-2161-2', courseId: 'econ-2161', createdAt: '2026-10-24',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: false,
    comment: '統計學的內容環環相扣，落後幾週後面就很難跟上。建議先把基礎機率觀念弄清楚。如果課程有用統計軟體，可以多拿真實資料來練習。',
  },
  {
    id: 'example-econ-2161-3', courseId: 'econ-2161', createdAt: '2026-09-19',
    overall: 4, difficulty: 3, clarity: 3, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: '統計學的觀念比計算更重要，要理解每個檢定在什麼情況下使用、結果代表什麼意思。建議整理一張表，比較不同分布和檢定的使用時機，考前複習很方便。',
  },

  // ---------- CHEM 1010 General Chemistry (I) ----------
  {
    id: 'example-chem-1010-1', courseId: 'chem-1010', createdAt: '2026-12-04',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'General Chemistry covers a lot of material, so steady weekly review works better than cramming. Do the end-of-chapter problems, especially the calculation ones. If you did not take much chemistry in high school, plan some extra time in the first weeks.',
  },
  {
    id: 'example-chem-1010-2', courseId: 'chem-1010', createdAt: '2026-11-01',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 7, wouldTakeAgain: true,
    comment: '普通化學的內容很多，建議每週固定複習，不要考前才一次讀完。課本章末的計算題一定要練習。高中化學基礎比較弱的同學，前幾週要多留一點時間。',
  },
  {
    id: 'example-chem-1010-3', courseId: 'chem-1010', createdAt: '2026-09-18',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: '普通化學的範圍很廣，從原子結構到化學平衡都有。上課前先預習課本，上課時會比較容易跟上。如果有實驗課，記得事先閱讀實驗講義，實驗會進行得更順利。',
  },

  // ---------- CLC 1001 Mandarin Basic I (for international students, so all in English) ----------
  {
    id: 'example-clc-1001-1', courseId: 'clc-1001', createdAt: '2026-12-11',
    overall: 5, difficulty: 2, clarity: 5, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'Language courses reward daily practice more than long study sessions. Spend a little time every day on characters and tones, and try to use new words outside class, at the night market or with classmates. Attendance and participation usually matter in language classes, so check the syllabus.',
  },
  {
    id: 'example-clc-1001-2', courseId: 'clc-1001', createdAt: '2026-10-28',
    overall: 4, difficulty: 2, clarity: 5, hoursPerWeek: 4, wouldTakeAgain: true,
    comment: 'Do not be afraid to make mistakes when you speak in class: that is how you improve. Reviewing each lesson\'s vocabulary on the same day, for example with flashcards, makes the quizzes and the later lessons much easier.',
  },
  {
    id: 'example-clc-1001-3', courseId: 'clc-1001', createdAt: '2026-09-17',
    overall: 4, difficulty: 2, clarity: 4, hoursPerWeek: 5, wouldTakeAgain: true,
    comment: 'Practise tones from the very beginning, even if it feels slow, because they are much harder to fix later. A language exchange partner, or simply ordering food in Mandarin every day, gives you practice that class time alone cannot.',
  },

  // ---------- IEEM 2030 Probability Theory ----------
  {
    id: 'example-ieem-2030-1', courseId: 'ieem-2030', createdAt: '2026-11-24',
    overall: 3, difficulty: 4, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: 'Probability is less about formulas and more about setting up the problem correctly. Practise many word problems and write down the sample space and the events before you calculate. Calculus, especially integration, is used a lot for continuous distributions.',
  },
  {
    id: 'example-ieem-2030-2', courseId: 'ieem-2030', createdAt: '2026-10-16',
    overall: 4, difficulty: 3, clarity: 4, hoursPerWeek: 6, wouldTakeAgain: true,
    comment: '機率最重要的是把問題正確地設定出來，而不是背公式。建議多練習應用題，先寫清楚樣本空間和事件再計算。連續分布的部分會大量用到微積分，特別是積分。',
  },
  {
    id: 'example-ieem-2030-3', courseId: 'ieem-2030', createdAt: '2026-09-16',
    overall: 4, difficulty: 4, clarity: 3, hoursPerWeek: 7, wouldTakeAgain: true,
    comment: 'The course moves from discrete to continuous random variables, and the second half uses more calculus. Make a summary sheet of the common distributions with their means and variances. It helps with homework and with later courses like statistics.',
  },

  // ---------- GE 1962 Decision Making in Daily Life ----------
  {
    id: 'example-ge-1962-1', courseId: 'ge-1962', createdAt: '2026-11-16',
    overall: 4, difficulty: 2, clarity: 4, hoursPerWeek: 3, wouldTakeAgain: true,
    comment: 'A general education course is a good chance to explore something outside your major. Before choosing it, check the syllabus for the kind of assignments (reports, presentations, group work) so you know how it fits with the rest of your schedule.',
  },
  {
    id: 'example-ge-1962-2', courseId: 'ge-1962', createdAt: '2026-10-11',
    overall: 5, difficulty: 1, clarity: 4, hoursPerWeek: 2, wouldTakeAgain: true,
    comment: '通識課是探索主修以外領域的好機會。選課前建議先看課綱，了解作業的形式（報告、簡報或分組作業），評估是否適合自己這學期的課表。',
  },
  {
    id: 'example-ge-1962-3', courseId: 'ge-1962', createdAt: '2026-09-15',
    overall: 4, difficulty: 2, clarity: 4, hoursPerWeek: 3, wouldTakeAgain: true,
    comment: 'A general education course can balance a heavy major schedule. Read the course description and syllabus to see how much reading or writing is expected and whether there is a group project, so nothing surprises you in the middle of the semester.',
  },
];
