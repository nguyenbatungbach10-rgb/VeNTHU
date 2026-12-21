// Turns a course's reviews into averages. Only courses have averages, never professors.
// Used by the admin page (when approving) and the demo-data loader.
// Owner: Quang
import { MIN_REVIEWS_TO_SHOW_SCORE } from '../config';
import { TAGS } from '../data/constants';

export const EMPTY_STATS = {
  count: 0,
  overall: 0,
  difficulty: 0,
  clarity: 0,
  hours: 0,
  wouldTakeAgainPct: 0,
  topTags: [],
  exampleCount: 0,
};

function round1(x) {
  return Math.round(x * 10) / 10;
}

// Example reviews (written by the team, see data/exampleReviews.js) are only counted when an admin
// added them "with ratings" for a presentation (countInStats). exampleCount says how many were
// counted, so the site can say "Includes example reviews".
export function computeStats(allReviews) {
  const reviews = allReviews.filter((review) => !review.isExample || review.countInStats);
  const n = reviews.length;
  if (n === 0) return { ...EMPTY_STATS, topTags: [] };
  const exampleCount = reviews.filter((review) => review.isExample).length;

  const average = (key) => round1(reviews.reduce((sum, r) => sum + Number(r[key] || 0), 0) / n);

  const tagCounts = {};
  reviews.forEach((review) => {
    (review.tags || []).filter((tag) => TAGS[tag]).forEach((tag) => {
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
    hours: average('hoursPerWeek'),
    wouldTakeAgainPct: Math.round((reviews.filter((r) => r.wouldTakeAgain).length / n) * 100),
    topTags,
    exampleCount,
  };
}

// Saved averages can still hold tags we no longer use, so those are left out.
// Always returns a complete stats object, even for a course with no reviews yet.
export function getStats(item) {
  if (!item?.stats) return EMPTY_STATS;
  const stats = { ...EMPTY_STATS, ...item.stats };
  return { ...stats, topTags: stats.topTags.filter((tag) => TAGS[tag.id]) };
}

// Averages are always calculated, but only shown once there are enough reviews.
export function hasEnoughReviews(stats) {
  return stats.count >= MIN_REVIEWS_TO_SHOW_SCORE;
}
