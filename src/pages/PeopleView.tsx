import React, { useState } from 'react';
import {
  Users,
  Search,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Award,
  Calendar,
  X,
  ExternalLink,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { FacultyMember } from '../types';
import { FACULTY_DATA } from '../data/mockUniversityData';

export const PeopleView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMember | null>(null);

  const departments = [
    'All',
    'Computer Science & Engineering',
    'Bioengineering & Precision Medicine',
    'Molecular & Cellular Biology',
    'Economics & Data Science',
    'School of Architecture & Urban Design',
    'Electrical & Energy Engineering',
  ];

  const filteredFaculty = FACULTY_DATA.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.researchInterests.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDept = selectedDepartment === 'All' || f.department === selectedDepartment;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            Faculty & Staff Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Distinguished Faculty & Scholars
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            Connect with our world-renowned educators, Nobel laureates, Fulbright fellows, and academic researchers who mentor students across all disciplines.
          </p>
        </div>
      </section>

      {/* Directory Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search faculty by name, department, or research keyword..."
                className="w-full text-xs p-2.5 pl-9 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
              />
            </div>

            <div>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium text-slate-700"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>
                    {d === 'All' ? 'All Academic Departments' : d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>Showing <strong>{filteredFaculty.length}</strong> faculty members</span>
            {(searchQuery || selectedDepartment !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDepartment('All');
                }}
                className="text-[#0a233f] hover:underline font-semibold"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* Faculty Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFaculty.map((f) => (
            <div
              key={f.id}
              onClick={() => setSelectedFaculty(f)}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all group cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={f.image}
                    alt={f.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-slate-200 group-hover:border-[#00b2e2] transition-colors shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0a233f] transition-colors">
                      {f.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#00b2e2]">{f.title}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{f.department}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {f.bio}
                </p>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Research Focus
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {f.researchInterests.slice(0, 3).map((r) => (
                      <span
                        key={r}
                        className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" /> {f.office}
                </span>
                <span className="text-[#0a233f] font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  View Profile <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty Profile Modal */}
      {selectedFaculty && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
            <div className="bg-[#0a233f] text-white p-6 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={selectedFaculty.image}
                  alt={selectedFaculty.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-white/40 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-xl font-bold font-serif">{selectedFaculty.name}</h3>
                  <p className="text-xs text-[#00b2e2] font-semibold">{selectedFaculty.title}</p>
                  <p className="text-xs text-slate-300">{selectedFaculty.department}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedFaculty(null)}
                className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              {/* Contact and Office Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex items-center gap-2 text-slate-700">
                  <Mail className="w-4 h-4 text-[#00b2e2]" />
                  <span>{selectedFaculty.email}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="w-4 h-4 text-[#00b2e2]" />
                  <span>{selectedFaculty.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <MapPin className="w-4 h-4 text-[#00b2e2]" />
                  <span>{selectedFaculty.office}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Calendar className="w-4 h-4 text-[#00b2e2]" />
                  <span>Office Hours: {selectedFaculty.officeHours}</span>
                </div>
              </div>

              {/* Biography */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-1">
                  Biography & Scholarly Background
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedFaculty.bio}
                </p>
                <div className="mt-2 text-xs text-slate-500">
                  <strong>Education:</strong> {selectedFaculty.education.join(' • ')}
                </div>
              </div>

              {/* Research Focus */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                  Areas of Specialization
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedFaculty.researchInterests.map((r) => (
                    <span key={r} className="text-xs bg-blue-50 text-[#0a233f] font-semibold px-2.5 py-1 rounded-md border border-blue-200">
                      {r}
                    </span>
                  ))}
                </div>
              </div>

              {/* Selected Publications */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">
                  Key Publications & Papers
                </h4>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  {selectedFaculty.publications.map((pub) => (
                    <li key={pub} className="bg-slate-50 p-2.5 rounded border border-slate-200">
                      📄 {pub}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  onClick={() => alert(`Email composition opened to ${selectedFaculty.email}`)}
                  className="bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
