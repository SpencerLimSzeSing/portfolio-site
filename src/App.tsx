
import React, { useMemo, useState } from 'react';
import { PROJECTS, SKILL_GROUPS, EXPERIENCES, EDUCATION, CERTIFICATIONS } from './constants';
import { Project } from './types';
import ProjectCard from './components/ProjectCard';
import ProjectFilters, { TagGroup } from './components/ProjectFilters';
import profileImg from './DSC02818.jpg'; 

const TECH_GROUP_DEFINITIONS = [
  { categoryId: 'DATA VISUALIZATION', label: 'Data Visualization & Analytics' },
  { categoryId: 'MACHINE LEARNING', label: 'Machine Learning' },
  { categoryId: 'DEEP LEARNING', label: 'Deep Learning' },
  { categoryId: 'DATA ENGINEERING', label: 'Data Engineering' },
];

const PREFERRED_CANONICAL_TAGS: Record<string, string> = {
  'scikit-learn': 'Scikit-learn',
};

const EXCLUDED_FILTER_TAGS = new Set([
  'climate analytics',
  'e-commerce analytics',
  'crop yield',
  'bash',
  'montage',
  'scientific computing',
  'business intelligence',
  'data modeling',
  'gcp',
  'stacking',
  'linear regression',
  'logistic regression',
  'random forest',
  'naive bayes',
  'dax',
  'power query',
]);

const TAG_GROUP_OVERRIDE: Record<string, string> = {
  eda: 'DATA VISUALIZATION',
  streamlit: 'DATA VISUALIZATION',
  'tf-idf': 'DATA VISUALIZATION',
  'google bigquery': 'MACHINE LEARNING',
};

const CATEGORY_TAG_ORDER: Record<string, string[]> = {
  'DATA VISUALIZATION': [
    'looker studio',
    'power bi',
    'streamlit',
    'eda',
    'tf-idf',
    'sql',
  ],
  'MACHINE LEARNING': [
    'python',
    'r',
    'google bigquery',
    'scikit-learn',
    'nlp',
  ],
};

const TAG_FILTER_EXTRA_PROJECT_IDS: Record<string, Set<string>> = {
  'scikit-learn': new Set(['revenue-prediction']),
};

const LINKABLE_ABOUT_GROUPS = new Set([
  'Data Analytics',
  'Programming & Data',
  'Tool',
  'Machine Learning & Predictive Analytics',
  'Business Skills',
]);

const SKILL_TO_PROJECT_FILTER: Record<
  string,
  { category: string; tags: string[] }
> = {
  // Data Analytics
  'Statistical Analysis': { category: 'ALL', tags: ['EDA'] },
  'KPI Development & Reporting': {
    category: 'DATA VISUALIZATION',
    tags: ['Power BI'],
  },
  'Data Modeling': { category: 'DATA VISUALIZATION', tags: ['Power BI'] },
  'Data Storytelling & Dashboarding': {
    category: 'DATA VISUALIZATION',
    tags: [],
  },
  'ETL / ELT': {
    category: 'ALL',
    tags: ['SQL', 'Workflow Automation'],
  },
  // Programming & Data
  Python: { category: 'ALL', tags: ['Python'] },
  SQL: { category: 'ALL', tags: ['SQL'] },
  R: { category: 'ALL', tags: ['R'] },
  DAX: { category: 'DATA VISUALIZATION', tags: ['Power BI'] },
  'Power Query': { category: 'DATA VISUALIZATION', tags: ['Power BI'] },
  // Tool
  'Power BI': { category: 'ALL', tags: ['Power BI'] },
  'Data Studio': { category: 'ALL', tags: ['Looker Studio'] },
  'Looker Studio': { category: 'ALL', tags: ['Looker Studio'] },
  Streamlit: { category: 'ALL', tags: ['Streamlit'] },
  'Google Cloud Platform (GCP)': {
    category: 'ALL',
    tags: ['Google BigQuery'],
  },
  'Google BigQuery': { category: 'ALL', tags: ['Google BigQuery'] },
  AWS: { category: 'ALL', tags: ['Workflow Automation'] },
  // Machine Learning & Predictive Analytics
  'Predictive Modeling': {
    category: 'ALL',
    tags: ['Scikit-learn', 'ANN'],
  },
  'Feature Engineering': { category: 'ALL', tags: ['TF-IDF', 'EDA'] },
  'Regression Analysis': {
    category: 'ALL',
    tags: ['Linear Regression', 'Logistic Regression'],
  },
  'Ensemble Learning': { category: 'ALL', tags: ['Ensemble Learning'] },
  ANN: { category: 'ALL', tags: ['ANN'] },
  'Scikit-learn': { category: 'ALL', tags: ['Scikit-learn'] },
  TensorFlow: { category: 'ALL', tags: ['TensorFlow'] },
  Keras: { category: 'ALL', tags: ['Keras'] },
  // Business Skills
  'Data Storytelling & Reporting': {
    category: 'DATA VISUALIZATION',
    tags: [],
  },
};

