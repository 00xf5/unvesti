import React, { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Sparkles,
  BookOpen,
  Award,
  Users,
  Compass,
  Calendar,
  Newspaper,
  ChevronRight,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';
import { PageRoute, NewsArticle } from '../types';
import {
  UNIVERSITY_INFO,
  MAJORS_DATA,
  NEWS_DATA,
  EVENTS_DATA,
  FACULTY_DATA,
} from '../data/mockUniversityData';

interface HomeViewProps {
  onNavigate: (route: PageRoute) => void;
  onOpenApplyModal: () => void;
  onOpenVirtualTour: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenApplyModal,
  onOpenVirtualTour,
}) => {
  const [majorSearch, setMajorSearch] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  const featuredMajors = MAJORS_DATA.filter((m) =>
    majorSearch
      ? m.name.toLowerCase().includes(majorSearch.toLowerCase()) ||
        m.department.toLowerCase().includes(majorSearch.toLowerCase()) ||
        m.degree.toLowerCase().includes(majorSearch.toLowerCase())
      : m.featured
  ).slice(0, 6);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section with Video/Atmospheric Backdrop */}
      <section className="relative min-h-[580px] lg:min-h-[640px] bg-[#061628] text-white flex items-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=2000&q=80"
            alt="Crestview University Campus"
            className="w-full h-full object-cover opacity-30 mix-blend-luminosity scale-105 animate-in fade-in duration-1000"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061628] via-[#0a233f]/90 to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:32px_32px] opacity-15"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-6">
            {/* Prestige Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-xs font-semibold text-[#00b2e2]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Ranked #12 Top Public University in the Nation</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight leading-[1.15] text-white">
              Where Knowledge Meets <span className="text-[#00b2e2]">Enduring Purpose</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-light">
              At Crestview University, world-renowned scholars, innovative researchers, and ambitious students converge to solve global challenges across 140+ fields of study.
            </p>

            {/* Hero Action Pathways */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                id="hero-apply-btn"
                onClick={onOpenApplyModal}
                className="bg-[#d02433] hover:bg-[#b01b28] text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-xl hover:shadow-red-900/40 transition-all transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
              >
                <span>Apply for Fall 2027</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('academics')}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#00b2e2]" />
                <span>Explore Academic Majors</span>
              </button>

              <button
                onClick={onOpenVirtualTour}
                className="text-slate-300 hover:text-white font-semibold text-sm px-4 py-3.5 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-cyan-300" />
                <span>Virtual 360° Tour</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* University Key Stat Highlights Ribbon */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 sm:-mt-12 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="pt-4 md:pt-0">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#0a233f] block">
              {UNIVERSITY_INFO.stats.facultyRatio}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Student-to-Faculty Ratio
            </span>
          </div>
          <div className="pt-4 md:pt-0 md:pl-6">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#0a233f] block">
              {UNIVERSITY_INFO.stats.employmentRate}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Career Placement within 6 Mos
            </span>
          </div>
          <div className="pt-4 md:pt-0 md:pl-6">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#00b2e2] block">
              {UNIVERSITY_INFO.stats.researchFunding}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Annual Sponsored Research
            </span>
          </div>
          <div className="pt-4 md:pt-0 md:pl-6">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#d02433] block">
              180+
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Student Clubs & Athletic Teams
            </span>
          </div>
        </div>
      </section>

      {/* "Where to Start" Audience Navigation Pathways */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
            Welcome to Crestview University
          </h2>
          <p className="text-sm text-slate-600">
            Select your journey to discover tailored admissions requirements, academic tracks, campus life, and research opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pathway 1: Prospective Students */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0a233f] flex items-center justify-center group-hover:bg-[#0a233f] group-hover:text-white transition-colors">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-slate-900 group-hover:text-[#0a233f]">
                  Prospective Students
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Explore undergraduate & graduate degrees, tuition calculators, campus visit tours, and how to apply.
                </p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 border-t border-slate-100 pt-3">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-[#00b2e2]" /> First-Year & Transfer Admissions
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-[#00b2e2]" /> Net Price & Scholarship Estimator
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-[#00b2e2]" /> Schedule an In-Person Campus Tour
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('admissions')}
              className="mt-6 w-full bg-slate-100 hover:bg-[#0a233f] hover:text-white text-[#0a233f] text-xs font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Explore Admissions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Pathway 2: Academics & Research */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-700 group-hover:text-white transition-colors">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-slate-900 group-hover:text-emerald-800">
                  Academic Excellence & Research
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Discover 5 distinguished colleges, state-of-the-art laboratories, and undergraduate research fellowships.
                </p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 border-t border-slate-100 pt-3">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-600" /> College of Engineering & Computing
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-600" /> Life Sciences & Genomic Medicine
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-600" /> Undergraduate Research Grants (UROP)
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('academics')}
              className="mt-6 w-full bg-slate-100 hover:bg-emerald-800 hover:text-white text-slate-800 text-xs font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View Academic Programs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Pathway 3: Campus Experience & Community */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center group-hover:bg-purple-700 group-hover:text-white transition-colors">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-serif text-slate-900 group-hover:text-purple-800">
                  Campus Life & Athletics
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Immerse yourself in 180+ student organizations, Division I athletics, vibrant residence halls, and arts.
                </p>
              </div>
              <ul className="text-xs text-slate-600 space-y-2 border-t border-slate-100 pt-3">
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-purple-600" /> Modern Residence Commons & Suites
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-purple-600" /> Crestview Hawks NCAA Athletics
                </li>
                <li className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-purple-600" /> Student Health & Counseling Services
                </li>
              </ul>
            </div>
            <button
              onClick={() => onNavigate('campus-life')}
              className="mt-6 w-full bg-slate-100 hover:bg-purple-800 hover:text-white text-slate-800 text-xs font-bold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Explore Campus Life</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Program Finder & Major Explorer Section */}
      <section className="bg-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2] block">
                Academic Offerings
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f] mt-1">
                Find Your Program of Study
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">
                Browse our nationally ranked undergraduate majors, graduate master's programs, and doctoral research tracks.
              </p>
            </div>

            {/* Quick Filter Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={majorSearch}
                onChange={(e) => setMajorSearch(e.target.value)}
                placeholder="Search majors, e.g. 'Engineering'..."
                className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#0a233f] shadow-sm"
              />
            </div>
          </div>

          {/* Majors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMajors.map((major) => (
              <div
                key={major.id}
                onClick={() => onNavigate('academics')}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={major.image}
                      alt={major.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="bg-[#0a233f] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                        {major.degree}
                      </span>
                      {major.stemDesignated && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                          STEM
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {major.college.replace('College of ', '').replace('School of ', '')}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0a233f] transition-colors">
                      {major.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {major.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold">
                    Avg Start: {major.medianStartingSalary}
                  </span>
                  <span className="text-[#0a233f] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Details <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-2 bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
            >
              <span>View All 40+ Majors & Minors</span>
              <ArrowRight className="w-4 h-4 text-[#00b2e2]" />
            </button>
          </div>
        </div>
      </section>

      {/* University News & Discoveries Feed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#d02433] block">
              Campus News & Discoveries
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f] mt-1">
              Latest from the Crestview Gazette
            </h2>
          </div>
          <button
            onClick={() => onNavigate('about')}
            className="text-xs font-bold text-[#0a233f] hover:text-[#00b2e2] flex items-center gap-1 cursor-pointer"
          >
            Visit University Newsroom <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Feature Story */}
          <div
            onClick={() => setSelectedNews(NEWS_DATA[0])}
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="h-64 sm:h-72 overflow-hidden relative">
                <img
                  src={NEWS_DATA[0].image}
                  alt={NEWS_DATA[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-[#d02433] text-white text-xs font-bold px-3 py-1 rounded-md shadow">
                  {NEWS_DATA[0].category} Feature
                </span>
              </div>
              <div className="p-6 space-y-3">
                <span className="text-xs text-slate-400 block">{NEWS_DATA[0].date} • {NEWS_DATA[0].readTime}</span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 group-hover:text-[#0a233f] leading-snug">
                  {NEWS_DATA[0].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {NEWS_DATA[0].summary}
                </p>
              </div>
            </div>
            <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs text-[#0a233f] font-bold">
              <span>By {NEWS_DATA[0].author} ({NEWS_DATA[0].authorTitle})</span>
              <span className="group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Read full story <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Secondary News Column */}
          <div className="lg:col-span-5 space-y-4">
            {NEWS_DATA.slice(1, 4).map((story) => (
              <div
                key={story.id}
                onClick={() => setSelectedNews(story)}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group flex gap-4 items-center"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-24 h-24 rounded-lg object-cover shrink-0 group-hover:scale-105 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#00b2e2]">
                    {story.category} • {story.date}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0a233f] line-clamp-2 leading-snug">
                    {story.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{story.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Campus Events Calendar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2] block">
              Events & Culture
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f] mt-1">
              Upcoming University Events
            </h2>
          </div>
          <button
            onClick={() => onNavigate('campus-life')}
            className="text-xs font-bold text-[#0a233f] hover:text-[#00b2e2] flex items-center gap-1 cursor-pointer"
          >
            Full Calendar <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {EVENTS_DATA.slice(0, 3).map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-40 overflow-hidden relative">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Date Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md rounded-lg p-2 text-center shadow-md w-14">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#d02433] block">
                      {event.month}
                    </span>
                    <span className="text-lg font-bold font-serif text-slate-900 leading-none block">
                      {event.day}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    {event.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 line-clamp-2">
                    {event.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {event.description}
                  </p>
                  <div className="pt-2 text-xs text-slate-500 space-y-0.5">
                    <div><strong>Time:</strong> {event.time}</div>
                    <div><strong>Location:</strong> {event.location}</div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => alert(`RSVP registration confirmed for "${event.title}". Event details added to your schedule.`)}
                  className="w-full bg-slate-100 hover:bg-[#0a233f] hover:text-white text-[#0a233f] text-xs font-bold py-2 rounded-lg transition-colors cursor-pointer"
                >
                  {event.rsvpRequired ? 'RSVP for Event' : 'Add to Calendar'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Callout Banner: Visit Campus or Start Application */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#0a233f] via-[#003057] to-[#061628] rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
              Take The Next Step
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold font-serif leading-tight">
              Begin Your Journey at Crestview University
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
              Fall 2027 applications are now open. Experience our campus in person or connect with an admissions advisor today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 relative z-10 w-full sm:w-auto">
            <button
              onClick={onOpenApplyModal}
              className="bg-[#d02433] hover:bg-[#b01b28] text-white text-xs sm:text-sm font-bold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-red-900/50 transition-all text-center cursor-pointer"
            >
              Start Application
            </button>
            <button
              onClick={onOpenVirtualTour}
              className="bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all text-center cursor-pointer"
            >
              Virtual 360° Tour
            </button>
          </div>
        </div>
      </section>

      {/* News Article Modal Reader */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
            <div className="relative h-64 sm:h-72">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
              >
                ✕
              </button>
              <span className="absolute bottom-4 left-4 bg-[#d02433] text-white text-xs font-bold px-3 py-1 rounded-md shadow">
                {selectedNews.category}
              </span>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-4">
              <div className="text-xs text-slate-400">
                Published on {selectedNews.date} • By {selectedNews.author}, {selectedNews.authorTitle}
              </div>
              <h3 className="text-2xl font-bold font-serif text-[#0a233f]">
                {selectedNews.title}
              </h3>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {selectedNews.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="pt-4 flex flex-wrap gap-2">
                {selectedNews.tags.map((t) => (
                  <span key={t} className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md font-medium">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
