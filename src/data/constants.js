// Owner: Thinh
// Shared lists used by many pages. Labels are { en, zh } so the language toggle works.
// IDs (the keys) are stored in the database: never rename an ID after launch, only its label.

export const DEPARTMENTS = [
  { id: 'math', code: 'MATH', name: { en: 'Mathematics', zh: '數學' } },
  { id: 'cs', code: 'CS', name: { en: 'Computer Science', zh: '資訊工程' } },
  { id: 'ee', code: 'EE', name: { en: 'Electrical Engineering', zh: '電機工程' } },
  { id: 'phys', code: 'PHYS', name: { en: 'Physics', zh: '物理' } },
  { id: 'chem', code: 'CHEM', name: { en: 'Chemistry', zh: '化學' } },
  { id: 'econ', code: 'ECON', name: { en: 'Economics', zh: '經濟' } },
  { id: 'fl', code: 'FL', name: { en: 'Foreign Languages', zh: '外國語文' } },
  { id: 'ge', code: 'GE', name: { en: 'General Education', zh: '通識教育' } },
  { id: 'other', code: 'OTHER', name: { en: 'Other', zh: '其他' } },
];

// tone: 'good' (green), 'info' (grey), 'heads_up' (amber). "Heads-up" is not "bad": it is useful to know.
// The list of IDs is also in firestore.rules -> validNewReview (tags.hasOnly).
export const TAGS = {
  clear_lectures: { tone: 'good', en: 'Clear lectures', zh: '講解清楚' },
  caring: { tone: 'good', en: 'Cares about students', zh: '關心學生' },
  inspiring: { tone: 'good', en: 'Inspiring', zh: '啟發性高' },
  beginner_friendly: { tone: 'good', en: 'Beginner-friendly', zh: '適合初學者' },
  english_friendly: { tone: 'good', en: 'English-friendly', zh: '對英語學生友善' },
  slides_online: { tone: 'good', en: 'Slides / recordings online', zh: '提供投影片或錄影' },
  fair_grading: { tone: 'good', en: 'Fair grading', zh: '評分公平' },
  helpful_tas: { tone: 'good', en: 'Helpful TAs', zh: '助教很幫忙' },
  group_projects: { tone: 'info', en: 'Group projects', zh: '有小組專題' },
  attendance_matters: { tone: 'info', en: 'Attendance matters', zh: '重視出席' },
  curved_grades: { tone: 'info', en: 'Grades are curved', zh: '成績會調分' },
  lots_of_quizzes: { tone: 'info', en: 'Lots of quizzes', zh: '小考多' },
  heavy_homework: { tone: 'heads_up', en: 'Heavy homework', zh: '作業多' },
  exam_heavy: { tone: 'heads_up', en: 'Exams count a lot', zh: '考試占比高' },
  fast_paced: { tone: 'heads_up', en: 'Fast-paced', zh: '進度快' },
  tough_grader: { tone: 'heads_up', en: 'Tough grader', zh: '評分嚴格' },
};

// '' = prefer not to say. W = withdrew, P = pass (pass/fail courses).
export const GRADES = ['', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E', 'W', 'P'];

export const SKILLS = {
  math: { en: 'Math', zh: '數學' },
  programming: { en: 'Programming', zh: '程式設計' },
  physics: { en: 'Physics', zh: '物理' },
  lab: { en: 'Hands-on lab work', zh: '實驗操作' },
  writing: { en: 'Writing & reports', zh: '寫作與報告' },
  memorization: { en: 'Memorizing & reading', zh: '記憶與閱讀' },
  teamwork: { en: 'Teamwork', zh: '團隊合作' },
};

export const COURSE_LANGUAGES = {
  en: { en: 'English', zh: '英文' },
  zh: { en: 'Mandarin', zh: '中文' },
  mixed: { en: 'Mandarin + English', zh: '中英並用' },
};

// Also in firestore.rules -> match /reports
export const REPORT_REASONS = ['personal_attack', 'off_topic', 'false_info', 'private_info', 'spam', 'other'];

// NTHU uses ROC academic years: academic year 114 = Sept 2025 - June 2026.
// Semester "114-1" = Fall 2025, "114-2" = Spring 2026.
export function semesterLabel(id, lang = 'en') {
  const [year, term] = id.split('-').map(Number);
  const westernYear = term === 1 ? year + 1911 : year + 1912;
  if (lang === 'zh') return `${year} 學年度${term === 1 ? '上' : '下'}學期（${id}）`;
  return `${term === 1 ? 'Fall' : 'Spring'} ${westernYear} (${id})`;
}

// The current semester plus the 7 before it, newest first.
export function recentSemesters(count = 8, today = new Date()) {
  const month = today.getMonth() + 1; // 1-12
  const westernYear = today.getFullYear();
  let year;
  let term;
  if (month >= 8) {
    year = westernYear - 1911;
    term = 1;
  } else if (month >= 2) {
    year = westernYear - 1912;
    term = 2;
  } else {
    year = westernYear - 1912; // January still belongs to the fall semester
    term = 1;
  }
  const list = [];
  for (let i = 0; i < count; i += 1) {
    list.push(`${year}-${term}`);
    if (term === 2) {
      term = 1;
    } else {
      term = 2;
      year -= 1;
    }
  }
  return list;
}

export function findDepartment(id) {
  return DEPARTMENTS.find((d) => d.id === id) || DEPARTMENTS[DEPARTMENTS.length - 1];
}
