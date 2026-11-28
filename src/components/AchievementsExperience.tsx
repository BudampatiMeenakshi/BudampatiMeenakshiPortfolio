import React, { useState } from 'react';
import { 
  Trophy, 
  Calendar
} from 'lucide-react';
import { achievements } from '../data/portfolioData';

export const AchievementsExperience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'All' | 'Leadership' | 'Technical' | 'Academic'>('All');

  const filteredAchievements = achievements.filter(item => {
    if (activeTab === 'All') return true;
    return item.category === activeTab;
  });

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-white/70">
      {/* Ambient background */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-amber-100/40 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-200">
            <Trophy className="w-3.5 h-3.5 text-orange-600" />
            <span>Leadership &amp; Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-900 tracking-tight">
            Experience &amp; <span className="text-gradient-warm">Achievements</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Hands-on technical leadership, project deliveries, and academic recognitions.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-orange-200/70">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Leadership', 'Technical', 'Academic'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xs'
                    : 'bg-white/80 text-gray-700 hover:bg-orange-50 border border-orange-200/70'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <span className="text-xs font-semibold text-gray-500">
            {filteredAchievements.length} Key Milestones
          </span>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAchievements.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-6 rounded-2xl border border-orange-200/70 shadow-sm hover:border-orange-300 hover:shadow-md transition-all flex flex-col justify-between group relative"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-700 bg-orange-100/90 px-2.5 py-0.5 rounded-full border border-orange-200">
                      {item.category}
                    </span>
                    <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-gray-400" />
                      {item.date}
                    </span>
                  </div>
                </div>

                <h4 className="font-display font-bold text-gray-900 text-lg group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h4>

                <div className="flex items-center gap-2 text-xs font-semibold text-gray-700 mt-1 mb-3">
                  <span className="text-orange-600">{item.role}</span>
                  <span>•</span>
                  <span>{item.organization}</span>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-5 pt-3 border-t border-orange-100">
                {item.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-semibold bg-white/90 text-gray-700 px-2.5 py-0.5 rounded-md border border-orange-200/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
