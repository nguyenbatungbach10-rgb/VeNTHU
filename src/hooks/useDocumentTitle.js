// Sets the text in the browser tab, e.g. "Elena Hsu · VeNTHU". It also shows in bookmarks,
// in the browser history and when a link is shared. Without a title: the default from index.html.
// Owner: Thinh
import { useEffect } from 'react';
import { SITE_NAME } from '../config';

const DEFAULT_TITLE = typeof document === 'undefined' ? SITE_NAME : document.title;

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : DEFAULT_TITLE;
  }, [title]);
}