const normalizeTagKey = (tag: string) => tag.trim().toLowerCase();

const getCanonicalTagLabel = (tag: string) => {
  const key = normalizeTagKey(tag);
  return PREFERRED_CANONICAL_TAGS[key] ?? tag;
};

const projectMatchesTag = (project: Project, selectedTag: string): boolean => {
  const key = normalizeTagKey(selectedTag);
  if (project.tags.some((t) => normalizeTagKey(t) === key)) return true;
  return TAG_FILTER_EXTRA_PROJECT_IDS[key]?.has(project.id) ?? false;
};

const getUniqueTagsForCategory = (categoryId: string): string[] => {
  const categoryProjects = PROJECTS.filter((p) => p.category === categoryId);
  const tagMap = new Map<string, string>();

  categoryProjects.forEach((project) => {
    project.tags.forEach((rawTag) => {
      const key = normalizeTagKey(rawTag);
      if (EXCLUDED_FILTER_TAGS.has(key)) return;
      if (!tagMap.has(key)) {
        tagMap.set(key, getCanonicalTagLabel(rawTag));
      }
    });
  });

  return Array.from(tagMap.values()).sort((a, b) =>
    a.localeCompare(b, undefined, { sensitivity: 'base' })
  );
};

const getAllTagGroups = (): TagGroup[] => {
  const groupTagsMap = new Map<string, Map<string, string>>(
    TECH_GROUP_DEFINITIONS.map((g) => [g.categoryId, new Map<string, string>()])
  );
  const seenAcrossGroups = new Set<string>();

  TECH_GROUP_DEFINITIONS.forEach((group) => {
    getUniqueTagsForCategory(group.categoryId).forEach((tag) => {
      const key = normalizeTagKey(tag);
      if (seenAcrossGroups.has(key)) return;
      seenAcrossGroups.add(key);

      const targetCategoryId = TAG_GROUP_OVERRIDE[key] ?? group.categoryId;
      const targetMap = groupTagsMap.get(targetCategoryId);
      if (targetMap && !targetMap.has(key)) {
        targetMap.set(key, tag);
      }
    });
  });

  return TECH_GROUP_DEFINITIONS.map((group) => {
    const rawTags = Array.from(
      groupTagsMap.get(group.categoryId)?.values() ?? []
    );
    const customOrder = CATEGORY_TAG_ORDER[group.categoryId];
    const tags = customOrder
      ? rawTags.sort((a, b) => {
          const idxA = customOrder.indexOf(normalizeTagKey(a));
          const idxB = customOrder.indexOf(normalizeTagKey(b));
          const orderA = idxA === -1 ? Number.MAX_SAFE_INTEGER : idxA;
          const orderB = idxB === -1 ? Number.MAX_SAFE_INTEGER : idxB;
          return orderA !== orderB
            ? orderA - orderB
            : a.localeCompare(b, undefined, { sensitivity: 'base' });
        })
      : rawTags.sort((a, b) =>
          a.localeCompare(b, undefined, { sensitivity: 'base' })
        );
    const count = PROJECTS.filter((p) => p.category === group.categoryId).length;
    return {
      categoryId: group.categoryId,
      label: group.label,
      count,
      tags,
    };
  }).filter((group) => group.tags.length > 0);
};

const METRIC_HIGHLIGHT_REGEX =
  /(RM\d+[kKmMbB]?|\d+\+?(?:%|\s+(?:daily\s+content\s+pieces|samples\s+daily|Life\s+Science\s+products))|from\s+\d+\s+weeks\s+to\s+\d+\s+weeks|zero\s+critical\s+errors)/gi;

