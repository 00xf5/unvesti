import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileText,
  Sparkles,
  Calendar,
  DollarSign,
  Download,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { MAJORS_DATA } from '../data/mockUniversityData';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ApplyModal: React.FC<ApplyModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [appId, setAppId] = useState('');

  // Form states
  const [applicantType, setApplicantType] = useState('First-Year Freshman');
  const [startTerm, setStartTerm] = useState('Fall 2027 (Priority Deadline Nov 1)');
  const [selectedMajor, setSelectedMajor] = useState(MAJORS_DATA[0].id);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [gpa, setGpa] = useState('3.85');
  const [satActOptional, setSatActOptional] = useState(true);
  const [essayText, setEssayText] = useState('');
  const [needFinancialAid, setNeedFinancialAid] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `CVU-${Math.floor(100000 + Math.random() * 900000)}`;
    setAppId(generatedId);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    setFirstName('');
    setLastName('');
    setEmail('');
    setEssayText('');
  };

  const selectedMajorObj = MAJORS_DATA.find((m) => m.id === selectedMajor) || MAJORS_DATA[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#0a233f] text-white p-6 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#d02433] flex items-center justify-center shadow">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-serif">Undergraduate & Graduate Application</h3>
              <p className="text-xs text-slate-300">Crestview University Office of Admissions</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Wizard Progress bar */}
        {!submitted && (
          <div className="bg-slate-100 px-6 py-3 border-b border-slate-200">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-2">
              <span className={step >= 1 ? 'text-[#0a233f] font-bold' : ''}>1. Program of Study</span>
              <span className={step >= 2 ? 'text-[#0a233f] font-bold' : ''}>2. Applicant Info</span>
              <span className={step >= 3 ? 'text-[#0a233f] font-bold' : ''}>3. Personal Statement</span>
              <span className={step >= 4 ? 'text-[#0a233f] font-bold' : ''}>4. Review & Submit</span>
            </div>
            <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#d02433] transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 bg-slate-50/50">
          {submitted ? (
            <div className="text-center py-6 space-y-5 max-w-xl mx-auto">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-2xl font-bold font-serif text-slate-900">Application Submitted!</h4>
                <p className="text-sm text-slate-600 mt-1">
                  Congratulations, <strong>{firstName || 'Future Hawk'} {lastName}</strong>! Your application for <strong>{selectedMajorObj.name} ({selectedMajorObj.degree})</strong> has been received.
                </p>
              </div>

              {/* Application Details Card */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm text-left space-y-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Application Tracking ID</span>
                  <span className="font-mono text-sm font-bold text-[#0a233f] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    {appId}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                  <div>
                    <span className="text-slate-400 block">Intended Term</span>
                    <strong>{startTerm}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Academic College</span>
                    <strong>{selectedMajorObj.college}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Decision Notification</span>
                    <strong>December 15, 2026</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Financial Aid Status</span>
                    <strong>{needFinancialAid ? 'FAFSA Evaluation In Review' : 'Self-Funded'}</strong>
                  </div>
                </div>
              </div>

              {/* Next Steps Checklist */}
              <div className="bg-slate-100 p-4 rounded-xl text-left space-y-2">
                <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Next Required Items</h5>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-[10px] font-bold">1</span>
                    Send official high school / college transcripts to admissions@crestview.edu
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-[10px] font-bold">2</span>
                    Submit 2 Letters of Recommendation through the Crestview Applicant Portal
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-slate-300 text-slate-700 flex items-center justify-center text-[10px] font-bold">3</span>
                    Complete FAFSA using Federal School Code: <strong>008492</strong>
                  </li>
                </ul>
              </div>

              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Summary
                </button>
                <button
                  onClick={onClose}
                  className="bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-5 py-2.5 rounded-lg cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 font-serif">Step 1: Choose Your Program of Study</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Applicant Classification</label>
                      <select
                        value={applicantType}
                        onChange={(e) => setApplicantType(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white"
                      >
                        <option>First-Year Freshman (High School Senior)</option>
                        <option>Transfer Student (From 2-year / 4-year)</option>
                        <option>Graduate Master's Applicant</option>
                        <option>Doctoral / Ph.D. Fellowship Candidate</option>
                        <option>International Applicant (F-1 Visa)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Target Entry Term</label>
                      <select
                        value={startTerm}
                        onChange={(e) => setStartTerm(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white"
                      >
                        <option>Fall 2027 (Priority Deadline: Nov 1)</option>
                        <option>Fall 2027 (Regular Decision: Jan 15)</option>
                        <option>Spring 2027 (Deadline: Oct 1)</option>
                        <option>Summer 2027 Session</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Select Intended Major / Degree</label>
                    <select
                      value={selectedMajor}
                      onChange={(e) => setSelectedMajor(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium"
                    >
                      {MAJORS_DATA.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.degree}) — {m.college}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Major highlight summary card */}
                  <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-4">
                    <img
                      src={selectedMajorObj.image}
                      alt={selectedMajorObj.name}
                      className="w-24 h-24 rounded-lg object-cover shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold bg-blue-100 text-[#0a233f] px-2 py-0.5 rounded">
                          {selectedMajorObj.degree}
                        </span>
                        {selectedMajorObj.stemDesignated && (
                          <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                            STEM Designated
                          </span>
                        )}
                      </div>
                      <h5 className="text-sm font-bold text-slate-900">{selectedMajorObj.name}</h5>
                      <p className="text-xs text-slate-600 line-clamp-2">{selectedMajorObj.description}</p>
                      <span className="text-xs text-emerald-700 font-semibold block">
                        Median Career Starting Salary: {selectedMajorObj.medianStartingSalary}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 font-serif">Step 2: Personal & Academic Background</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">First Name *</label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="e.g. Jordan"
                        required
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Last Name *</label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="e.g. Sterling"
                        required
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jordan.sterling@email.com"
                        required
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Cumulative High School/College GPA</label>
                      <input
                        type="text"
                        value={gpa}
                        onChange={(e) => setGpa(e.target.value)}
                        placeholder="e.g. 3.85"
                        className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-slate-200 space-y-3">
                    <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-800">
                      <input
                        type="checkbox"
                        checked={satActOptional}
                        onChange={(e) => setSatActOptional(e.target.checked)}
                        className="rounded text-[#0a233f] focus:ring-0"
                      />
                      <span>Test-Optional Pathway (Do not require SAT / ACT scores for admission)</span>
                    </label>

                    <label className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-slate-800">
                      <input
                        type="checkbox"
                        checked={needFinancialAid}
                        onChange={(e) => setNeedFinancialAid(e.target.checked)}
                        className="rounded text-[#0a233f] focus:ring-0"
                      />
                      <span>I intend to apply for Need-Based Financial Aid or Merit Scholarships</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 font-serif">Step 3: Personal Statement & Goals</h4>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Personal Essay Prompt (Max 500 words)
                    </label>
                    <p className="text-xs text-slate-500 mb-2">
                      <em>"Describe a significant challenge, inquiry, or experience that has shaped your academic ambition and why Crestview University is the optimal place to pursue it."</em>
                    </p>
                    <textarea
                      rows={7}
                      value={essayText}
                      onChange={(e) => setEssayText(e.target.value)}
                      placeholder="Share your personal narrative, leadership experiences, research curiosity, and long-term aspirations..."
                      className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white leading-relaxed"
                    />
                  </div>

                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Holistic Admissions Review:</strong> Crestview evaluates students beyond numbers, looking for intellectual vitality, resilience, and ethical leadership.
                    </span>
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {step === 4 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-slate-900 font-serif">Step 4: Review Application & Certify</h4>
                  
                  <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-slate-400 block">Applicant Name</span>
                        <strong className="text-slate-800 text-sm">{firstName || 'Not provided'} {lastName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Contact Email</span>
                        <strong className="text-slate-800">{email || 'Not provided'}</strong>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <span className="text-slate-400 block">Selected Degree Program</span>
                        <strong className="text-[#0a233f]">{selectedMajorObj.name} ({selectedMajorObj.degree})</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Target Term</span>
                        <strong className="text-slate-800">{startTerm}</strong>
                      </div>
                    </div>

                    <div>
                      <span className="text-slate-400 block mb-1">Personal Statement Preview</span>
                      <p className="text-slate-600 bg-slate-50 p-2.5 rounded border border-slate-200 italic line-clamp-3">
                        {essayText || 'No statement provided (You may submit an updated version later via the applicant portal).'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>I certify that all information submitted in this application is true and complete.</span>
                  </div>
                </div>
              )}

              {/* Wizard Navigation Buttons */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep(step + 1)}
                    className="inline-flex items-center gap-1.5 bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Continue <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-[#d02433] hover:bg-[#b01b28] text-white text-xs font-bold px-6 py-2.5 rounded-lg shadow-lg hover:shadow-red-900/30 transition-all cursor-pointer"
                  >
                    <span>Submit Official Application</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
