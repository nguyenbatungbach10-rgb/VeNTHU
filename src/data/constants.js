// Owner: Thinh
// Shared lists used by many pages. Labels are { en, zh } so the language toggle works.
// IDs (the keys) are stored in the database: never rename an ID after launch, only its label.

// NTHU departments, colleges and programs, from the prefix of the course code (CS 1355 -> CS).
// Some share an entry: GE + GEC (general education), TE + TEE (teacher education), THC + IPTH (Tsing Hua College).
// The import script (scripts/nthu-courses-to-venthu.py) uses the same ids. Keep 'other' LAST: findDepartment falls back to it.
export const DEPARTMENTS = [
  { id: 'astr', code: 'ASTR', name: { en: 'Astronomy', zh: '天文研究所' } },
  { id: 'bme', code: 'BME', name: { en: 'Biomedical Engineering', zh: '生物醫學工程研究所' } },
  { id: 'bmes', code: 'BMES', name: { en: 'Biomedical Engineering and Environmental Sciences', zh: '生醫工程與環境科學' } },
  { id: 'che', code: 'CHE', name: { en: 'Chemical Engineering', zh: '化學工程' } },
  { id: 'chem', code: 'CHEM', name: { en: 'Chemistry', zh: '化學' } },
  { id: 'clc', code: 'CLC', name: { en: 'Chinese Language Center', zh: '華語中心' } },
  { id: 'cl', code: 'CL', name: { en: 'Chinese Literature', zh: '中國文學' } },
  { id: 'coe', code: 'E', name: { en: 'College of Engineering', zh: '工學院' } },
  { id: 'eecs', code: 'EECS', name: { en: 'College of EECS', zh: '電機資訊學院' } },
  { id: 'ipmt', code: 'IPMT', name: { en: 'College of Technology Management (bachelor program)', zh: '科技管理學院學士班' } },
  { id: 'cs', code: 'CS', name: { en: 'Computer Science', zh: '資訊工程' } },
  { id: 'kee', code: 'KEE', name: { en: 'Early Childhood Education', zh: '幼兒教育' } },
  { id: 'econ', code: 'ECON', name: { en: 'Economics', zh: '經濟' } },
  { id: 'kipe', code: 'KIPE', name: { en: 'Education (bachelor program)', zh: '竹師教育學院學士班' } },
  { id: 'kel', code: 'KEL', name: { en: 'Education and Learning Technology', zh: '教育與學習科技' } },
  { id: 'ee', code: 'EE', name: { en: 'Electrical Engineering', zh: '電機工程' } },
  { id: 'ess', code: 'ESS', name: { en: 'Engineering and System Science', zh: '工程與系統科學' } },
  { id: 'keni', code: 'KENI', name: { en: 'English Instruction', zh: '英語教學' } },
  { id: 'fl', code: 'FL', name: { en: 'Foreign Languages', zh: '外國語文' } },
  { id: 'ge', code: 'GE', name: { en: 'General Education', zh: '通識教育' } },
  { id: 'hss', code: 'HSS', name: { en: 'Humanities and Social Sciences (bachelor program)', zh: '人文社會學院學士班' } },
  { id: 'ieem', code: 'IEEM', name: { en: 'Industrial Engineering and Engineering Management', zh: '工業工程與工程管理' } },
  { id: 'ibp', code: 'IBP', name: { en: 'International Bachelor Program (IBP)', zh: '國際學士班' } },
  { id: 'imba', code: 'IMBA', name: { en: 'International MBA (IMBA)', zh: '國際專業管理碩士班' } },
  { id: 'kss', code: 'KSS', name: { en: 'Kinesiology', zh: '運動科學' } },
  { id: 'lang', code: 'LANG', name: { en: 'Language Center', zh: '語言中心' } },
  { id: 'lst', code: 'LST', name: { en: 'Law for Science and Technology', zh: '科技法律研究所' } },
  { id: 'ls', code: 'LS', name: { en: 'Life Science', zh: '生命科學' } },
  { id: 'ms', code: 'MS', name: { en: 'Materials Science and Engineering', zh: '材料科學工程' } },
  { id: 'math', code: 'MATH', name: { en: 'Mathematics', zh: '數學' } },
  { id: 'dms', code: 'DMS', name: { en: 'Medical Science', zh: '醫學科學' } },
  { id: 'pe', code: 'PE', name: { en: 'Physical Education', zh: '體育' } },
  { id: 'phys', code: 'PHYS', name: { en: 'Physics', zh: '物理' } },
  { id: 'pme', code: 'PME', name: { en: 'Power Mechanical Engineering', zh: '動力機械工程' } },
  { id: 'qf', code: 'QF', name: { en: 'Quantitative Finance', zh: '計量財務金融' } },
  { id: 'iss', code: 'ISS', name: { en: 'Service Science', zh: '服務科學研究所' } },
  { id: 'kspe', code: 'KSPE', name: { en: 'Special Education', zh: '特殊教育' } },
  { id: 'stat', code: 'STAT', name: { en: 'Statistics and Data Science', zh: '統計與數據科學研究所' } },
  { id: 'aia', code: 'AIA', name: { en: 'TAICA AI courses (partner universities)', zh: 'TAICA 人工智慧聯盟課程' } },
  { id: 'teacher', code: 'TE', name: { en: 'Teacher Education', zh: '師資培育' } },
  { id: 'jita', code: 'JITA', name: { en: 'Technology and Art (bachelor program)', zh: '藝術學院學士班' } },
  { id: 'tm', code: 'TM', name: { en: 'Technology Management', zh: '科技管理研究所' } },
  { id: 'thc', code: 'THC', name: { en: 'Tsing Hua College', zh: '清華學院' } },
  { id: 'other', code: 'OTHER', name: { en: 'Other', zh: '其他' } },
];

// tone: 'good' (green), 'info' (grey), 'heads_up' (amber). "Heads-up" is not "bad": it is useful to know.
// Tags describe the course, never a person. Some older IDs (caring, inspiring…) are kept for saved reviews.
// The list of IDs is also in firestore.rules -> validNewReview (tags.hasOnly).
export const TAGS = {
  clear_lectures: { tone: 'good', en: 'Clear lectures', zh: '講解清楚' },
  caring: { tone: 'good', en: 'Supportive learning environment', zh: '學習環境友善' },
  inspiring: { tone: 'good', en: 'Interesting content', zh: '課程內容有趣' },
  beginner_friendly: { tone: 'good', en: 'Beginner-friendly', zh: '適合初學者' },
  english_friendly: { tone: 'good', en: 'English-friendly', zh: '對英語學生友善' },
  slides_online: { tone: 'good', en: 'Slides / recordings online', zh: '提供投影片或錄影' },
  fair_grading: { tone: 'good', en: 'Clear grading criteria', zh: '評分標準清楚' },
  helpful_tas: { tone: 'good', en: 'Useful TA sessions', zh: '助教課有幫助' },
  group_projects: { tone: 'info', en: 'Group projects', zh: '有小組專題' },
  attendance_matters: { tone: 'info', en: 'Attendance matters', zh: '重視出席' },
  curved_grades: { tone: 'info', en: 'Grades are curved', zh: '成績會調分' },
  lots_of_quizzes: { tone: 'info', en: 'Lots of quizzes', zh: '小考多' },
  heavy_homework: { tone: 'heads_up', en: 'Heavy homework', zh: '作業多' },
  exam_heavy: { tone: 'heads_up', en: 'Exams count a lot', zh: '考試占比高' },
  fast_paced: { tone: 'heads_up', en: 'Fast-paced', zh: '進度快' },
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
