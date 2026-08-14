import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  CheckCircle2,
  DollarSign,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  FileText,
  HelpCircle,
  Phone,
  Mail,
} from 'lucide-react';
import { TuitionCalculator } from '../components/TuitionCalculator';

interface AdmissionsViewProps {
  onOpenApplyModal: () => void;
  onOpenVirtualTour: () => void;
}

export const AdmissionsView: React.FC<AdmissionsViewProps> = ({
  onOpenApplyModal,
  onOpenVirtualTour,
}) => {
  const [activePathway, setActivePathway] = useState<'freshman' | 'transfer' | 'international' | 'graduate'>('freshman');
  const [tourDate, setTourDate] = useState('2026-09-15');
  const [tourSession, setTourSession] = useState('10:00 AM Walking Tour + Admissions Q&A');
  const [tourBooked, setTourBooked] = useState(false);

  return (
    <div className="space-y-16 pb-16">
      {/* Admissions Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            Office of Undergraduate & Graduate Admissions
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Join the Next Generation of Leaders
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            Crestview practices holistic admissions. We evaluate your curiosity, character, academic trajectory, and drive to make a difference.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={onOpenApplyModal}
              className="bg-[#d02433] hover:bg-[#b01b28] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Start Your Application
            </button>
            <button
              onClick={onOpenVirtualTour}
              className="bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl border border-white/20 transition-all cursor-pointer"
            >
              Explore 360° Virtual Tour
            </button>
          </div>
        </div>
      </section>

      {/* Admissions Pathways Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2]">
            Tailored Requirements
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
            Select Your Application Pathway
          </h2>
        </div>

        <div className="flex justify-center">
          <div className="bg-slate-100 p-1.5 rounded-2xl inline-flex gap-1 overflow-x-auto max-w-full text-xs font-bold">
            <button
              onClick={() => setActivePathway('freshman')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activePathway === 'freshman'
                  ? 'bg-[#0a233f] text-white shadow'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              First-Year Freshman
            </button>
            <button
              onClick={() => setActivePathway('transfer')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activePathway === 'transfer'
                  ? 'bg-[#0a233f] text-white shadow'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              Transfer Students
            </button>
            <button
              onClick={() => setActivePathway('international')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activePathway === 'international'
                  ? 'bg-[#0a233f] text-white shadow'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              International Scholars
            </button>
            <button
              onClick={() => setActivePathway('graduate')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activePathway === 'graduate'
                  ? 'bg-[#0a233f] text-white shadow'
                  : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              Graduate / Master's / Ph.D.
            </button>
          </div>
        </div>

        {/* Requirements Details Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          {activePathway === 'freshman' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-xl font-bold font-serif text-[#0a233f]">
                    First-Year Freshman Requirements
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">For students currently in high school or graduating this academic year.</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                  Test-Optional for 2026-2027
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">1. High School Preparation</h4>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li>• 4 Years of English</li>
                    <li>• 4 Years of Mathematics (Algebra II+)</li>
                    <li>• 3 Years of Laboratory Sciences</li>
                    <li>• 2 Years of Foreign Language & History</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">2. Required Materials</h4>
                  <ul className="text-xs text-slate-600 space-y-1.5">
                    <li>• Completed Online Application</li>
                    <li>• Official High School Transcripts</li>
                    <li>• Personal Statement Essay (500 Words)</li>
                    <li>• 2 Teacher / Counselor Recommendations</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">3. Standardized Testing</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    SAT / ACT scores are optional. Students who submit scores will have them evaluated as complementary context, but non-submitters are never disadvantaged.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activePathway === 'transfer' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold font-serif text-[#0a233f]">
                  Transfer Admission Guidelines
                </h3>
                <p className="text-xs text-slate-500 mt-1">For students with 24+ transferable college semester credits.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600">
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block text-sm">Transfer Eligibility</strong>
                  <p>Minimum cumulative college GPA of 2.80 across all accredited institutions attended. Transfer credits articulate seamlessly through our California & National Transfer Course Equivalency Matrix.</p>
                </div>
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block text-sm">Articulation & Guarantees</strong>
                  <p>Guaranteed Admission Agreements (TAG) available for California Community College students completing Associate Degrees for Transfer (ADT).</p>
                </div>
              </div>
            </div>
          )}

          {activePathway === 'international' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold font-serif text-[#0a233f]">
                  International Applicants & F-1 Visa Support
                </h3>
                <p className="text-xs text-slate-500 mt-1">Crestview welcomes students from over 64 nations worldwide.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600">
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block text-sm">English Language Proficiency</strong>
                  <p>Accepted certifications: TOEFL iBT (minimum 90), IELTS Academic (minimum 7.0), or Duolingo English Test (minimum 120).</p>
                </div>
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <strong className="text-slate-900 block text-sm">I-20 & Visa Processing</strong>
                  <p>Dedicated International Student Services Office assists with SEVIS I-20 issuance, OPT/CPT work authorizations, and airport greeting.</p>
                </div>
              </div>
            </div>
          )}

          {activePathway === 'graduate' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-bold font-serif text-[#0a233f]">
                  Graduate & Doctoral Admissions
                </h3>
                <p className="text-xs text-slate-500 mt-1">For Master of Science, MBA, and Ph.D. fellowship programs.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <strong className="text-slate-900 block">Undergraduate Degree</strong>
                  <p>Accredited Bachelor's degree with a minimum cumulative GPA of 3.0 on a 4.0 scale.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <strong className="text-slate-900 block">GRE / GMAT Policy</strong>
                  <p>GRE/GMAT requirements vary by department; waived for applicants with relevant technical experience.</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                  <strong className="text-slate-900 block">Fellowships & Funding</strong>
                  <p>Ph.D. candidates receive guaranteed 5-year tuition remission and living stipends.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Deadlines & Key Dates Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#d02433]">
            Key Dates
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
            Application & Financial Aid Deadlines
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-[#d02433] uppercase tracking-wider block">Nov 1, 2026</span>
            <h4 className="text-sm font-bold text-slate-900">Early Action / Priority</h4>
            <p className="text-xs text-slate-500">Non-binding priority review. Decisions released December 15.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-[#0a233f] uppercase tracking-wider block">Jan 15, 2027</span>
            <h4 className="text-sm font-bold text-slate-900">Regular Decision</h4>
            <p className="text-xs text-slate-500">Main application deadline for all undergraduate programs.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">Feb 15, 2027</span>
            <h4 className="text-sm font-bold text-slate-900">FAFSA Priority Deadline</h4>
            <p className="text-xs text-slate-500">School code 008492 for maximum institutional grant eligibility.</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block">May 1, 2027</span>
            <h4 className="text-sm font-bold text-slate-900">National Candidate Reply</h4>
            <p className="text-xs text-slate-500">Final enrollment deposit and housing priority reservation date.</p>
          </div>
        </div>
      </section>

      {/* Embedded Net Price & Tuition Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TuitionCalculator />
      </section>

      {/* Visit Campus & In-Person Tour Booking */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2] block">
              Experience Crestview in Person
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
              Schedule Your Guided Campus Visit
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Led by current student ambassadors, our 90-minute walking tours cover historic academic halls, research labs, dining facilities, and residence suites.
            </p>

            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Complimentary visitor parking at Welcome Pavilion Garage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Free meal voucher to experience the Horizon Dining Hall</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Optional 30-min one-on-one session with faculty in your major</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
            {tourBooked ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold font-serif text-slate-900">Campus Tour Confirmed!</h4>
                <p className="text-xs text-slate-600">
                  Your reservation for <strong>{tourDate}</strong> ({tourSession}) has been registered. A visitor parking pass has been emailed to you.
                </p>
                <button
                  onClick={() => setTourBooked(false)}
                  className="text-xs font-bold text-[#0a233f] underline"
                >
                  Book another date
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setTourBooked(true);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Select Tour Date</label>
                  <input
                    type="date"
                    value={tourDate}
                    onChange={(e) => setTourDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Select Tour Slot</label>
                  <select
                    value={tourSession}
                    onChange={(e) => setTourSession(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white font-medium"
                  >
                    <option>10:00 AM Walking Tour + Admissions Q&A</option>
                    <option>1:30 PM Engineering & STEM Focused Tour</option>
                    <option>3:00 PM Twilight Campus Tour & Dining Pass</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Reserve Tour Pass
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
