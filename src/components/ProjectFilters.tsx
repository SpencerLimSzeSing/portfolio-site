import React from 'react';

export interface TagGroup {
  categoryId: string;
  label: string;
  count: number;
  tags: string[];
}

interface ProjectFiltersProps {
  totalProjectsCount: number;
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  tagGroups: TagGroup[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearTags: () => void;
  totalMatching: number;
}

const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  totalProjectsCount,
  activeCategory,
  onSelectCategory,
  tagGroups,
  selectedTags,
  onToggleTag,
  onClearTags,
  totalMatching,
}) => {
  const isAll = activeCategory === 'ALL';

  const renderChip = (tag: string) => {
    const isSelected = selectedTags.some(
      (t) => t.toLowerCase() === tag.toLowerCase()
    );
    return (
      <button
        key={tag}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleTag(tag);
        }}
        aria-pressed={isSelected}
        className={`px-3 py-1.5 rounded-lg text-[11px] font-bold tracking-wide transition-all duration-200 ${
          isSelected
            ? 'bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-white border border-transparent shadow-md shadow-purple-500/20'
            : 'bg-white/[0.04] text-gray-300 border border-white/10 hover:border-[#8B5CF6]/50 hover:text-white hover:bg-white/10'
        }`}
      >
        {tag}
      </button>
    );
  };

  return (
    <div className="pt-4 border-t border-white/10 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[11px] font-black uppercase tracking-[0.25em] text-gray-400">
            Filter by Tools and Skills
          </p>

          <button
            type="button"
            onClick={() => onSelectCategory('ALL')}
            aria-pressed={isAll}
            className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-lg transition-all cursor-pointer border ${
              isAll
                ? 'bg-[#06B6D4]/20 text-[#67E8F9] border-[#06B6D4]/50 shadow-sm shadow-[#06B6D4]/15'
                : 'bg-white/5 text-gray-400 border-white/10 hover:text-[#67E8F9] hover:border-[#06B6D4]/40 hover:bg-[#06B6D4]/10'
            }`}
          >
            <span>All</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                isAll
                  ? 'bg-[#06B6D4]/25 text-[#67E8F9]'
                  : 'bg-white/5 text-gray-400'
              }`}
            >
              {totalProjectsCount}
            </span>
          </button>

          {selectedTags.length > 0 && (
            <span className="text-[11px] font-semibold text-[#67E8F9] bg-[#06B6D4]/10 border border-[#06B6D4]/25 px-2.5 py-0.5 rounded-full">
              {selectedTags.length} active · {totalMatching}{' '}
              {totalMatching === 1 ? 'project' : 'projects'}
            </span>
          )}
        </div>

        {selectedTags.length > 0 && (
          <button
            type="button"
            onClick={onClearTags}
            className="text-[11px] font-bold uppercase tracking-wider text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 px-3 py-1 rounded-lg transition-all flex items-center gap-1.5"
          >
            <i className="fas fa-times text-[10px]"></i>
            Clear Filters
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {tagGroups.map((group) => {
          const isCategoryActive = activeCategory === group.categoryId;
          const toggleCategory = () =>
            onSelectCategory(isCategoryActive ? 'ALL' : group.categoryId);

          return (
            <div
              key={group.categoryId}
              role="button"
              tabIndex={0}
              aria-pressed={isCategoryActive}
              onClick={toggleCategory}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCategory();
                }
              }}
              className={`rounded-2xl px-4 py-3 transition-all duration-300 border cursor-pointer text-left flex flex-col sm:flex-row sm:items-start gap-2.5 sm:gap-3 ${
                isCategoryActive
                  ? 'bg-[#06B6D4]/[0.06] border-[#06B6D4]/50 shadow-lg shadow-[#06B6D4]/10'
                  : isAll
                  ? 'bg-white/[0.02] border-white/5 hover:border-[#06B6D4]/30 hover:bg-white/[0.035]'
                  : 'bg-white/[0.015] border-white/5 opacity-70 hover:opacity-100 hover:border-[#06B6D4]/25'
              }`}
            >
              <span
                className={`inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.18em] px-2.5 py-1.5 rounded-lg transition-all border shrink-0 self-start ${
                  isCategoryActive
                    ? 'bg-[#06B6D4]/25 text-[#67E8F9] border-[#06B6D4]/60 shadow-sm shadow-[#06B6D4]/20'
                    : 'text-[#67E8F9]/90 border-transparent'
                }`}
              >
                <span>{group.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none ${
                    isCategoryActive
                      ? 'bg-[#06B6D4]/30 text-white'
                      : 'bg-[#06B6D4]/15 text-[#67E8F9]'
                  }`}
                >
                  {group.count}
                </span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {group.tags.map(renderChip)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectFilters;
