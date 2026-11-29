// Owner: Thinh
// Shared lists used by many pages. Labels are { en, vi } so the language toggle works.
// IDs (the keys) are stored in the database: never rename an ID after launch, only its label.

export const DEPARTMENTS = [
  { id: 'math', code: 'MATH', name: { en: 'Mathematics', vi: 'Toán học' } },
  { id: 'cs', code: 'CS', name: { en: 'Computer Science', vi: 'Khoa học máy tính' } },
  { id: 'ee', code: 'EE', name: { en: 'Electrical Engineering', vi: 'Kỹ thuật điện' } },
  { id: 'phys', code: 'PHYS', name: { en: 'Physics', vi: 'Vật lý' } },
  { id: 'chem', code: 'CHEM', name: { en: 'Chemistry', vi: 'Hóa học' } },
  { id: 'econ', code: 'ECON', name: { en: 'Economics', vi: 'Kinh tế học' } },
  { id: 'fl', code: 'FL', name: { en: 'Foreign Languages', vi: 'Ngoại ngữ' } },
  { id: 'ge', code: 'GE', name: { en: 'General Education', vi: 'Giáo dục đại cương' } },
  { id: 'other', code: 'OTHER', name: { en: 'Other', vi: 'Khác' } },
];

// tone: 'good' (green), 'info' (grey), 'heads_up' (amber). "Heads-up" is not "bad": it is useful to know.
// The list of IDs is also in firestore.rules -> validNewReview (tags.hasOnly).
export const TAGS = {
  clear_lectures: { tone: 'good', en: 'Clear lectures', vi: 'Giảng dễ hiểu' },
  caring: { tone: 'good', en: 'Cares about students', vi: 'Quan tâm sinh viên' },
  inspiring: { tone: 'good', en: 'Inspiring', vi: 'Truyền cảm hứng' },
  beginner_friendly: { tone: 'good', en: 'Beginner-friendly', vi: 'Phù hợp người mới' },
  english_friendly: { tone: 'good', en: 'English-friendly', vi: 'Thân thiện với SV nói tiếng Anh' },
  slides_online: { tone: 'good', en: 'Slides / recordings online', vi: 'Có slide / video bài giảng' },
  fair_grading: { tone: 'good', en: 'Fair grading', vi: 'Chấm điểm công bằng' },
  helpful_tas: { tone: 'good', en: 'Helpful TAs', vi: 'Trợ giảng nhiệt tình' },
  group_projects: { tone: 'info', en: 'Group projects', vi: 'Có làm việc nhóm' },
  attendance_matters: { tone: 'info', en: 'Attendance matters', vi: 'Điểm danh quan trọng' },
  curved_grades: { tone: 'info', en: 'Grades are curved', vi: 'Điểm được nâng (curve)' },
  lots_of_quizzes: { tone: 'info', en: 'Lots of quizzes', vi: 'Nhiều bài kiểm tra nhỏ' },
  heavy_homework: { tone: 'heads_up', en: 'Heavy homework', vi: 'Nhiều bài tập' },
  exam_heavy: { tone: 'heads_up', en: 'Exams count a lot', vi: 'Bài thi chiếm nhiều điểm' },
  fast_paced: { tone: 'heads_up', en: 'Fast-paced', vi: 'Tốc độ nhanh' },
  tough_grader: { tone: 'heads_up', en: 'Tough grader', vi: 'Chấm điểm khắt khe' },
};

// '' = prefer not to say. W = withdrew, P = pass (pass/fail courses).
export const GRADES = ['', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E', 'W', 'P'];

export const SKILLS = {
  math: { en: 'Math', vi: 'Toán' },
  programming: { en: 'Programming', vi: 'Lập trình' },
  physics: { en: 'Physics', vi: 'Vật lý' },
  lab: { en: 'Hands-on lab work', vi: 'Thực hành thí nghiệm' },
  writing: { en: 'Writing & reports', vi: 'Viết báo cáo' },
  memorization: { en: 'Memorizing & reading', vi: 'Ghi nhớ & đọc tài liệu' },
  teamwork: { en: 'Teamwork', vi: 'Làm việc nhóm' },
};

export const COURSE_LANGUAGES = {
  en: { en: 'English', vi: 'Tiếng Anh' },
  zh: { en: 'Mandarin', vi: 'Tiếng Trung' },
  mixed: { en: 'Mandarin + English', vi: 'Trung + Anh' },
};

// Also in firestore.rules -> match /reports
export const REPORT_REASONS = ['personal_attack', 'off_topic', 'false_info', 'private_info', 'spam', 'other'];

// NTHU uses ROC academic years: academic year 114 = Sept 2025 - June 2026.
// Semester "114-1" = Fall 2025, "114-2" = Spring 2026.
export function semesterLabel(id, lang = 'en') {
  const [year, term] = id.split('-').map(Number);
  const westernYear = term === 1 ? year + 1911 : year + 1912;
  if (lang === 'vi') return `${term === 1 ? 'Học kỳ 1' : 'Học kỳ 2'} · ${westernYear} (${id})`;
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
