import React from 'react';
import {
  Award,
  Sparkles,
  BookOpen,
  History,
  ShieldCheck,
  Users,
  CheckCircle2,
  Quote,
  Building,
} from 'lucide-react';
import { UNIVERSITY_INFO, LEADERSHIP_DATA } from '../data/mockUniversityData';

export const AboutView: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      {/* About Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            About Crestview University
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            A Legacy of Truth, Discovery & Service
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            Founded in 1888, Crestview University has evolved from a pioneering regional academy into one of the nation's premier public research institutions.
          </p>
        </div>
      </section>

      {/* President's Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-3">
            <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-md border-4 border-slate-100">
              <img
                src={LEADERSHIP_DATA[0].image}
                alt={LEADERSHIP_DATA[0].name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif text-slate-900">{LEADERSHIP_DATA[0].name}</h3>
              <p className="text-xs text-[#0a233f] font-semibold">{LEADERSHIP_DATA[0].title}</p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <Quote className="w-10 h-10 text-[#00b2e2]/30" />
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
              "Empowering Minds to Shape a Better World"
            </h2>
            <div className="text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed">
              <p>
                At Crestview, our mission is anchored in fearless inquiry and public good. We believe that true academic excellence comes from bringing together diverse perspectives, challenging established paradigms, and applying rigor to the most pressing questions of our time.
              </p>
              <p>
                Whether developing next-generation clean energy matrices, decoding genomic therapies, or enriching our shared cultural tapestry through humanistic scholarship, our students and faculty embody a commitment to purpose-driven leadership.
              </p>
            </div>
            <div className="pt-2 text-xs font-serif font-bold text-slate-800">
              — Dr. Eleanor Vance, 14th President of Crestview University
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2]">
            Our Foundation
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
            Mission & Institutional Values
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0a233f] flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold font-serif text-slate-900">Uncompromising Rigor</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Fostering relentless intellectual curiosity, ethical scholarship, and evidence-based inquiry across every discipline.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold font-serif text-slate-900">Inclusive Community</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cultivating an equitable learning environment where diverse backgrounds, voices, and lived experiences thrive and lead.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold font-serif text-slate-900">Public Service & Impact</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Translating research discoveries directly into community prosperity, healthcare advancements, and global sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* University Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#d02433]">
            Our Heritage
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f] mt-1">
            Over a Century of Distinction
          </h2>
        </div>

        <div className="relative border-l-2 border-[#0a233f]/20 ml-4 pl-6 space-y-8">
          <div className="relative">
            <div className="w-3.5 h-3.5 rounded-full bg-[#d02433] absolute -left-[31px] top-1.5 ring-4 ring-white"></div>
            <span className="text-xs font-mono font-bold text-[#d02433]">1888</span>
            <h4 className="text-base font-bold text-slate-900 mt-0.5">Founding of Crestview Academy</h4>
            <p className="text-xs text-slate-600 mt-1">
              Established with an initial class of 42 scholars in agriculture, classical languages, and natural sciences.
            </p>
          </div>

          <div className="relative">
            <div className="w-3.5 h-3.5 rounded-full bg-[#0a233f] absolute -left-[31px] top-1.5 ring-4 ring-white"></div>
            <span className="text-xs font-mono font-bold text-[#0a233f]">1924</span>
            <h4 className="text-base font-bold text-slate-900 mt-0.5">Chartered as State University</h4>
            <p className="text-xs text-slate-600 mt-1">
              Construction of the iconic Sterling Memorial Library and expansion of engineering & medical faculties.
            </p>
          </div>

          <div className="relative">
            <div className="w-3.5 h-3.5 rounded-full bg-[#0a233f] absolute -left-[31px] top-1.5 ring-4 ring-white"></div>
            <span className="text-xs font-mono font-bold text-[#0a233f]">1976</span>
            <h4 className="text-base font-bold text-slate-900 mt-0.5">R1 Research Classification Awarded</h4>
            <p className="text-xs text-slate-600 mt-1">
              Designated as a top-tier research institution following pioneering breakthroughs in semiconductor physics.
            </p>
          </div>

          <div className="relative">
            <div className="w-3.5 h-3.5 rounded-full bg-[#00b2e2] absolute -left-[31px] top-1.5 ring-4 ring-white"></div>
            <span className="text-xs font-mono font-bold text-[#00b2e2]">2026 & Beyond</span>
            <h4 className="text-base font-bold text-slate-900 mt-0.5">The Century of Innovation Campaign</h4>
            <p className="text-xs text-slate-600 mt-1">
              Launch of the $1.2B endowment initiative, Quantum AI Institute, and zero-carbon sustainable campus master plan.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership & Administration Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2]">
            Governance
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f] mt-1">
            University Executive Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP_DATA.map((leader) => (
            <div
              key={leader.name}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3 text-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-2 border-slate-200 shadow-sm">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="text-sm font-bold font-serif text-slate-900">{leader.name}</h4>
                <p className="text-xs text-[#0a233f] font-semibold">{leader.title}</p>
                <p className="text-[11px] text-slate-500 mt-1">{leader.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accreditations & Compliance Ribbon */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100 rounded-2xl p-6 sm:p-8 border border-slate-200 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
            Official Accreditations & Institutional Certifications
          </span>
          <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-12 text-xs font-bold text-slate-700">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> WASC Senior College Commission (WSCUC)
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> ABET Engineering Accreditation
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> AACSB International Business
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> NAAB Architecture Accreditation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