const renderMetricText = (text: string) => {
  const parts = text.split(METRIC_HIGHLIGHT_REGEX);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-bold text-white">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
};

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [expandedExpIndex, setExpandedExpIndex] = useState<number | null>(null);
  const [filter, setFilter] = useState('ALL');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const tagGroups = useMemo(() => getAllTagGroups(), []);

  const handleSelectCategory = (categoryId: string) => {
    setFilter(categoryId);
    if (categoryId === 'ALL') return;

    const categoryProjects = PROJECTS.filter((p) => p.category === categoryId);
    setSelectedTags((prev) =>
      prev.filter((tag) => categoryProjects.some((p) => projectMatchesTag(p, tag)))
    );
  };

  const handleToggleTag = (tag: string) => {
    const targetKey = normalizeTagKey(tag);
    const isCurrentlySelected = selectedTags.some(
      (t) => normalizeTagKey(t) === targetKey
    );

    if (!isCurrentlySelected && filter !== 'ALL') {
      const activeCategoryHasTag = PROJECTS.some(
        (p) => p.category === filter && projectMatchesTag(p, tag)
      );
      if (!activeCategoryHasTag) {
        setFilter('ALL');
      }
    }

    setSelectedTags((prev) => {
      const exists = prev.some((t) => normalizeTagKey(t) === targetKey);
      return exists
        ? prev.filter((t) => normalizeTagKey(t) !== targetKey)
        : [...prev, tag];
    });
  };

  const handleClearTags = () => {
    setSelectedTags([]);
  };

  const handleAboutSkillClick = (skill: string) => {
    const mapping = SKILL_TO_PROJECT_FILTER[skill];
    if (!mapping) return;
    setFilter(mapping.category);
    setSelectedTags(mapping.tags);
    document
      .getElementById('portfolio')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredProjects = useMemo(() => {
    const byCategory =
      filter === 'ALL'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter);

    if (selectedTags.length === 0) return byCategory;

    return byCategory.filter((project) =>
      selectedTags.some((selected) => projectMatchesTag(project, selected))
    );
  }, [filter, selectedTags]);
    
    const handleCopyEmail = () => {
    const email = "szesinglim@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="relative w-full overflow-x-hidden bg-[#0D1117] text-[#F0F6FC]">
      {/* AMBIENT BACKGROUND DECORATION */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-15%] left-[-15%] w-[60%] h-[60%] bg-aurora-1 animate-float blur-[140px] opacity-60"></div>
        <div className="absolute bottom-[-15%] right-[-15%] w-[60%] h-[60%] bg-aurora-2 animate-float blur-[140px] [animation-delay:5s] opacity-50"></div>
        <div className="absolute top-[20%] right-[5%] w-[45%] h-[45%] bg-aurora-3 animate-float blur-[120px] [animation-delay:10s] opacity-40"></div>
      </div>

      {/* FIXED NAVIGATION BAR */}
      <nav className="fixed top-0 left-0 z-50 w-full bg-[#0D1117]/40 backdrop-blur-2xl border-b border-white/5 px-6 py-4">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#06B6D4] via-[#8B5CF6] to-[#EC4899] rounded-xl flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
              <i className="fas fa-cube"></i>
            </div>
            <span className="font-extrabold text-xl tracking-tighter text-white">
              SPENCER <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6]">| PORTFOLIO</span>
            </span>
          </div>
          <div className="hidden md:flex gap-10 text-[12px] font-black uppercase tracking-[0.25em] text-gray-400">
            <a href="#" className="hover:text-white hover:scale-110 transition-all">Home</a>
            <a href="#about" className="hover:text-white hover:scale-110 transition-all">About Me</a>
            <a href="#portfolio" className="hover:text-white hover:scale-110 transition-all">Portfolio</a>
          </div>
          <a 
            href="#contact" 
            className="bg-white text-[#0D1117] px-8 py-3 rounded-full text-[12px] font-black uppercase tracking-widest hover:scale-110 active:scale-95 transition-all text-center inline-block shadow-xl shadow-white/5"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* SECTION 1: HERO */}
      <section className="relative min-h-[95vh] pt-24 flex flex-col items-center justify-center overflow-hidden">
        <div className="max-w-[1600px] w-full mx-auto px-6 lg:px-12 z-10 flex flex-col md:flex-row items-center gap-20 py-20">
          <div className="flex-1 relative animate-reveal [animation-delay:300ms] flex justify-center order-2 md:order-1">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[85%] bg-gradient-to-r from-[#06B6D4]/15 via-[#8B5CF6]/15 to-[#EC4899]/15 rounded-[5rem] -rotate-6 blur-3xl z-0"></div>
            <div className="relative z-10 p-5 bg-white/5 backdrop-blur-md rounded-[5rem] shadow-2xl border border-white/10 max-w-sm hover:rotate-3 transition-transform duration-700">
              <img 
                src={profileImg}
                className="rounded-[4.5rem] grayscale-[0.1] contrast-[1.1] hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
          <div className="flex-1 space-y-10 animate-reveal order-1 md:order-2">
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-full px-6 py-3">
              <span className="w-3 h-3 rounded-full bg-[#06B6D4] animate-pulse shadow-[0_0_15px_#06B6D4]"></span>
              <span className="text-[12px] font-black text-gray-200 uppercase tracking-[0.3em]">Open to Work</span>
            </div>
            <h1 className="text-7xl lg:text-9xl font-extrabold text-white leading-[0.9] tracking-tighter">
              Spencer <br /> 
              <span className="text-gradient">Lim Sze Sing</span>
            </h1>
            <p className="text-gray-300 text-lg lg:text-2xl max-w-2xl leading-relaxed font-medium">
              Translating business requirements into data-driven insights and scalable solutions.
            </p>
            <div className="flex flex-wrap gap-6 pt-6">
              <a href="#contact" className="bg-gradient-to-r from-[#06B6D4] via-[#8B5CF6] to-[#EC4899] text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-purple-500/40 hover:translate-y-[-6px] hover:shadow-purple-500/60 transition-all">
                Let's Collaborate
              </a>
              <a href="#portfolio" className="border border-white/15 bg-white/5 backdrop-blur-xl text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/10 hover:translate-y-[-4px] transition-all">
                Explore Work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT */}
      <section id="about" className="relative z-10 bg-[#050608]/90 backdrop-blur-3xl py-40 px-10 lg:px-12 border-y border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-28 space-y-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] to-[#EC4899] text-[12px] font-black uppercase tracking-[0.6em]">ABOUT ME</span>
            <h2 className="text-6xl lg:text-8xl font-extrabold text-white tracking-tight">
              Data is the bridge to clarity
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-[45%] bg-[#0D1117] rounded-[5rem] border border-white/10 p-14 lg:p-20 relative overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#06B6D4]/10 blur-[100px] group-hover:bg-[#8B5CF6]/15 transition-colors duration-1000"></div>
              <div className="flex items-center gap-6 mb-14">
                <div className="w-16 h-16 bg-gradient-to-br from-[#06B6D4] via-[#8B5CF6] to-[#EC4899] rounded-2xl flex items-center justify-center text-white text-3xl shadow-xl">
                  <i className="fas fa-user-graduate"></i>
                </div>
                <h3 className="text-4xl font-extrabold text-white">Background</h3>
              </div>

              <div className="space-y-10">
                <p className="text-gray-300 text-lg lg:text-xl leading-[1.8] font-medium text-justify">
                  My professional journey began in Research & Development and Life Sciences, where accuracy, analytical thinking and evidence-based decision-making were essential. This foundation led me to pursue a Master's in Data Science, where I developed practical skills in data analytics, statistical modeling and machine learning.
                </p>
                <p className="text-gray-300 text-lg lg:text-xl leading-[1.8] font-medium text-justify">
                  Today, I combine technical capabilities with business-oriented problem-solving. Working with Python, SQL, Power BI and cloud platforms, I transform raw data into meaningful insights, interactive dashboards and actionable recommendations.
                </p>
                <p className="text-gray-300 text-lg lg:text-xl leading-[1.8] font-medium text-justify">
                  I am particularly interested in using data to solve business problems, improve operational efficiency and support better decision-making. I believe effective analytics goes beyond building models — it is about understanding the problem, communicating insights and creating measurable value.
                </p>
              </div>

              <div className="pt-14 mt-14 border-t border-white/10">
                <p className="text-[12px] font-black text-gray-500 uppercase tracking-widest mb-4">Core Domain</p>
                <p className="text-[#06B6D4] text-xl font-bold tracking-tight">
                  Operational Analytics · Business Intelligence · Predictive Analytics · Operational Excellence · Process Improvement · Machine Learning
                </p>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
              {SKILL_GROUPS.map((group, idx) => {
                const renderCard = (
                  card: { title: string; icon: string; skills: string[] },
                  stackRole?: 'top' | 'bottom'
                ) => (
                  <div
                    className={`glass-card transition-all duration-700 group relative overflow-hidden flex flex-col items-start justify-start text-left ${
                      stackRole === 'top'
                        ? 'rounded-[2.25rem] px-7 py-6'
                        : stackRole === 'bottom'
                        ? 'rounded-[2.5rem] p-8 flex-1'
                        : 'rounded-[3.5rem] p-10 h-full'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div
                      className={`flex items-center gap-4 relative z-10 w-full ${
                        stackRole === 'top'
                          ? 'mb-4'
                          : stackRole === 'bottom'
                          ? 'mb-5'
                          : 'mb-8'
                      }`}
                    >
                      <div className="text-[#06B6D4] text-2xl group-hover:text-[#EC4899] group-hover:scale-110 transition-all duration-500 shrink-0">
                        <i className={card.icon}></i>
                      </div>
                      <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] leading-snug text-left">{card.title}</h4>
                    </div>
                    <div className="flex flex-wrap justify-start items-start gap-2.5 relative z-10 w-full">
                      {card.skills.map((skill) => {
                        const isLinkable =
                          LINKABLE_ABOUT_GROUPS.has(card.title) &&
                          Boolean(SKILL_TO_PROJECT_FILTER[skill]);

                        if (isLinkable) {
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleAboutSkillClick(skill)}
                              title={`Filter projects by ${skill}`}
                              className="text-[11px] font-black bg-white/5 text-gray-200 border border-white/10 px-3.5 py-2 rounded-2xl uppercase tracking-wider hover:text-white hover:bg-gradient-to-r hover:from-[#06B6D4]/25 hover:to-[#8B5CF6]/30 hover:border-[#06B6D4]/60 hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2 text-left leading-snug max-w-full"
                            >
                              <span>{skill}</span>
                              <i className="fas fa-arrow-up-right-from-square text-[9px] text-[#06B6D4] shrink-0"></i>
                            </button>
                          );
                        }

                        return (
                          <span
                            key={skill}
                            className="text-[11px] font-black bg-white/5 text-gray-300 border border-white/5 px-3.5 py-2 rounded-2xl uppercase tracking-wider hover:text-white hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6]/50 transition-all cursor-default text-left leading-snug max-w-full"
                          >
                            {skill}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                );

                if (group.subGroup) {
                  return (
                    <div key={idx} className="flex flex-col gap-5 h-full">
                      {renderCard(group, 'top')}
                      {renderCard(group.subGroup, 'bottom')}
                    </div>
                  );
                }

                return <React.Fragment key={idx}>{renderCard(group)}</React.Fragment>;
              })}
            </div>
          </div>
          
           <div className="flex justify-center mt-20">
            <button 
              onClick={() => {
                setExpandedExpIndex(null);
                setIsResumeOpen(true);
              }}
               className="bg-[#FBF9F7] text-[#0D1117] px-10 py-4 rounded-full font-black text-xs uppercase tracking-widest hover:scale-105 transition-all flex items-center gap-3"
            >
              Learn More About Me <i className="fas fa-arrow-right"></i>
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 3: PORTFOLIO */}
      <section id="portfolio" className="relative py-40 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="space-y-10 mb-16">
            <div className="space-y-4">
              <span className="text-[#EC4899] text-[12px] font-black uppercase tracking-[0.7em]">Case Studies</span>
              <h2 className="text-6xl lg:text-7xl font-extrabold text-white tracking-tight">Projects</h2>
              <p className="text-gray-400 text-xl font-medium">A selection of my recent work in Data Science.</p>
            </div>

            <ProjectFilters
              totalProjectsCount={PROJECTS.length}
              activeCategory={filter}
              onSelectCategory={handleSelectCategory}
              tagGroups={tagGroups}
              selectedTags={selectedTags}
              onToggleTag={handleToggleTag}
              onClearTags={handleClearTags}
              totalMatching={filteredProjects.length}
            />
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {filteredProjects.map(project => (
                <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-[2.5rem] p-12 text-center space-y-4">
              <p className="text-gray-300 text-lg font-semibold">
                No projects match all selected technology filters in this category.
              </p>
              <button
                type="button"
                onClick={handleClearTags}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-white hover:opacity-90 transition-opacity"
              >
                <i className="fas fa-times"></i> Clear Technology Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="relative bg-[#050608] py-40 border-t border-white/5 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-6 text-center space-y-20">
          <div className="space-y-6">
            <h2 className="text-7xl font-extrabold text-white tracking-tighter">Let's Connect.</h2>
            <p className="text-gray-400 text-2xl font-medium">:)</p>
          </div>
          <div className="flex justify-center gap-10">
            <div className="relative group">
              <button 
                onClick={handleCopyEmail}
                className="w-20 h-20 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] flex items-center justify-center text-white text-3xl hover:bg-[#06B6D4]/20 hover:border-[#06B6D4]/50 hover:translate-y-[-10px] hover:shadow-[0_20px_40px_rgba(6,182,212,0.3)] transition-all duration-500"
                title="Copy Email"
              >
                <i className="fas fa-envelope"></i>
              </button>
              {copied && (
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 bg-[#06B6D4] text-white text-[12px] font-bold px-6 py-3 rounded-2xl shadow-2xl whitespace-nowrap animate-bounce">
                  Email Copied!
                </div>
              )}
            </div>
            <a 
              href="https://www.linkedin.com/in/lim-sze-sing/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-20 h-20 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] flex items-center justify-center text-white text-3xl hover:bg-[#8B5CF6]/20 hover:border-[#8B5CF6]/50 hover:translate-y-[-10px] hover:shadow-[0_20px_40px_rgba(139,92,246,0.3)] transition-all duration-500"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a 
              href="https://github.com/SpencerLimSzeSing" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-20 h-20 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] flex items-center justify-center text-white text-3xl hover:bg-[#EC4899]/20 hover:border-[#EC4899]/50 hover:translate-y-[-10px] hover:shadow-[0_20px_40px_rgba(236,72,153,0.3)] transition-all duration-500"
            >              
              <i className="fab fa-github"></i>
            </a>
          </div>
          <p className="text-[12px] text-gray-600 font-bold uppercase tracking-[0.5em] pt-16">
            © 2026 Spencer Lim Sze Sing — All Rights Reserved
          </p>
        </div>
      </footer>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#050608]/90 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setSelectedProject(null)}>
          <div className="bg-[#0D1117] border border-white/10 rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative h-96">
              <img src={selectedProject.image} className="w-full h-full object-cover" />
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-8 right-8 w-12 h-12 bg-black/50 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-all"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-12 space-y-10">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-gradient text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">Case Study</span>
                  <h3 className="text-5xl font-extrabold text-white tracking-tight">{selectedProject.title}</h3>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-8 border-t border-white/10">
                <div className="md:col-span-2 space-y-10">
                  <div className="space-y-4">
                    <h4 className="text-lg font-extrabold text-white flex items-center gap-3">
                      <i className="fas fa-file-alt text-[#06B6D4]"></i> Abstract
                    </h4>
                    <p className="text-gray-400 text-lg leading-relaxed">{selectedProject.description}</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-lg font-extrabold text-white flex items-center gap-3">
                      <i className="fas fa-lightbulb text-[#EC4899]"></i> Key Takeaway
                    </h4>
                    <p className="text-gray-400 text-lg leading-relaxed">{selectedProject.detailedInsights}</p>
                  </div>
                </div>
                <div className="space-y-8">
                  <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem] space-y-6">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Stack & Tools</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-xl uppercase">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a href={selectedProject.repoUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] text-white py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest shadow-xl shadow-purple-500/40 transition-all hover:scale-105 text-center block">
                    View Repository
                  </a>
                  {selectedProject.streamlitUrl && (
                    <a href={selectedProject.streamlitUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-[#EC4899]/10 border border-[#EC4899]/30 text-[#EC4899] py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all hover:scale-105 hover:bg-[#EC4899]/20 hover:border-[#EC4899]/60 text-center block flex items-center justify-center gap-2">
                      <i className="fas fa-external-link-alt"></i> Streamlit
                    </a>
                  )}
                  {selectedProject.powerBiUrl && (
                    <a href={selectedProject.powerBiUrl} target="_blank" rel="noopener noreferrer" className="w-full bg-[#F2C811] border border-black text-black py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all hover:scale-105 hover:bg-black hover:text-[#F2C811] hover:border-[#F2C811] text-center flex items-center justify-center gap-2">
                      <i className="fas fa-external-link-alt"></i> Power BI
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RESUME MODAL */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#050608]/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={() => setIsResumeOpen(false)}>
          <div className="bg-[#0D1117] border border-white/10 rounded-[2.5rem] lg:rounded-[3rem] w-full max-w-7xl max-h-[90vh] lg:h-[85vh] overflow-y-auto lg:overflow-hidden shadow-2xl flex flex-col lg:flex-row" onClick={(e) => e.stopPropagation()}>
            <div className="lg:w-1/3 shrink-0 bg-white/5 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/10 lg:overflow-hidden flex flex-col justify-start">
              <h3 className="text-2xl font-black text-white mb-8">Spencer Lim Sze Sing</h3>
              <div className="mb-8">
                <h4 className="text-[10px] font-black text-[#06B6D4] uppercase tracking-widest mb-5">Education</h4>
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="mb-6 last:mb-0">
                    <p className="text-sm font-extrabold text-white leading-snug">{edu.degree}</p>
                    <p className="text-xs text-gray-300 font-bold mt-1">{edu.school}</p>
                    <p className="text-[11px] text-gray-400 mt-1">{edu.year}</p>
                    <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">{edu.details}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-[10px] font-black text-[#06B6D4] uppercase tracking-widest mb-5">Certifications</h4>
                <ul className="space-y-3">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <li key={idx} className="text-xs text-gray-200 font-semibold leading-relaxed flex items-start gap-2">
                      <span className="text-[#06B6D4] shrink-0">•</span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex-1 min-h-0 flex flex-col lg:overflow-hidden">
              <div className="px-8 lg:px-12 pt-8 lg:pt-10 pb-6 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
                <div>
                  <span className="text-[10px] font-black text-[#8B5CF6] uppercase tracking-[0.25em] block mb-1">Career Timeline</span>
                  <h3 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight">Professional Experience</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(false)}
                  aria-label="Close modal"
                  className="w-11 h-11 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white hover:scale-110 hover:bg-white/10 transition-all shrink-0"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>

              <div className="flex-1 lg:overflow-y-auto px-8 lg:px-12 py-8">
                <div className="relative pl-8 border-l-2 border-[#8B5CF6]/30 space-y-6">
                  {EXPERIENCES.map((exp, idx) => {
                    const isExpanded = expandedExpIndex === idx;
                    return (
                      <div key={idx} className="relative">
                        <span
                          className={`absolute -left-[41px] top-6 w-4 h-4 rounded-full border-4 transition-all duration-300 ${
                            isExpanded
                              ? 'bg-[#8B5CF6] border-[#0D1117] ring-4 ring-[#8B5CF6]/25'
                              : 'bg-[#0D1117] border-[#8B5CF6]/70'
                          }`}
                        />

                        <div
                          className={`rounded-2xl border transition-all duration-300 ${
                            isExpanded
                              ? 'bg-white/[0.04] border-[#8B5CF6]/35 shadow-lg shadow-purple-500/5'
                              : 'bg-white/[0.02] border-white/5 hover:border-white/15 hover:bg-white/[0.035]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedExpIndex(isExpanded ? null : idx)
                            }
                            aria-expanded={isExpanded}
                            className="w-full p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <div className="space-y-1">
                              <h4 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                                {exp.role}
                              </h4>
                              <p className="text-[#06B6D4] text-sm font-bold tracking-wide">
                                {exp.company}
                              </p>
                            </div>

                            <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                                {exp.period}
                              </span>
                              <span className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 text-xs">
                                <i
                                  className={`fas fa-chevron-down transition-transform duration-300 ${
                                    isExpanded ? 'rotate-180 text-[#06B6D4]' : ''
                                  }`}
                                ></i>
                              </span>
                            </div>
                          </button>

                          {isExpanded && (
                            <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-white/5">
                              <ul className="space-y-2.5 pt-3">
                                {exp.description.map((item, i) => (
                                  <li
                                    key={i}
                                    className="text-gray-300 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5"
                                  >
                                    <span className="text-[#8B5CF6] mt-1 text-[10px] shrink-0">•</span>
                                    <span>{renderMetricText(item)}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;