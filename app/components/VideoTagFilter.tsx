'use client';

import { useLanguage } from './LanguageContext';

export const AVAILABLE_TAGS = ['all', 'first', 'fll', 'ftc', 'frc'] as const;
export type VideoTag = typeof AVAILABLE_TAGS[number];

interface VideoTagFilterProps {
  value: VideoTag;
  onChange: (value: VideoTag) => void;
  className?: string;
}

export default function VideoTagFilter({ value, onChange, className = '' }: VideoTagFilterProps) {
  const { t } = useLanguage();
  return (
    <div role="group" aria-labelledby="video-tag-label" className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span id="video-tag-label" className="text-sm font-medium text-text-muted">
        {t('videos.tagFilterLabel')}
      </span>
      <div className="flex flex-wrap gap-1.5 sm:gap-2" id="video-tag-filter">
        {AVAILABLE_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={value === tag}
            onClick={() => onChange(tag)}
            className={`min-h-9 px-2.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
              value === tag
                ? 'bg-primary text-white shadow-sm'
                : 'bg-white text-text-muted border border-border hover:text-primary hover:border-primary/30'
            }`}
          >
            {tag === 'all' ? t('videos.allPrograms') : tag.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
