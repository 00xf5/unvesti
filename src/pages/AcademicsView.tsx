import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Search,
  Award,
  Filter,
  CheckCircle2,
  ChevronRight,
  Clock,
  Sparkles,
  DollarSign,
  ArrowRight,
  Calendar,
  X,
  Download,
} from 'lucide-react';
import { MajorProgram, Course } from '../types';
import { MAJORS_DATA, COURSES_DATA } from '../data/mockUniversityData';

interface AcademicsViewProps {
  onOpenApplyModal: () => void;
}

export const AcademicsView: React.FC<AcademicsViewProps> = ({ onOpenApplyModal }) => {
  const [activeTab, setActiveTab] = useState<'majors' | 'courses' | 'graduate' | 'calendar'>('majors');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollege, setSelectedCollege] = useState<string>('All');
  const [selectedDegree, setSelectedDegree] = useState<string>('All');
  const [stemOnly, setStemOnly] = useState(false);
  const [selectedMajor, setSelectedMajor] = useState<MajorProgram | null>(null);

  // Courses tab state
  const [courseSearch, setCourseSearch] = useState('');
  const [courseLevel, setCourseLevel] = useState<string>('All');

  const colleges = [
    'All',
    'College of Engineering & Computing',
    'College of Arts & Sciences',
    'School of Business & Economics',
    'College of Health & Life Sciences',
    'School of Architecture & Design',
  ];

  const degrees = ['All', 'B.S.', 'B.A.', 'M.S.', 'B.B.A.', 'B.F.A.', 'Ph.D.'];

  const filteredMajors = MAJORS_DATA.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.careerOutcomes.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCollege = selectedCollege === 'All' || m.college === selectedCollege;
    const matchesDegree = selectedDegree === 'All' || m.degree === selectedDegree;
    const matchesStem = !stemOnly || m.stemDesignated;
    return matchesSearch && matchesCollege && matchesDegree && matchesStem;
  });

  const filteredCourses = COURSES_DATA.filter((c) => {
    const matchesSearch =
      c.code.toLowerCase().includes(courseSearch.toLowerCase()) ||
      c.title.toLowerCase().includes(courseSearch.toLowerCase()) ||
      c.department.toLowerCase().includes(courseSearch.toLowerCase()) ||
      c.instructor.toLowerCase().includes(courseSearch.toLowerCase());
    const matchesLevel = courseLevel === 'All' || c.level === courseLevel;
    return matchesSearch && matchesLevel;
  });

  return (
    <div className="space-y-12 pb-16">
      {/* Academics Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            Academic Programs & Degrees
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Distinguished Programs for Ambitious Minds
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            Choose from over 40 undergraduate majors, accelerated master’s pathways, and doctoral fellowships taught by leading researchers in world-class facilities.
          </p>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex items-center gap-2 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('majors')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'majors'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <GraduationCap className="w-4 h-4 text-[#00b2e2]" />
            <span>Majors & Minors Explorer ({MAJORS_DATA.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'courses'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Course Catalog & Bulletin</span>
          </button>

          <button
            onClick={() => setActiveTab('graduate')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'graduate'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Award className="w-4 h-4 text-purple-400" />
            <span>Graduate & Ph.D. Studies</span>
          </button>

          <button
            onClick={() => setActiveTab('calendar')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'calendar'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Academic Calendar 2026-2027</span>
          </button>
        </div>
      </section>

      {/* Tab 1: Majors & Minors Explorer */}
      {activeTab === 'majors' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Filtering Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search major by title or career..."
                  className="w-full text-xs p-2.5 pl-9 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                />
              </div>

              {/* College Filter */}
              <div>
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium text-slate-700"
                >
                  {colleges.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'All Academic Colleges' : c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Degree Filter */}
              <div>
                <select
                  value={selectedDegree}
                  onChange={(e) => setSelectedDegree(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium text-slate-700"
                >
                  {degrees.map((d) => (
                    <option key={d} value={d}>
                      {d === 'All' ? 'All Degree Types' : `${d} Degree`}
                    </option>
                  ))}
                </select>
              </div>

              {/* STEM toggle */}
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                  <input
                    type="checkbox"
                    checked={stemOnly}
                    onChange={(e) => setStemOnly(e.target.checked)}
                    className="rounded text-[#0a233f] focus:ring-0 w-4 h-4"
                  />
                  <span>STEM Designated Only</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
              <span>Showing <strong>{filteredMajors.length}</strong> academic programs</span>
              {(searchQuery || selectedCollege !== 'All' || selectedDegree !== 'All' || stemOnly) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCollege('All');
                    setSelectedDegree('All');
                    setStemOnly(false);
                  }}
                  className="text-[#0a233f] hover:underline font-semibold"
                >
                  Reset all filters
                </button>
              )}
            </div>
          </div>

          {/* Majors Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMajors.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedMajor(m)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="bg-[#0a233f] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                        {m.degree}
                      </span>
                      {m.stemDesignated && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow">
                          STEM
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                      {m.college.replace('College of ', '').replace('School of ', '')}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0a233f] transition-colors">
                      {m.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {m.description}
                    </p>

                    <div className="pt-2">
                      <span className="text-[11px] font-bold text-slate-700 block mb-1">Career Pathways:</span>
                      <div className="flex flex-wrap gap-1">
                        {m.careerOutcomes.slice(0, 2).map((career) => (
                          <span
                            key={career}
                            className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded"
                          >
                            {career}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-emerald-700 font-semibold">
                    Avg Start: {m.medianStartingSalary}
                  </span>
                  <span className="text-[#0a233f] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Curriculum & Details <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 2: Course Catalog & Bulletin */}
      {activeTab === 'courses' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  placeholder="Search course code or title, e.g. 'CS 101'..."
                  className="w-full text-xs p-2.5 pl-9 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                />
              </div>

              <div>
                <select
                  value={courseLevel}
                  onChange={(e) => setCourseLevel(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium text-slate-700"
                >
                  <option value="All">All Course Levels</option>
                  <option value="100-Level">100-Level (Introductory)</option>
                  <option value="200-Level">200-Level (Intermediate)</option>
                  <option value="300-Level">300-Level (Advanced)</option>
                  <option value="400-Level">400-Level (Senior Seminar)</option>
                  <option value="Graduate">Graduate Level (500+)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold bg-[#0a233f] text-white px-2.5 py-1 rounded-md shadow">
                      {c.code}
                    </span>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">{c.title}</h4>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded">
                      {c.credits} Credits
                    </span>
                    <span className="bg-blue-100 text-[#0a233f] font-semibold px-2 py-0.5 rounded">
                      {c.level}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{c.description}</p>

                {c.prerequisites && (
                  <div className="text-xs text-amber-700 font-medium">
                    <strong>Prerequisites:</strong> {c.prerequisites}
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                  <div>
                    <span>Instructor: <strong>{c.instructor}</strong></span> • <span>Schedule: {c.schedule}</span>
                  </div>
                  <div>
                    <span>Terms: {c.termOffered.join(', ')}</span> • <span>Enrolled: {c.enrolled} / {c.capacity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 3: Graduate & Ph.D. Studies */}
      {activeTab === 'graduate' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-gradient-to-r from-[#0a233f] to-[#061628] text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
              Advanced Research & Professional Master's
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif">
              Graduate Fellowships & Ph.D. Assistantships
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Crestview Graduate Division offers fully funded doctoral fellowships, subsidized health insurance, and paid graduate teaching/research assistantships (GTA/GRA) with stipend support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MAJORS_DATA.filter((m) => m.level === 'Graduate' || m.level === 'Doctoral').map((grad) => (
              <div key={grad.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold bg-purple-100 text-purple-900 px-2.5 py-1 rounded">
                    {grad.degree} Program
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{grad.durationYears} Years • {grad.credits} Credits</span>
                </div>
                <h4 className="text-lg font-bold font-serif text-[#0a233f]">{grad.name}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{grad.description}</p>
                <div className="pt-2 text-xs font-semibold text-emerald-700">
                  Career Outcomes: {grad.careerOutcomes.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 4: Academic Calendar */}
      {activeTab === 'calendar' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#0a233f]">
              2026-2027 Official University Academic Calendar
            </h3>
            <div className="divide-y divide-slate-100 text-xs">
              <div className="py-3 flex justify-between">
                <strong className="text-slate-800">August 24, 2026</strong>
                <span className="text-slate-600">Fall Semester Instruction Begins</span>
              </div>
              <div className="py-3 flex justify-between">
                <strong className="text-slate-800">September 7, 2026</strong>
                <span className="text-slate-600">Labor Day (University Closed)</span>
              </div>
              <div className="py-3 flex justify-between">
                <strong className="text-slate-800">October 12-16, 2026</strong>
                <span className="text-slate-600">Midterm Examination Week</span>
              </div>
              <div className="py-3 flex justify-between">
                <strong className="text-slate-800">November 25-27, 2026</strong>
                <span className="text-slate-600">Thanksgiving Holiday Recess</span>
              </div>
              <div className="py-3 flex justify-between">
                <strong className="text-slate-800">December 14-18, 2026</strong>
                <span className="text-slate-600">Final Examinations & Commencement</span>
              </div>
              <div className="py-3 flex justify-between">
                <strong className="text-slate-800">January 11, 2027</strong>
                <span className="text-slate-600">Spring Semester Classes Commence</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Major Detail Drawer / Modal */}
      {selectedMajor && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="relative h-48 sm:h-56">
              <img
                src={selectedMajor.image}
                alt={selectedMajor.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedMajor(null)}
                className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-black text-white rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className="bg-[#0a233f] text-white text-xs font-bold px-3 py-1 rounded-md shadow">
                  {selectedMajor.degree} Degree
                </span>
                {selectedMajor.stemDesignated && (
                  <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-md shadow">
                    STEM Designated
                  </span>
                )}
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {selectedMajor.college} • {selectedMajor.department}
                </span>
                <h3 className="text-2xl font-bold font-serif text-[#0a233f] mt-1">
                  {selectedMajor.name}
                </h3>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{selectedMajor.description}</p>

              {/* Stat Boxes */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block font-semibold">Total Credits</span>
                  <span className="text-lg font-bold text-[#0a233f]">{selectedMajor.credits} Cr</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block font-semibold">Standard Duration</span>
                  <span className="text-lg font-bold text-[#0a233f]">{selectedMajor.durationYears} Years</span>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-500 block font-semibold">Median Starting Salary</span>
                  <span className="text-lg font-bold text-emerald-700">{selectedMajor.medianStartingSalary}</span>
                </div>
              </div>

              {/* Sample Core Courses */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                  Featured Core Curriculum & Seminars
                </h4>
                <div className="space-y-1.5">
                  {selectedMajor.sampleCourses.map((course) => (
                    <div key={course} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#00b2e2] shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Outcomes */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                  Sample Alumni Career Positions
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedMajor.careerOutcomes.map((career) => (
                    <span key={career} className="text-xs bg-blue-50 text-[#0a233f] font-semibold px-3 py-1 rounded-lg border border-blue-200">
                      {career}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  onClick={() => alert(`Downloaded Official Curriculum Sheet for ${selectedMajor.name} (PDF).`)}
                  className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Download Degree Map (PDF)
                </button>

                <button
                  onClick={() => {
                    setSelectedMajor(null);
                    onOpenApplyModal();
                  }}
                  className="bg-[#d02433] hover:bg-[#b01b28] text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow-lg cursor-pointer"
                >
                  Apply to this Program
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
