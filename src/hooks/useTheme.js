// Light / dark mode. It follows the device until the visitor picks one with the button in the menu.
// index.html sets the first value, and styles.css reads it from <html data-theme="...">.
// The theme is kept outside React, so every component that calls useTheme() sees the same one.
// Owner: Quang
import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'venthu.theme'; // also in index.html
const TURN_MS = 1300; // a little longer than the colour change in styles.css (data-turning)

const root = document.documentElement;
const device = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set();
let picked = readSavedTheme() !== null;
let turnTimer;

function readSavedTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null; // localStorage can be blocked (private mode)
  }
}

const getTheme = () => root.dataset.theme || 'light';

function showTheme(theme) {
  if (theme === getTheme()) return;
  // data-turning lets the colours fade. Only during the change, so a new page never fades in.
  root.dataset.turning = '';
  root.dataset.theme = theme;
  clearTimeout(turnTimer);
  turnTimer = setTimeout(() => delete root.dataset.turning, TURN_MS);
  listeners.forEach((listener) => listener());
}

// No choice made yet: change together with the device.
device.addEventListener('change', () => {
  if (!picked) showTheme(device.matches ? 'dark' : 'light');
});

function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  picked = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore: the choice just won't be remembered
  }
  showTheme(next);
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export default function useTheme() {
  return { theme: useSyncExternalStore(subscribe, getTheme), toggleTheme };
}
