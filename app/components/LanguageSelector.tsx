'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getCourseById } from '@/lib/courses';
import { getLanguageInfo, LANGUAGES, type SupportedLanguage } from '@/lib/i18n/config';
import { useLanguage } from './LanguageContext';

export default function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = getLanguageInfo(language);

  function selectLanguage(code: SupportedLanguage) {
    setLanguage(code);
    setOpen(false);
    trigger.current?.focus();

    // Only an explicit header choice should override a video language chosen in the catalog.
    const url = new URL(window.location.href);
    const detail = url.pathname.match(/^\/(courses|tests)\/(\d+)\/?$/);
    if (!detail) return;
    if (!getCourseById(detail[2], code)) {
      router.replace(`/${detail[1]}`);
      return;
    }
    url.searchParams.set('contentLang', code);
    router.replace(url.pathname + url.search + url.hash, { scroll: false });
  }

  useEffect(() => {
    if (!open) return;
    ref.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus();
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
        }
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
          event.preventDefault();
          if (!open) return setOpen(true);
          const options = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="option"]'));
          const index = options.indexOf(document.activeElement as HTMLButtonElement);
          const delta = event.key === 'ArrowUp' ? -1 : 1;
          options[(index + delta + options.length) % options.length]?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 rounded-full border border-border bg-surface-cream p-1 text-sm font-medium transition-colors hover:border-primary/30"
        aria-label={t('language.select')}
        aria-haspopup="listbox"
        aria-expanded={open}
        id="language-selector-btn"
      >
        <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold uppercase text-white flex items-center gap-1">
          <span>{current.flag}</span>
          <span>{current.code}</span>
        </span>
        <svg
          className={`w-3.5 h-3.5 mx-1 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute end-0 top-full mt-2 w-52 max-w-[calc(100vw-5rem)] rounded-xl border border-border bg-white shadow-xl z-50 py-1 max-h-[min(20rem,calc(100dvh-5rem))] overflow-y-auto"
          role="listbox"
          aria-labelledby="language-selector-btn"
        >
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              lang={lang.code}
              role="option"
              tabIndex={-1}
              aria-selected={lang.code === language}
              onClick={() => selectLanguage(lang.code)}
              className={`w-full text-left px-3 py-2 flex items-center gap-2.5 text-sm transition-colors ${
                lang.code === language
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-text-body hover:bg-surface-cream'
              }`}
            >
              <span className="text-base leading-none">{lang.flag}</span>
              <span>{lang.name}</span>
              {lang.code === language && (
                <svg className="w-4 h-4 ml-auto text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
