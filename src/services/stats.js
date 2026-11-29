// Turns a list of reviews into averages. Used by the admin page (when approving),
// the demo-data loader and the course page.
// Owner: Quang

export const EMPTY_STATS = {
  count: 0,
  overall: 0,
  difficulty: 0,
  clarity: 0,
  fairness: 0,
  hours: 0,
  wouldTakeAgainPct: 0,
  topTags: [],
};

function round1(x) {
  return Math.round(x * 10) / 10;
}

export function computeStats(reviews) {
  const n = reviews.length;
  if (n === 0) return { ...EMPTY_STATS, topTags: [] };

  const average = (key) => round1(reviews.reduce((sum, r) => sum + Number(r[key] || 0), 0) / n);

  const tagCounts = {};
  reviews.forEach((review) => {
    (review.tags || []).forEach((tag) => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([id, count]) => ({ id, count }));

  return {
    count: n,
    overall: average('overall'),
    difficulty: average('difficulty'),
    clarity: average('clarity'),
    fairness: average('fairness'),
    hours: average('hoursPerWeek'),
    wouldTakeAgainPct: Math.round((reviews.filter((r) => r.wouldTakeAgain).length / n) * 100),
    topTags,
  };
}

// For a course: one small summary per professor who teaches it,
// e.g. { 'elena-hsu': { count: 3, overall: 4.3, difficulty: 3.7, hours: 6, wouldTakeAgainPct: 100 } }
export function computeStatsByProfessor(reviews) {
  const groups = {};
  reviews.forEach((review) => {
    if (!groups[review.professorId]) groups[review.professorId] = [];
    groups[review.professorId].push(review);
  });
  const result = {};
  Object.entries(groups).forEach(([professorId, list]) => {
    const s = computeStats(list);
    result[professorId] = {
      count: s.count,
      overall: s.overall,
      difficulty: s.difficulty,
      hours: s.hours,
      wouldTakeAgainPct: s.wouldTakeAgainPct,
    };
  });
  return result;
}

// Always returns a complete stats object, even for a professor/course with no reviews yet.
export function getStats(item) {
  return item?.stats ? { ...EMPTY_STATS, ...item.stats } : EMPTY_STATS;
}
