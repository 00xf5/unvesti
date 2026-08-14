import React, { useState } from 'react';
import {
  Search,
  User,
  GraduationCap,
  Briefcase,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { PageRoute } from '../types';
import { UNIVERSITY_INFO } from '../data/mockUniversityData';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
  onOpenStudentPortal: () => void;
  onOpenFacultyPortal: () => void;
  onOpenApplyModal: () => void;
  onOpenVirtualTour: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenSearch,
  onOpenStudentPortal,
  onOpenFacultyPortal,
  onOpenApplyModal,
  onOpenVirtualTour,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navItems: {
    label: string;
    route: PageRoute;
    dropdown?: { title: string; desc: string; route: PageRoute; action?: () => void }[];
  }[] = [
    {
      label: 'Academics',
      route: 'academics',
      dropdown: [
        { title: 'Undergraduate Programs', desc: '40+ majors, minors, and research tracks', route: 'academics' },
        { title: 'Graduate & Doctoral', desc: 'Master’s degrees, Ph.D. fellowships & certificates', route: 'academics' },
        { title: 'Course Bulletin & Catalog', desc: 'Official syllabi, prerequisite flowcharts, and courses', route: 'academics' },
        { title: 'Academic Advising & Support', desc: 'Dedicated mentors, honors college, and tutoring', route: 'academics' },
      ],
    },
    {
      label: 'Admissions',
      route: 'admissions',
      dropdown: [
        { title: 'How to Apply', desc: 'Freshman, transfer, and international requirements', route: 'admissions' },
        { title: 'Tuition & Financial Aid Calculator', desc: 'Net price calculator and merit scholarships', route: 'admissions' },
        { title: 'Schedule a Campus Visit', desc: 'Guided in-person walking tours and info sessions', route: 'admissions' },
        { title: 'Virtual 360° Campus Tour', desc: 'Explore labs, libraries, and dorms online', route: 'admissions', action: onOpenVirtualTour },
      ],
    },
    {
      label: 'Research',
      route: 'research',
      dropdown: [
        { title: 'Research Institutes & Labs', desc: 'Quantum AI, genomic medicine, and clean energy', route: 'research' },
        { title: 'Undergraduate Research (UROP)', desc: 'Paid faculty-mentored research fellowships', route: 'research' },
        { title: 'Grants & Breakthroughs', desc: 'Over $148M in annual active research funding', route: 'research' },
      ],
    },
    {
      label: 'Campus Life',
      route: 'campus-life',
      dropdown: [
        { title: 'Housing & Residence Halls', desc: 'Living-learning communities and modern dorms', route: 'campus-life' },
        { title: 'Dining & Meal Plans', desc: '8 campus food pavilions, farm-to-table menus', route: 'campus-life' },
        { title: 'Clubs & Student Organizations', desc: '180+ student-run clubs, societies, and arts', route: 'campus-life' },
        { title: 'Athletics & Recreation', desc: 'NCAA Division I Hawks and intramural leagues', route: 'campus-life' },
      ],
    },
    {
      label: 'People',
      route: 'people',
      dropdown: [
        { title: 'Faculty Directory', desc: 'Distinguished researchers, chairs, and scholars', route: 'people' },
        { title: 'Administrative Staff', desc: 'Advising, student affairs, and department staff', route: 'people' },
        { title: 'University Leadership', desc: 'President’s cabinet and Board of Trustees', route: 'about' },
      ],
    },
    {
      label: 'About',
      route: 'about',
      dropdown: [
        { title: 'President’s Welcome Message', desc: 'Vision and priorities from Dr. Eleanor Vance', route: 'about' },
        { title: 'Mission & Core Values', desc: 'Academic excellence, equity, and public service', route: 'about' },
        { title: 'University History & Milestones', desc: 'Over 138 years of academic heritage since 1888', route: 'about' },
        { title: 'Newsroom & Press Releases', desc: 'Dynamic stories, events, and discoveries', route: 'about' },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full shadow-md">
      {/* Top Utility Bar */}
      <div className="bg-[#061628] text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Campus Open • Fall Semester in Session
            </span>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" />
              <span className="hidden md:inline">Crestview Heights, CA</span>
              <span className="md:hidden">Map</span>
            </button>
            <button
              onClick={onOpenVirtualTour}
              className="hidden lg:inline-flex items-center gap-1 text-[#00b2e2] hover:text-cyan-300 font-medium cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> Virtual 360° Tour
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button
              id="student-portal-btn"
              onClick={onOpenStudentPortal}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-white hover:bg-slate-800 px-2 py-0.5 rounded transition-colors font-medium cursor-pointer"
            >
              <User className="w-3.5 h-3.5 text-[#00b2e2]" />
              <span>Student Portal</span>
            </button>
            <button
              id="faculty-portal-btn"
              onClick={onOpenFacultyPortal}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white hover:bg-slate-800 px-2 py-0.5 rounded transition-colors cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5 text-amber-400" />
              <span>Faculty/Staff</span>
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Directory
            </button>
            <button
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-0.5 rounded border border-slate-700 text-xs transition-colors cursor-pointer"
              title="Quick Search (Ctrl+K)"
            >
              <Search className="w-3 h-3 text-[#00b2e2]" />
              <span className="hidden md:inline">Search site...</span>
              <kbd className="hidden lg:inline text-[10px] text-slate-400 bg-slate-900 px-1 rounded ml-1">⌘K</kbd>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-[#0a233f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Crest & University Brand Identity */}
            <div
              className="flex items-center gap-3.5 cursor-pointer group"
              onClick={() => onNavigate('home')}
            >
              {/* Crest Emblem */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#003057] to-[#061628] border-2 border-[#00b2e2]/40 flex items-center justify-center shadow-lg group-hover:border-[#00b2e2] transition-colors relative overflow-hidden">
                <div className="absolute inset-0 bg-[#00b2e2]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                <GraduationCap className="w-7 h-7 text-[#00b2e2]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight font-serif text-white group-hover:text-cyan-200 transition-colors">
                  CRESTVIEW
                </span>
                <span className="text-[11px] font-semibold tracking-widest text-[#00b2e2] uppercase">
                  University
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <div
                    key={item.label}
                    className="relative group py-6"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      onClick={() => onNavigate(item.route)}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-md transition-all cursor-pointer ${
                        isActive
                          ? 'text-[#00b2e2] font-semibold bg-white/5'
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
                    </button>

                    {/* Dropdown Menu */}
                    {item.dropdown && activeDropdown === item.label && (
                      <div className="absolute left-0 top-[68px] w-80 bg-white rounded-xl shadow-2xl border border-slate-200 py-3 text-slate-800 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                        <div className="px-4 pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {item.label} Overview
                          </span>
                          <button
                            onClick={() => {
                              onNavigate(item.route);
                              setActiveDropdown(null);
                            }}
                            className="text-xs text-[#0a233f] font-semibold hover:text-[#00b2e2] flex items-center gap-1 cursor-pointer"
                          >
                            Explore all <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                        {item.dropdown.map((sub) => (
                          <div
                            key={sub.title}
                            onClick={() => {
                              if (sub.action) {
                                sub.action();
                              } else {
                                onNavigate(sub.route);
                              }
                              setActiveDropdown(null);
                            }}
                            className="px-4 py-2.5 hover:bg-slate-50 transition-colors cursor-pointer group/item"
                          >
                            <div className="text-sm font-semibold text-slate-900 group-hover/item:text-[#0a233f] flex items-center justify-between">
                              {sub.title}
                              <ArrowRight className="w-3 h-3 opacity-0 group-hover/item:opacity-100 group-hover/item:translate-x-1 transition-all text-[#00b2e2]" />
                            </div>
                            <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                              {sub.desc}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Header Right Actions */}
            <div className="hidden sm:flex items-center space-x-3">
              <button
                onClick={() => onNavigate('contact')}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" />
                Campus Map
              </button>

              <button
                id="header-apply-btn"
                onClick={onOpenApplyModal}
                className="inline-flex items-center gap-2 bg-[#d02433] hover:bg-[#b01b28] text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-red-900/30 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={onOpenSearch}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#061628] border-t border-slate-800 px-4 pt-3 pb-6 space-y-3">
            <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
              <button
                onClick={() => {
                  onOpenStudentPortal();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 bg-slate-800/80 text-xs font-semibold text-slate-200 p-2.5 rounded-lg text-left"
              >
                <User className="w-4 h-4 text-[#00b2e2]" /> Student Portal
              </button>
              <button
                onClick={() => {
                  onOpenFacultyPortal();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 bg-slate-800/80 text-xs font-semibold text-slate-200 p-2.5 rounded-lg text-left"
              >
                <Briefcase className="w-4 h-4 text-amber-400" /> Faculty Portal
              </button>
            </div>

            {navItems.map((item) => (
              <div key={item.label} className="border-b border-slate-800/60 pb-2">
                <button
                  onClick={() => {
                    onNavigate(item.route);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left font-semibold text-sm text-slate-200 hover:text-[#00b2e2] py-2 flex items-center justify-between"
                >
                  {item.label}
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </button>
                {item.dropdown && (
                  <div className="pl-3 space-y-1.5 mt-1">
                    {item.dropdown.slice(0, 3).map((sub) => (
                      <div
                        key={sub.title}
                        onClick={() => {
                          if (sub.action) sub.action();
                          else onNavigate(sub.route);
                          setMobileMenuOpen(false);
                        }}
                        className="text-xs text-slate-400 hover:text-white py-1 cursor-pointer"
                      >
                        • {sub.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  onNavigate('contact');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-slate-800 text-slate-200 text-sm font-semibold py-2.5 rounded-lg text-center"
              >
                Campus Map & Contact
              </button>
              <button
                onClick={() => {
                  onOpenApplyModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-[#d02433] text-white text-sm font-bold py-3 rounded-lg text-center"
              >
                Apply Now for Fall 2027
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
