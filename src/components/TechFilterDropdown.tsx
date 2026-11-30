import React, { useEffect, useRef, useState } from 'react';

export interface TechTagGroup {
  title: string;
  tags: string[];
}

interface TechFilterDropdownProps {
  groups: TechTagGroup[];
  totalUniqueTags: number;
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClearAll: () => void;
}

const TechFilterDropdown: React.FC<TechFilterDropdownProps> = ({
  groups,
  totalUniqueTags,
  selectedTags,
  onToggleTag,
  onClearAll,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const isTagSelected = (tag: string) =>
    selectedTags.some((selected) => selected.toLowerCase() === tag.toLowerCase());

  return (
    <div ref={containerRef} className="relative w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`w-full sm:w-auto flex items-center justify-between gap-3 px-5 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest border transition-all duration-300 ${
          isOpen || selectedTags.length > 0
            ? 'bg-[#8B5CF6]/15 text-white border-[#8B5CF6]/60 shadow-lg shadow-purple-500/15'
            : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/25 hover:text-white'
        }`}
      >
        <span className="flex items-center gap-2.5">
          <i className="fas fa-sliders-h text-[#06B6D4]"></i>
          <span>Filter by Technology</span>
        </span>
        <span className="flex items-center gap-2">
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider ${
              selectedTags.length > 0
                ? 'bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-white'
                : 'bg-white/10 text-gray-300'
            }`}
          >
            {selectedTags.length > 0
              ? `${selectedTags.length} / ${totalUniqueTags}`
              : totalUniqueTags}
          </span>
          <i
            className={`fas fa-chevron-down text-[10px] text-gray-400 transition-transform duration-300 ${
              isOpen ? 'rotate-180 text-[#06B6D4]' : ''
            }`}
          ></i>
        </span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-multiselectable="true"
          aria-label="Filter by Technology"
          className="absolute left-0 lg:left-auto lg:right-0 mt-3 w-full sm:w-[390px] max-w-[calc(100vw-3rem)] z-50 rounded-2xl bg-[#0D1117]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_64px_rgba(0,0,0,0.85)] overflow-hidden"
        >
          {/* Header with count and Clear All */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/[0.03] border-b border-white/10">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
              {selectedTags.length > 0
                ? `${selectedTags.length} selected (all must match)`
                : `${totalUniqueTags} technologies available`}
            </span>
            <button
              type="button"
              onClick={onClearAll}
              disabled={selectedTags.length === 0}
              className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg transition-all ${
                selectedTags.length > 0
                  ? 'text-[#06B6D4] hover:text-white hover:bg-[#8B5CF6]/30 cursor-pointer'
                  : 'text-gray-600 cursor-not-allowed'
              }`}
            >
              Clear All
            </button>
          </div>

          {/* Scrollable Grouped Tags */}
          <div className="max-h-[380px] overflow-y-auto p-4 space-y-5">
            {groups.map((group) => (
              <div key={group.title} className="space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-[0.22em] text-[#22D3EE]">
                    {group.title}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500">
                    {group.tags.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-1 pt-0.5">
                  {group.tags.map((tag) => {
                    const checked = isTagSelected(tag);
                    return (
                      <button
                        key={`${group.title}-${tag}`}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleTag(tag)}
                        className={`group/item w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition-all duration-200 ${
                          checked
                            ? 'bg-[#8B5CF6]/20 border-[#8B5CF6]/50 text-white'
                            : 'bg-transparent border-transparent text-gray-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                              checked
                                ? 'bg-gradient-to-br from-[#06B6D4] to-[#8B5CF6] border-transparent text-white shadow-sm shadow-purple-500/30'
                                : 'border-white/25 bg-white/5 group-hover/item:border-[#8B5CF6]/60'
                            }`}
                          >
                            {checked && <i className="fas fa-check text-[9px]"></i>}
                          </span>
                          <span className="text-xs font-semibold tracking-wide">
                            {tag}
                          </span>
                        </span>
                        {checked && (
                          <span className="text-[9px] font-black uppercase tracking-widest text-[#22D3EE]">
                            Active
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TechFilterDropdown;
