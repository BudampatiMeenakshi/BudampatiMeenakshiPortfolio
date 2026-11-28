import React, { useState, useMemo } from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Cpu, 
  Wrench, 
  Sparkles, 
  Search, 
  Terminal, 
  Layers, 
  CheckCircle,
  ExternalLink,
  Flame,
  Zap
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categoryIcons: Record<string, any> = {
    'Programming': Code2,
    'Frontend': Layout,
    'Backend': Server,
    'Database': Database,
    'AI / ML': Cpu,
    'Tools & DevOps': Wrench,
    'Creative & Leadership': Sparkles
  };

  const categories = useMemo(() => {
    return ['All', ...skillCategories.map((c) => c.name)];
  }, []);

  const filteredCategories = useMemo(() => {
    return skillCategories
      .map((cat) => {
        if (selectedCategory !== 'All' && cat.name !== selectedCategory) {
          return null;
        }

        const filteredSkills = cat.skills.filter((skill) =>
          skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          skill.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cat.name.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredSkills.length === 0) return null;

        return {
          ...cat,
          skills: filteredSkills
        };
      })
      .filter(Boolean) as typeof skillCategories;
  }, [selectedCategory, searchQuery]);

  const totalSkillCount = useMemo(() => {
    return skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-amber-50/30 to-[#FFFDF8]">
      {/* Ambient background decoration */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-orange-100/50 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-teal-100/50 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-200">
            <Zap className="w-3.5 h-3.5 text-orange-600" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Comprehensive <span className="text-gradient-warm">Skills &amp; Technologies</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Organized across the modern software engineering lifecycle. Every tool represents practical experience across full-stack applications, deep learning, or relational systems.
          </p>
        </div>

        {/* Filter Controls: Category Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-orange-200/60">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start w-full md:w-auto">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm scale-105'
                      : 'bg-white/80 text-gray-700 hover:text-orange-600 hover:bg-orange-50 border border-orange-200/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search skill (e.g. Next.js, CNN)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs font-medium bg-white/90 border border-orange-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/40 text-gray-800 placeholder-gray-400 shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>

        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => {
            const Icon = categoryIcons[cat.name] || Terminal;
            return (
              <div
                key={cat.name}
                className="glass-panel p-6 rounded-3xl border border-orange-200/70 shadow-sm hover:border-orange-300 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-gray-900 text-base">
                        {cat.name}
                      </h3>
                      <p className="text-[11px] text-gray-500">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* Skills List in Category */}
                  <div className="space-y-2.5 mt-5">
                    {cat.skills.map((skill, sIdx) => {
                      const isHighFocus = skill.level === 'Advanced';
                      return (
                        <div
                          key={sIdx}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-white/70 border border-orange-100/80 hover:bg-white hover:border-orange-300 transition-all group"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 group-hover:scale-150 transition-transform"></span>
                            <span className="text-xs font-bold text-gray-900">
                              {skill.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500 font-mono hidden sm:inline-block">
                              {skill.tag}
                            </span>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                isHighFocus
                                  ? 'bg-orange-100 text-orange-800 border border-orange-200'
                                  : 'bg-teal-50 text-teal-800 border border-teal-200'
                              }`}
                            >
                              {skill.level}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer insight */}
                <div className="mt-5 pt-3 border-t border-orange-100/70 flex items-center justify-between text-[11px] text-gray-500">
                  <span className="font-semibold text-orange-700">
                    {cat.skills.length} skills
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state if search has no match */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-16 bg-white/60 rounded-3xl border border-orange-200 max-w-md mx-auto">
            <Search className="w-10 h-10 text-orange-400 mx-auto mb-3" />
            <h4 className="font-bold text-gray-800 text-base">No matching skills found</h4>
            <p className="text-xs text-gray-500 mt-1">Try clearing your search query or selecting "All" categories.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-1.5 rounded-lg text-xs font-bold bg-orange-500 text-white shadow-xs"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
