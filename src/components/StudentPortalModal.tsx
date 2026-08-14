import React, { useState } from 'react';
import {
  X,
  User,
  GraduationCap,
  Calendar,
  BookOpen,
  CreditCard,
  Award,
  Bell,
  Download,
  ExternalLink,
  CheckCircle2,
  Clock,
  Sparkles,
  FileText,
  DollarSign,
  Coffee,
} from 'lucide-react';
import { MOCK_STUDENT_USER } from '../data/mockUniversityData';

interface StudentPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StudentPortalModal: React.FC<StudentPortalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'audit' | 'finances' | 'advising'>('overview');
  const [advisorRequested, setAdvisorRequested] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState('2026-09-04');
  const [appointmentTopic, setAppointmentTopic] = useState('Spring 2027 Course Registration & Thesis Proposal');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Portal Header */}
        <div className="bg-[#0a233f] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={MOCK_STUDENT_USER.avatar}
                alt={MOCK_STUDENT_USER.name}
                className="w-12 h-12 rounded-full border-2 border-[#00b2e2] object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-[#0a233f] rounded-full"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold font-serif">{MOCK_STUDENT_USER.name}</h3>
                <span className="text-xs bg-[#00b2e2]/20 text-[#00b2e2] font-semibold px-2 py-0.5 rounded border border-[#00b2e2]/30">
                  {MOCK_STUDENT_USER.id}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {MOCK_STUDENT_USER.major} • Minor in {MOCK_STUDENT_USER.minor} ({MOCK_STUDENT_USER.year})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex text-xs bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700">
              GPA: <strong className="text-emerald-400 ml-1">{MOCK_STUDENT_USER.gpa}</strong>
            </span>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Portal Navigation Tabs */}
        <div className="bg-slate-100 px-6 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <GraduationCap className="w-4 h-4" /> Overview & Schedule
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'courses'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-4 h-4" /> Enrolled Courses
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'audit'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4" /> Degree Audit ({MOCK_STUDENT_USER.creditsCompleted}/120 Cr)
          </button>
          <button
            onClick={() => setActiveTab('finances')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'finances'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <CreditCard className="w-4 h-4" /> Campus Card & Aid
          </button>
          <button
            onClick={() => setActiveTab('advising')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'advising'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4" /> Academic Advising
          </button>
        </div>

        {/* Tab Content Area */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50/50">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Quick Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500 block">Cumulative GPA</span>
                  <span className="text-2xl font-bold text-[#0a233f]">{MOCK_STUDENT_USER.gpa}</span>
                  <span className="text-[11px] text-emerald-600 block mt-0.5 font-medium">Dean's Honor Roll</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500 block">Earned Credits</span>
                  <span className="text-2xl font-bold text-[#0a233f]">{MOCK_STUDENT_USER.creditsCompleted}</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">65% of Degree Done</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500 block">Meal Swipes Left</span>
                  <span className="text-2xl font-bold text-[#00b2e2]">{MOCK_STUDENT_USER.mealSwipes}</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Renews Weekly</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs font-semibold text-slate-500 block">Dining Dollars</span>
                  <span className="text-2xl font-bold text-amber-600">{MOCK_STUDENT_USER.diningDollars}</span>
                  <span className="text-[11px] text-slate-500 block mt-0.5">Campus Cafes & Union</span>
                </div>
              </div>

              {/* Weekly Schedule Preview */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#00b2e2]" /> Fall 2026 Active Schedule
                  </h4>
                  <span className="text-xs font-semibold text-slate-500">16 Credit Hours</span>
                </div>

                <div className="space-y-2.5">
                  {MOCK_STUDENT_USER.currentCourses.map((c) => (
                    <div
                      key={c.code}
                      className="p-3 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200/80 flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="px-2 py-1 bg-[#0a233f] text-white rounded text-xs font-bold font-mono">
                          {c.code}
                        </span>
                        <div>
                          <h5 className="text-xs font-bold text-slate-800">{c.name}</h5>
                          <span className="text-[11px] text-slate-500">{c.time} • Room: {c.location}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                          {c.grade}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Action Alerts */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <Bell className="w-4 h-4 text-amber-500" /> Action Items & Notifications
                </h4>
                <div className="space-y-2">
                  {MOCK_STUDENT_USER.notifications.map((n) => (
                    <div key={n.id} className="flex items-start gap-3 p-3 bg-amber-50/60 border border-amber-200/60 rounded-lg text-xs">
                      <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-800">{n.text}</p>
                        <span className="text-[10px] text-slate-400">{n.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-900">Registered Course Catalog</h4>
                  <p className="text-xs text-slate-500">Access Canvas LMS, syllabi, assignment submissions, and instructor office hours.</p>
                </div>
                <button className="text-xs bg-[#0a233f] text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-[#163a63] transition-colors flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5" /> Download Syllabus Packet
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_STUDENT_USER.currentCourses.map((c) => (
                  <div key={c.code} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0a233f] font-mono bg-blue-100 px-2 py-0.5 rounded">
                        {c.code}
                      </span>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        Grade: {c.grade}
                      </span>
                    </div>
                    <h5 className="text-sm font-bold text-slate-900">{c.name}</h5>
                    <p className="text-xs text-slate-600">Meeting: {c.time} in {c.location}</p>
                    <div className="pt-2 flex gap-2">
                      <button className="text-xs text-[#0a233f] font-semibold hover:underline flex items-center gap-1">
                        Open LMS <ExternalLink className="w-3 h-3" />
                      </button>
                      <span className="text-slate-300">•</span>
                      <button className="text-xs text-slate-600 hover:text-slate-900">
                        View Grades
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'audit' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-6">
              <div>
                <h4 className="text-base font-bold text-slate-900">Degree Progress Audit (B.S. in Computer Science)</h4>
                <p className="text-xs text-slate-500">Anticipated Graduation: May 2028 • Catalog Year: 2024-2025</p>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-slate-700">Total Program Completion (78 / 120 Credits)</span>
                  <span className="text-[#00b2e2]">65% Completed</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#0a233f] to-[#00b2e2] rounded-full w-[65%]"></div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Core Computer Science Sequence (32/32 Credits)
                    </span>
                    <span className="text-emerald-700">COMPLETED</span>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5 text-amber-700">
                      <Clock className="w-4 h-4" /> Upper Division CS Electives (16/24 Credits)
                    </span>
                    <span className="text-amber-700">IN PROGRESS</span>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" /> Mathematics & Physical Sciences (20/20 Credits)
                    </span>
                    <span className="text-emerald-700">COMPLETED</span>
                  </div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1.5 text-slate-600">
                      <BookOpen className="w-4 h-4" /> Senior Capstone Project (0/4 Credits)
                    </span>
                    <span className="text-slate-500">SCHEDULED FOR FALL 2027</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'finances' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-900">Student Account & Financial Services</h4>
                  <p className="text-xs text-slate-500">Student ID: {MOCK_STUDENT_USER.id} • Bursar Office</p>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  Account in Good Standing
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-xs text-slate-500 block">Current Balance Due</span>
                  <span className="text-2xl font-bold text-emerald-600">$0.00</span>
                  <span className="text-[11px] text-slate-500 block mt-1">Paid in full for Fall 2026</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-xs text-slate-500 block">Active Scholarships</span>
                  <span className="text-2xl font-bold text-[#0a233f]">$8,000 / yr</span>
                  <span className="text-[11px] text-slate-500 block mt-1">Dean’s Merit Award</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-xs text-slate-500 block">Campus Card Balance</span>
                  <span className="text-2xl font-bold text-amber-600">{MOCK_STUDENT_USER.diningDollars}</span>
                  <span className="text-[11px] text-slate-500 block mt-1">+ {MOCK_STUDENT_USER.mealSwipes} Meal Swipes</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'advising' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <h4 className="text-base font-bold text-slate-900">Academic Advising Hub</h4>
                <p className="text-xs text-slate-500">Assigned Faculty Advisor: <strong>{MOCK_STUDENT_USER.advisor}</strong></p>
              </div>

              {advisorRequested ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <h5 className="text-sm font-bold text-emerald-900">Advising Session Requested!</h5>
                  <p className="text-xs text-emerald-700">
                    A confirmation invite has been emailed to {MOCK_STUDENT_USER.email} for <strong>{appointmentDate}</strong>.
                  </p>
                  <button
                    onClick={() => setAdvisorRequested(false)}
                    className="text-xs text-emerald-800 underline font-semibold mt-2"
                  >
                    Schedule another session
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAdvisorRequested(true);
                  }}
                  className="space-y-4 max-w-md"
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Select Consultation Date</label>
                    <input
                      type="date"
                      value={appointmentDate}
                      onChange={(e) => setAppointmentDate(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Advising Discussion Topic</label>
                    <input
                      type="text"
                      value={appointmentTopic}
                      onChange={(e) => setAppointmentTopic(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Confirm Advising Appointment
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        {/* Portal Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Logged in as: <strong>Alexandria Vance-Morgan</strong> (Student)</span>
          <button
            onClick={onClose}
            className="text-xs text-slate-600 hover:text-slate-900 font-semibold px-3 py-1 rounded bg-slate-200 cursor-pointer"
          >
            Close Portal
          </button>
        </div>
      </div>
    </div>
  );
};
