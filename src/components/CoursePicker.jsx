// A course picker you can type into or scroll: type "cs1355", "calculus", "微積分" or a
// professor's name to narrow the list, or open the list with the arrow and pick.
// Follows the ARIA "combobox with listbox popup" pattern, so keyboards and screen readers work:
// ↓/↑ move, Enter picks, Esc closes.
// Owner: Tung Bach
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { normalize } from '../services/catalogService';
import Icon from './Icon';

export function courseLabel(course) {
  return course ? `${course.code} · ${course.name}` : '';
}

// Every word you type must appear somewhere: code, English or Chinese name, or a professor's name.
function filterCourses(courses, query, professorMap) {
  const words = query.split(/\s+/).map(normalize).filter(Boolean);
  if (!words.length) return courses;
  const scored = [];
  for (const course of courses) {
    const code = normalize(course.code);
    const name = normalize(course.name);
    const haystack = [
      code,
      name,
      normalize(course.nameZh),
      ...(course.professorIds || []).flatMap((id) => [
        normalize(professorMap?.[id]?.name),
        normalize(professorMap?.[id]?.nameZh),
      ]),
    ].join('|');
    if (!words.every((w) => haystack.includes(w))) continue;
    const whole = words.join('');
    const rank = code.startsWith(whole) ? 0 : name.startsWith(whole) ? 1 : 2;
    scored.push([rank, course]);
  }
  return scored.sort((a, b) => a[0] - b[0]).map(([, course]) => course);
}

export default function CoursePicker({
  courses,
  professorMap,
  value,
  onChange,
  placeholder,
  disabled = false,
  excludeIds = [],
  id,
  invalid = false,
}) {
  const { t } = useLanguage();
  const listId = useId();
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const selected = courses.find((c) => c.id === value) || null;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [typing, setTyping] = useState(false); // false: the box shows the chosen course
  const [active, setActive] = useState(0);

  const available = useMemo(
    () => (excludeIds.length ? courses.filter((c) => !excludeIds.includes(c.id)) : courses),
    [courses, excludeIds],
  );
  const matches = useMemo(
    () => filterCourses(available, typing ? query : '', professorMap),
    [available, typing, query, professorMap],
  );
  const shown = matches; // the whole list, so you can also just scroll and pick

  // Keep the highlighted option in view while using the arrow keys.
  useEffect(() => {
    if (!open || !listRef.current) return;
    const item = listRef.current.children[active];
    item?.scrollIntoView?.({ block: 'nearest' });
  }, [active, open]);

  function openList() {
    if (disabled) return;
    setOpen(true);
    const index = selected && !typing ? shown.findIndex((c) => c.id === selected.id) : 0;
    setActive(Math.max(index, 0));
  }

  function close() {
    setOpen(false);
    setTyping(false);
    setQuery('');
  }

  function pick(course) {
    onChange(course.id);
    close();
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) openList();
      else setActive((i) => Math.min(i + 1, shown.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Enter') {
      if (open && shown[active]) {
        event.preventDefault(); // don't submit the form
        pick(shown[active]);
      }
    } else if (event.key === 'Escape') {
      if (open) {
        event.preventDefault();
        close();
      }
    }
  }

  const text = typing ? query : courseLabel(selected);
  const activeId = open && shown[active] ? `${listId}-${shown[active].id}` : undefined;

  return (
    <div className={`combo${open ? ' open' : ''}`}>
      <div className="combo-box">
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={activeId}
          aria-invalid={invalid || undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder={placeholder || t('picker.placeholder')}
          value={text}
          disabled={disabled}
          onChange={(e) => {
            setTyping(true);
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={(e) => {
            e.target.select();
            openList();
          }}
          onClick={openList}
          onKeyDown={handleKeyDown}
          onBlur={(e) => {
            // Stay open if focus only moved inside the picker (e.g. a tap on an option on a phone).
            if (!e.currentTarget.closest('.combo')?.contains(e.relatedTarget)) close();
          }}
        />
        {selected && !typing && !disabled && (
          <button
            type="button"
            className="combo-btn"
            aria-label={t('picker.clear')}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              onChange('');
              setTyping(true);
              setQuery('');
              inputRef.current?.focus();
            }}
          >
            <Icon name="close" />
          </button>
        )}
        <button
          type="button"
          className="combo-btn"
          tabIndex={-1}
          aria-label={t('picker.showAll')}
          disabled={disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            if (open) close();
            else {
              inputRef.current?.focus();
              openList();
            }
          }}
        >
          <svg className="icon combo-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {open && (
        <ul className="combo-list" id={listId} role="listbox" ref={listRef}>
          {shown.map((course, i) => (
            <li
              key={course.id}
              id={`${listId}-${course.id}`}
              role="option"
              tabIndex={-1}
              aria-selected={course.id === value}
              className={`combo-option${i === active ? ' active' : ''}${course.id === value ? ' chosen' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(course)}
            >
              <span className="combo-code">{course.code}</span>
              <span className="combo-name">
                {course.name}
                {course.nameZh && course.nameZh !== course.name && <span className="combo-sub">{course.nameZh}</span>}
              </span>
            </li>
          ))}
          {shown.length === 0 && (
            <li className="combo-empty" role="presentation">{t('picker.noMatch', { q: query.trim() })}</li>
          )}
        </ul>
      )}
    </div>
  );
}
