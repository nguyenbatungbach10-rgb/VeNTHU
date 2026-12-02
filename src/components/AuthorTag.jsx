// "Year 1 · IBP" next to a forum nickname. Only posts whose author chose to show it have it
// (forumAuthorInfo in services/profileService.js). Shows nothing otherwise.
// Owner: Quang
import { DEPARTMENTS } from '../data/constants';
import { useLanguage } from '../i18n/LanguageContext';
import { FORUM_YEARS } from '../services/profileService';

export default function AuthorTag({ post }) {
  const { t, lang } = useLanguage();
  const parts = [];
  if (FORUM_YEARS.includes(post.authorYear)) parts.push(t(`profile.yearShort.${post.authorYear}`));
  const dept = DEPARTMENTS.find((d) => d.id === post.authorDept && d.id !== 'other');
  // The course-code prefix is short and well known in English (CS, IBP). One letter (E) says too little.
  if (dept) parts.push(lang === 'zh' || dept.code.length < 2 ? dept.name[lang] || dept.name.en : dept.code);
  if (parts.length === 0) return null;
  return <span className="author-tag">{parts.join(' · ')}</span>;
}
