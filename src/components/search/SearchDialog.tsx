import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import { ArrowUpRight, CornerDownLeft, FileText, History, Layers, Link2, Newspaper, Search, SquareArrowOutUpRight, type LucideIcon } from 'lucide-react';
import { normalize, scoreItem, useSearchIndex, type SearchGroup, type SearchItem } from '@/lib/search-index';
import { useSearchStore } from '@/stores/search.store';
import { useRecentStore } from '@/stores/recent.store';

const GROUPS: { key: SearchGroup; label: string; Icon: LucideIcon }[] = [
  { key: 'services', label: 'SEARCH.GROUP_SERVICES', Icon: Layers },
  { key: 'pages', label: 'SEARCH.GROUP_PAGES', Icon: FileText },
  { key: 'links', label: 'SEARCH.GROUP_LINKS', Icon: Link2 },
  { key: 'documents', label: 'SEARCH.GROUP_DOCUMENTS', Icon: FileText },
  { key: 'news', label: 'SEARCH.GROUP_NEWS', Icon: Newspaper },
];

const MAX_PER_GROUP = 6;

/** Ochiq bo'lmasa ham Ctrl+K / Cmd+K va "/" tugmalarini tinglaydi */
export function useSearchHotkeys() {
  const setOpen = useSearchStore((s) => s.setOpen);
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target?.closest('input, textarea, select, [contenteditable="true"]');
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(true);
      } else if (e.key === '/' && !typing) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);
}

/** Sayt bo'ylab qidiruv oynasi (MainLayout'da bir marta joylanadi) */
export function SearchDialog() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { open, setOpen } = useSearchStore();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const index = useSearchIndex(open);
  const recent = useRecentStore((s) => s.pages);
  const clearRecent = useRecentStore((s) => s.clear);

  const grouped = useMemo(() => {
    const words = normalize(query).split(' ').filter(Boolean);
    // Bo'sh so'rov: "Yaqinda ko'rilganlar"
    if (!words.length) {
      if (!recent.length) return [];
      const items: SearchItem[] = recent.map((p) => ({
        id: `r:${p.path}`,
        group: 'pages',
        title: p.title,
        subtitle: p.path,
        href: p.path,
      }));
      return [{ key: 'recent' as const, label: 'SEARCH.RECENT', Icon: History, items }];
    }
    const scored = index
      .map((item) => ({ item, score: scoreItem(item, words) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score);
    return GROUPS.map((g) => ({
      ...g,
      items: scored
        .filter((r) => r.item.group === g.key)
        .slice(0, MAX_PER_GROUP)
        .map((r) => r.item),
    })).filter((g) => g.items.length);
  }, [index, query, recent]);

  const flat = useMemo(() => grouped.flatMap((g) => g.items), [grouped]);

  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  // Klaviatura bilan tanlangan natija ko'rinib tursin
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const go = (item: SearchItem) => {
    setOpen(false);
    if (item.external) window.open(item.href, '_blank', 'noopener,noreferrer');
    else navigate(item.href);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!flat.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % flat.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + flat.length) % flat.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const item = flat[active];
      if (item) go(item);
    }
  };

  let counter = -1;

  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      footer={null}
      closable={false}
      width={680}
      style={{ top: 72 }}
      afterOpenChange={(visible) => visible && inputRef.current?.focus()}
      styles={{ container: { padding: 0, overflow: 'hidden' }, body: { padding: 0 } }}
      destroyOnHidden
    >
      <div className="flex items-center gap-3 border-b border-line px-5">
        <Search className="size-5 shrink-0 text-tilla-500" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={t('SEARCH.PLACEHOLDER')}
          aria-label={t('SEARCH.TITLE')}
          role="combobox"
          aria-expanded={flat.length > 0}
          aria-controls="site-search-results"
          aria-activedescendant={flat.length ? `search-opt-${active}` : undefined}
          className="h-16 flex-1 bg-transparent text-lg text-ink outline-none placeholder:text-muted"
        />
        <kbd className="hidden rounded border border-line px-1.5 py-0.5 font-sans text-xs text-muted sm:block">Esc</kbd>
      </div>

      <div ref={listRef} id="site-search-results" role="listbox" className="max-h-[60vh] overflow-y-auto p-2">
        {!query.trim() && !recent.length && <p className="px-4 py-10 text-center text-sm text-muted">{t('SEARCH.HINT')}</p>}
        {query.trim() && !flat.length && <p className="px-4 py-10 text-center text-sm text-muted">{t('SEARCH.EMPTY', { query: query.trim() })}</p>}

        {grouped.map((group) => (
          <div key={group.key} className="mb-2">
            <div className="flex items-center justify-between px-3 pt-3 pb-1.5">
              <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-tilla-600 uppercase dark:text-tilla-300">{t(group.label)}</p>
              {group.key === 'recent' && (
                <button type="button" onClick={clearRecent} className="text-xs text-muted transition hover:text-brand-700 dark:hover:text-brand-300">
                  {t('SEARCH.CLEAR_RECENT')}
                </button>
              )}
            </div>
            {group.items.map((item) => {
              counter += 1;
              const i = counter;
              const selected = i === active;
              return (
                <button
                  key={item.id}
                  id={`search-opt-${i}`}
                  data-index={i}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => setActive(i)}
                  onClick={() => go(item)}
                  className={`flex w-full items-center gap-3 rounded-lg border-l-[3px] px-3 py-2.5 text-left transition ${
                    selected ? 'border-tilla-400 bg-surface-2' : 'border-transparent'
                  }`}
                >
                  <group.Icon className={`size-4 shrink-0 ${selected ? 'text-brand-700 dark:text-brand-300' : 'text-muted'}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-ink">{item.title}</span>
                    {item.subtitle && <span className="block truncate text-xs text-muted">{item.subtitle}</span>}
                  </span>
                  {item.external ? (
                    <SquareArrowOutUpRight className="size-3.5 shrink-0 text-muted" />
                  ) : selected ? (
                    <CornerDownLeft className="size-3.5 shrink-0 text-tilla-500" />
                  ) : (
                    <ArrowUpRight className="size-3.5 shrink-0 text-transparent" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex items-center gap-4 border-t border-line bg-surface-2/60 px-5 py-2.5 text-xs text-muted">
        <span>
          <kbd className="font-sans">↑ ↓</kbd> {t('SEARCH.NAVIGATE')}
        </span>
        <span>
          <kbd className="font-sans">Enter</kbd> {t('SEARCH.OPEN')}
        </span>
        <span className="ml-auto hidden sm:inline">
          <kbd className="font-sans">Ctrl K</kbd>
        </span>
      </div>
    </Modal>
  );
}

/** Header'dagi qidiruv tugmasi */
export function SearchButton({ className = '' }: { className?: string }) {
  const { t } = useTranslation();
  const setOpen = useSearchStore((s) => s.setOpen);
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={t('SEARCH.TITLE')}
      title={`${t('SEARCH.TITLE')} (Ctrl+K)`}
      className={`grid size-11 place-items-center rounded-lg border border-line bg-surface text-ink transition hover:border-tilla-400 hover:text-brand-700 dark:hover:text-brand-300 ${className}`}
    >
      <Search className="size-5" />
    </button>
  );
}
