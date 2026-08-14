import React, { useState } from 'react';
import {
  Sparkles,
  FlaskConical,
  Atom,
  Dna,
  Zap,
  Award,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Users,
  DollarSign,
  FileCheck,
} from 'lucide-react';
import { RESEARCH_CENTERS, FACULTY_DATA } from '../data/mockUniversityData';

export const ResearchView: React.FC = () => {
  const [selectedCenter, setSelectedCenter] = useState(RESEARCH_CENTERS[0]);
  const [uropName, setUropName] = useState('');
  const [uropMajor, setUropMajor] = useState('Computer Science');
  const [uropTopic, setUropTopic] = useState('');
  const [uropSubmitted, setUropSubmitted] = useState(false);

  return (
    <div className="space-y-16 pb-16">
      {/* Research Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            Discovery, Innovation & Commercialization
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Pioneering Breakthroughs for Humanity
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            With $148 million in annual research funding and R1 Carnegie classification, Crestview scientists and students push boundaries across quantum computing, cancer therapeutics, and zero-carbon energy.
          </p>
        </div>
      </section>

      {/* High-Level Impact Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#0a233f] block">$148M</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Annual Sponsored Research
            </span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#00b2e2] block">42</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Patents Awarded in 2025
            </span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-[#d02433] block">68%</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Undergrads Engaged in Lab Research
            </span>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-3xl sm:text-4xl font-bold font-serif text-emerald-700 block">18</span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1 block">
              Faculty in National Academies
            </span>
          </div>
        </div>
      </section>

      {/* Featured Research Centers & Institutes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2] block">
              Centers of Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f] mt-1">
              Multidisciplinary Research Institutes
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Institute List */}
          <div className="lg:col-span-4 space-y-3">
            {RESEARCH_CENTERS.map((center) => (
              <div
                key={center.id}
                onClick={() => setSelectedCenter(center)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer text-left space-y-2 ${
                  selectedCenter.id === center.id
                    ? 'bg-[#0a233f] text-white border-[#0a233f] shadow-lg'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-mono font-bold px-2 py-0.5 rounded ${
                      selectedCenter.id === center.id ? 'bg-white/20 text-[#00b2e2]' : 'bg-slate-100 text-[#0a233f]'
                    }`}
                  >
                    R1 Institute
                  </span>
                  <span className={selectedCenter.id === center.id ? 'text-emerald-400 font-semibold' : 'text-emerald-700 font-semibold'}>
                    {center.funding.split('(')[0]}
                  </span>
                </div>
                <h4 className="text-sm font-bold font-serif">{center.name}</h4>
                <p
                  className={`text-xs line-clamp-2 ${
                    selectedCenter.id === center.id ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {center.focusArea}
                </p>
              </div>
            ))}
          </div>

          {/* Selected Center Deep Dive Card */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="h-64 sm:h-72 overflow-hidden relative">
                <img
                  src={selectedCenter.image}
                  alt={selectedCenter.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs uppercase tracking-widest text-[#00b2e2] font-bold">
                    Principal Director: {selectedCenter.director}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold font-serif mt-1">
                    {selectedCenter.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-1">
                    Core Focus Disciplines
                  </h5>
                  <p className="text-sm text-slate-700 font-medium">
                    {selectedCenter.focusArea}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">
                    Active Flagship Research Initiatives
                  </h5>
                  <div className="space-y-2">
                    {selectedCenter.activeProjects.map((project) => (
                      <div
                        key={project}
                        className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2.5"
                      >
                        <Atom className="w-4 h-4 text-[#00b2e2] shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-800 font-semibold">{project}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                    Recent Scientific Breakthroughs & Publications
                  </h5>
                  <div className="space-y-1.5">
                    {selectedCenter.recentBreakthroughs.map((b) => (
                      <div key={b} className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 pt-0 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                Annual Grant Portfolio: <strong className="text-emerald-700">{selectedCenter.funding}</strong>
              </span>
              <button
                onClick={() => alert(`Direct inquiry submitted to ${selectedCenter.name} Lab Coordination Office.`)}
                className="bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>Inquire About Lab Collaborations</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Undergraduate Research Opportunities Program (UROP) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:20px_20px]"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
                Experiential Learning
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif leading-tight">
                Undergraduate Research Opportunity Program (UROP)
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                Conduct original laboratory research as early as your first year. Crestview UROP awards up to $4,500 in student stipends per semester alongside direct faculty mentorship.
              </p>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00b2e2]" />
                  <span>Paid student research positions & summer fellowship grants</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00b2e2]" />
                  <span>Co-author peer-reviewed journal papers and patent filings</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00b2e2]" />
                  <span>Travel stipends to present at national scientific conferences</span>
                </div>
              </div>
            </div>

            {/* Quick UROP Interest Form */}
            <div className="lg:col-span-6 bg-slate-800/90 border border-slate-700 p-6 rounded-2xl backdrop-blur-md space-y-4">
              <h4 className="text-base font-bold font-serif text-white">Apply for UROP Faculty Matching</h4>
              
              {uropSubmitted ? (
                <div className="text-center py-6 space-y-2 text-xs">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <p className="text-emerald-300 font-bold">UROP Interest Profile Submitted!</p>
                  <p className="text-slate-300">
                    Your profile has been routed to the Undergraduate Research Coordinator. Faculty matches will be emailed within 3 business days.
                  </p>
                  <button
                    onClick={() => setUropSubmitted(false)}
                    className="text-xs text-[#00b2e2] underline mt-2 block mx-auto cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setUropSubmitted(true);
                  }}
                  className="space-y-3 text-xs"
                >
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Student Full Name</label>
                    <input
                      type="text"
                      value={uropName}
                      onChange={(e) => setUropName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      required
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#00b2e2]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Academic Major</label>
                    <select
                      value={uropMajor}
                      onChange={(e) => setUropMajor(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-[#00b2e2]"
                    >
                      <option>Computer Science & AI</option>
                      <option>Biomedical Engineering</option>
                      <option>Molecular & Cellular Biology</option>
                      <option>Renewable Energy Engineering</option>
                      <option>Cognitive Neuroscience</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Research Field of Interest</label>
                    <input
                      type="text"
                      value={uropTopic}
                      onChange={(e) => setUropTopic(e.target.value)}
                      placeholder="e.g. CRISPR gene therapy, Quantum cryptography..."
                      required
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-[#00b2e2]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#d02433] hover:bg-[#b01b28] text-white font-bold py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Research Match Profile
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
