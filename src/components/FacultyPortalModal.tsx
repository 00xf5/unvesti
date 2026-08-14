import React, { useState } from 'react';
import {
  X,
  Briefcase,
  Users,
  Award,
  FileCheck,
  Building,
  Download,
  Calendar,
  CheckCircle,
} from 'lucide-react';
import { FACULTY_DATA } from '../data/mockUniversityData';

interface FacultyPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FacultyPortalModal: React.FC<FacultyPortalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const currentFaculty = FACULTY_DATA[1]; // Prof. David Chen
  const [activeTab, setActiveTab] = useState<'classes' | 'grants' | 'grades' | 'services'>('classes');
  const [submittedGrade, setSubmittedGrade] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#061628] text-white p-5 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-4">
            <img
              src={currentFaculty.image}
              alt={currentFaculty.name}
              className="w-12 h-12 rounded-full border-2 border-amber-400 object-cover"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold font-serif">{currentFaculty.name}</h3>
                <span className="text-xs bg-amber-400/20 text-amber-300 font-semibold px-2 py-0.5 rounded border border-amber-400/30">
                  Faculty Hub
                </span>
              </div>
              <p className="text-xs text-slate-300">{currentFaculty.title} • {currentFaculty.department}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-100 px-6 border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('classes')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'classes'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" /> Teaching & Rosters (CS 101, CS 380)
          </button>
          <button
            onClick={() => setActiveTab('grants')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'grants'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4" /> Research Grants & Lab Ledger ($3.2M Active)
          </button>
          <button
            onClick={() => setActiveTab('grades')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'grades'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <FileCheck className="w-4 h-4" /> Grade Roster Entry
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`py-3 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'services'
                ? 'border-[#0a233f] text-[#0a233f]'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <Building className="w-4 h-4" /> Faculty Governance & Workday
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-50/50">
          {activeTab === 'classes' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900">Current Assigned Courses (Fall 2026)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs font-mono bg-blue-100 text-[#0a233f] px-2 py-0.5 rounded">
                      CS 101 • Section 01
                    </span>
                    <span className="text-xs text-slate-500">180 / 200 Enrolled</span>
                  </div>
                  <h5 className="font-bold text-sm text-slate-900">Intro to Computer Systems</h5>
                  <p className="text-xs text-slate-500">Schedule: Mon/Wed 10:00 AM - 11:30 AM (Auditorium Magna)</p>
                  <div className="pt-2 flex gap-2">
                    <button className="text-xs bg-[#0a233f] text-white px-3 py-1 rounded font-semibold flex items-center gap-1">
                      <Download className="w-3 h-3" /> Export Roster (.CSV)
                    </button>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs font-mono bg-blue-100 text-[#0a233f] px-2 py-0.5 rounded">
                      CS 380 • Section 01
                    </span>
                    <span className="text-xs text-slate-500">120 / 120 (Waitlist 8)</span>
                  </div>
                  <h5 className="font-bold text-sm text-slate-900">Artificial Intelligence & ML</h5>
                  <p className="text-xs text-slate-500">Schedule: Mon/Wed 2:00 PM - 3:30 PM (Turing Hall 104)</p>
                  <div className="pt-2 flex gap-2">
                    <button className="text-xs bg-[#0a233f] text-white px-3 py-1 rounded font-semibold flex items-center gap-1">
                      <Download className="w-3 h-3" /> Export Roster (.CSV)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'grants' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="text-base font-bold text-slate-900">Sponsored Research Ledger & Fellowships</h4>
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">NSF Award #24089: Distributed Edge Intelligence</h5>
                    <p className="text-[11px] text-slate-500">Funding: $1,850,000 • Period: 2024 - 2028</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded">Active</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">DARPA Autonomous Agent Verification Grant</h5>
                    <p className="text-[11px] text-slate-500">Funding: $1,400,000 • Period: 2025 - 2027</p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded">Active</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'grades' && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h4 className="text-base font-bold text-slate-900">Midterm Grade Approval & Registrar Submissions</h4>
              {submittedGrade ? (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-center text-xs space-y-2">
                  <CheckCircle className="w-8 h-8 mx-auto text-emerald-600" />
                  <p className="font-bold">CS 380 Midterm Grades Successfully Submitted to University Registrar!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">Pending grade submission deadline: <strong>October 15, 2026 @ 5:00 PM</strong></p>
                  <button
                    onClick={() => setSubmittedGrade(true)}
                    className="bg-[#0a233f] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#163a63] cursor-pointer"
                  >
                    Submit Official Grades for CS 380
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'services' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200">
                <h5 className="font-bold text-xs text-slate-900 mb-1">Workday HR & Benefits</h5>
                <p className="text-xs text-slate-500 mb-3">View pay stubs, health insurance enrollment, and retirement plans.</p>
                <button className="text-xs text-[#0a233f] font-bold hover:underline">Launch Workday →</button>
              </div>
              <div className="bg-white p-4 rounded-xl border border-slate-200">
                <h5 className="font-bold text-xs text-slate-900 mb-1">Campus Room Reservation (EMS)</h5>
                <p className="text-xs text-slate-500 mb-3">Book conference rooms, seminar halls, and laboratory blocks.</p>
                <button className="text-xs text-[#0a233f] font-bold hover:underline">Reserve Room →</button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-100 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Logged in as: <strong>Prof. David Chen</strong> (Faculty ID: FAC-842)</span>
          <button
            onClick={onClose}
            className="text-xs text-slate-600 hover:text-slate-900 font-semibold px-3 py-1 rounded bg-slate-200 cursor-pointer"
          >
            Close Faculty Hub
          </button>
        </div>
      </div>
    </div>
  );
};
