import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  X,
  BookOpen,
  GraduationCap,
  Users,
  MapPin,
  Newspaper,
  Calendar,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { PageRoute } from '../types';
import {
  MAJORS_DATA,
  COURSES_DATA,
  FACULTY_DATA,
  CAMPUS_BUILDINGS,
  NEWS_DATA,
  EVENTS_DATA,
} from '../data/mockUniversityData';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'majors' | 'courses' | 'faculty' | 'places' | 'news'>('all');

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger open via custom event or props if needed
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const searchResults = useMemo(() => {
    if (!query.trim()) return { majors: [], courses: [], faculty: [], buildings: [], news: [], events: [] };
    const q = query.toLowerCase();

    const majors = MAJORS_DATA.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.degree.toLowerCase().includes(q) ||
        m.careerOutcomes.some((c) => c.toLowerCase().includes(q))
    );

    const courses = COURSES_DATA.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.department.toLowerCase().includes(q)
    );

    const faculty = FACULTY_DATA.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.department.toLowerCase().includes(q) ||
        f.researchInterests.some((r) => r.toLowerCase().includes(q))
    );

    const buildings = CAMPUS_BUILDINGS.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.code.toLowerCase().includes(q) ||
        b.facilities.some((fac) => fac.toLowerCase().includes(q))
    );

    const news = NEWS_DATA.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.tags.some((t) => t.toLowerCase().includes(q))
    );

    const events = EVENTS_DATA.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
    );

    return { majors, courses, faculty, buildings, news, events };
  }, [query]);

  if (!isOpen) return null;

  const totalResults =
    searchResults.majors.length +
    searchResults.courses.length +
    searchResults.faculty.length +
    searchResults.buildings.length +
    searchResults.news.length +
    searchResults.events.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-start justify-center pt-16 px-4 pb-6">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
          <Search className="w-5 h-5 text-[#0a233f] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search majors, courses, faculty, campus buildings, news..."
            className="w-full bg-transparent text-base text-slate-800 placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded bg-slate-200"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Badges */}
        <div className="px-4 py-2 bg-slate-100 border-b border-slate-200/80 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              activeTab === 'all' ? 'bg-[#0a233f] text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Results
          </button>
          <button
            onClick={() => setActiveTab('majors')}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              activeTab === 'majors' ? 'bg-[#0a233f] text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Majors ({searchResults.majors.length})
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              activeTab === 'courses' ? 'bg-[#0a233f] text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Courses ({searchResults.courses.length})
          </button>
          <button
            onClick={() => setActiveTab('faculty')}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              activeTab === 'faculty' ? 'bg-[#0a233f] text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Faculty ({searchResults.faculty.length})
          </button>
          <button
            onClick={() => setActiveTab('places')}
            className={`px-2.5 py-1 rounded-full transition-colors ${
              activeTab === 'places' ? 'bg-[#0a233f] text-white' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Campus Map ({searchResults.buildings.length})
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="py-8 text-center">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-700">Quick University Search</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                Try searching for <span className="font-semibold text-[#0a233f]">"Computer Science"</span>, <span className="font-semibold text-[#0a233f]">"Dr. Thorne"</span>, <span className="font-semibold text-[#0a233f]">"Turing Hall"</span>, or <span className="font-semibold text-[#0a233f]">"Tuition"</span>.
              </p>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-600">No results found for "{query}"</p>
              <p className="text-xs text-slate-400 mt-1">Try checking for typos or searching a general keyword.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Majors Results */}
              {(activeTab === 'all' || activeTab === 'majors') && searchResults.majors.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#00b2e2]" /> Academic Majors & Degrees
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {searchResults.majors.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => {
                          onNavigate('academics');
                          onClose();
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-[#0a233f]">
                            {m.degree}
                          </span>
                          <span className="text-[10px] text-slate-500">{m.level}</span>
                        </div>
                        <h6 className="text-sm font-bold text-slate-900 group-hover:text-[#00b2e2] mt-1.5 transition-colors">
                          {m.name}
                        </h6>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{m.department}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Courses Results */}
              {(activeTab === 'all' || activeTab === 'courses') && searchResults.courses.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-amber-500" /> Courses & Bulletins
                  </h5>
                  <div className="space-y-2">
                    {searchResults.courses.map((c) => (
                      <div
                        key={c.id}
                        onClick={() => {
                          onNavigate('academics');
                          onClose();
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#0a233f]">{c.code}: {c.title}</span>
                          <span className="text-slate-500">{c.credits} Credits</span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-1">{c.description}</p>
                        <div className="text-[11px] text-slate-400 mt-1">Instructor: {c.instructor} • {c.schedule}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Faculty Results */}
              {(activeTab === 'all' || activeTab === 'faculty') && searchResults.faculty.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-purple-500" /> Faculty & Researchers
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {searchResults.faculty.map((f) => (
                      <div
                        key={f.id}
                        onClick={() => {
                          onNavigate('people');
                          onClose();
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer flex items-center gap-3"
                      >
                        <img
                          src={f.image}
                          alt={f.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <h6 className="text-xs font-bold text-slate-900 truncate">{f.name}</h6>
                          <p className="text-[11px] text-slate-500 truncate">{f.title}</p>
                          <span className="text-[10px] text-[#00b2e2]">{f.email}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Buildings / Campus Map Results */}
              {(activeTab === 'all' || activeTab === 'places') && searchResults.buildings.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-rose-500" /> Campus Landmarks & Buildings
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {searchResults.buildings.map((b) => (
                      <div
                        key={b.id}
                        onClick={() => {
                          onNavigate('contact');
                          onClose();
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-900">{b.name}</span>
                          <span className="px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded text-[10px] font-bold">
                            {b.code}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-1">{b.description}</p>
                        <span className="text-[10px] text-slate-400 block mt-1">{b.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* News & Stories Results */}
              {activeTab === 'all' && searchResults.news.length > 0 && (
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Newspaper className="w-4 h-4 text-emerald-500" /> News & Discoveries
                  </h5>
                  <div className="space-y-2">
                    {searchResults.news.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => {
                          onNavigate('about');
                          onClose();
                        }}
                        className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#00b2e2]">
                          {n.category} • {n.date}
                        </span>
                        <h6 className="text-xs font-bold text-slate-900 line-clamp-1 mt-0.5">{n.title}</h6>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Search Modal Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Press <kbd className="bg-white px-1.5 py-0.5 rounded border border-slate-300 font-mono text-[10px]">ESC</kbd> to close</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onNavigate('academics');
                onClose();
              }}
              className="hover:text-[#0a233f] font-semibold flex items-center gap-1 cursor-pointer"
            >
              All Majors <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
