import React, { useState } from 'react';
import {
  Home,
  Utensils,
  Users,
  Trophy,
  HeartPulse,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { STUDENT_CLUBS, RESIDENCE_HALLS, EVENTS_DATA } from '../data/mockUniversityData';

export const CampusLifeView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'housing' | 'dining' | 'clubs' | 'athletics' | 'wellness'>('housing');
  const [clubSearch, setClubSearch] = useState('');
  const [clubCategory, setClubCategory] = useState('All');

  const clubCategories = [
    'All',
    'Academic & Professional',
    'Arts & Media',
    'Community Service & Civic',
    'Sports & Outdoor Recreation',
    'Cultural & Identity',
  ];

  const filteredClubs = STUDENT_CLUBS.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(clubSearch.toLowerCase()) ||
      c.description.toLowerCase().includes(clubSearch.toLowerCase());
    const matchesCat = clubCategory === 'All' || c.category === clubCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-12 pb-16">
      {/* Campus Life Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            Student Experience & Community
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            A Vibrant, Inclusive Campus Community
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            From modern residential commons and award-winning dining to 180+ student organizations and Division I athletics, life at Crestview is dynamic, supportive, and engaging.
          </p>
        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex items-center gap-2 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('housing')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'housing'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Home className="w-4 h-4 text-[#00b2e2]" />
            <span>Residence Halls & Living</span>
          </button>

          <button
            onClick={() => setActiveTab('dining')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'dining'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Utensils className="w-4 h-4 text-amber-400" />
            <span>Dining & Meal Plans</span>
          </button>

          <button
            onClick={() => setActiveTab('clubs')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'clubs'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Users className="w-4 h-4 text-purple-400" />
            <span>180+ Student Clubs & Orgs</span>
          </button>

          <button
            onClick={() => setActiveTab('athletics')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'athletics'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Trophy className="w-4 h-4 text-emerald-400" />
            <span>Hawks Athletics & Recreation</span>
          </button>

          <button
            onClick={() => setActiveTab('wellness')}
            className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'wellness'
                ? 'bg-[#0a233f] text-white shadow'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <HeartPulse className="w-4 h-4 text-[#d02433]" />
            <span>Health & Well-Being</span>
          </button>
        </div>
      </section>

      {/* Tab 1: Residence Halls */}
      {activeTab === 'housing' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#00b2e2]">
              Residential Communities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0a233f]">
              Find Your Home on Campus
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              98% of first-year students live on campus in supportive Living-Learning Communities (LLCs).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESIDENCE_HALLS.map((hall) => (
              <div
                key={hall.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={hall.image}
                      alt={hall.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-[#0a233f] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-md shadow">
                      {hall.type}
                    </span>
                    <span className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-2 py-0.5 rounded">
                      Capacity: {hall.capacity} Beds
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="text-base font-bold font-serif text-slate-900">{hall.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{hall.description}</p>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                        Included Amenities
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {hall.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Rate: <strong className="text-[#0a233f]">{hall.ratesPerSemester}</strong></span>
                  <button
                    onClick={() => alert(`Submitted housing preference request for ${hall.name}.`)}
                    className="bg-slate-100 hover:bg-[#0a233f] hover:text-white text-[#0a233f] font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Select Dorm
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 2: Dining */}
      {activeTab === 'dining' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                Culinary Experience
              </span>
              <h2 className="text-2xl font-bold font-serif text-[#0a233f] mt-1">
                Campus Dining & Meal Plans
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Farm-to-fork sustainable dining featuring 4 all-you-care-to-eat commons, 12 retail cafes, Halal, Kosher, and allergen-certified prep stations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#0a233f] uppercase tracking-wider block">Plan A: Ultimate All-Access</span>
                <div className="text-2xl font-bold text-[#0a233f] font-serif">$2,950 <span className="text-xs font-normal text-slate-500">/ semester</span></div>
                <p className="text-xs text-slate-600">Unlimited entry to Horizon & Central Commons + $300 Dining Bucks for campus Starbucks & cafes.</p>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#0a233f] uppercase tracking-wider block">Plan B: 14 Meals / Week</span>
                <div className="text-2xl font-bold text-[#0a233f] font-serif">$2,450 <span className="text-xs font-normal text-slate-500">/ semester</span></div>
                <p className="text-xs text-slate-600">14 weekly meal swipes + $450 Dining Bucks. Ideal for upperclassmen & suite residents.</p>
              </div>

              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#0a233f] uppercase tracking-wider block">Plan C: Commuter Block 80</span>
                <div className="text-2xl font-bold text-[#0a233f] font-serif">$1,100 <span className="text-xs font-normal text-slate-500">/ semester</span></div>
                <p className="text-xs text-slate-600">80 flexible semester swipes + $250 Dining Bucks. Never expires during academic year.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tab 3: Clubs & Organizations */}
      {activeTab === 'clubs' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={clubSearch}
                  onChange={(e) => setClubSearch(e.target.value)}
                  placeholder="Search 180+ clubs & student groups..."
                  className="w-full text-xs p-2.5 pl-9 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                />
              </div>

              <div>
                <select
                  value={clubCategory}
                  onChange={(e) => setClubCategory(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium text-slate-700"
                >
                  {clubCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'All Club Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClubs.map((club) => (
              <div
                key={club.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-[#0a233f] px-2 py-0.5 rounded">
                      {club.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{club.membersCount} Members</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{club.name}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{club.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Meets: <strong>{club.meetingTimes.split('(')[0]}</strong></span>
                  <button
                    onClick={() => alert(`Joined ${club.name}! You will receive meeting invites at ${club.email}.`)}
                    className="bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Join Club
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 4: Athletics */}
      {activeTab === 'athletics' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-gradient-to-r from-[#0a233f] to-[#061628] text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d02433]">
              NCAA Division I • Big West Conference
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif">
              Home of the Crestview Hawks
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              16 varsity athletic programs, 24 national championships, and state-of-the-art training facilities including the 6,500-seat Hawks Pavilion Arena.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h4 className="text-base font-bold font-serif text-[#0a233f]">Men's Varsity Teams</h4>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex justify-between border-b border-slate-100 pb-1">
                  <span>Basketball</span> <strong>Ranked #18 Nationally</strong>
                </li>
                <li className="flex justify-between border-b border-slate-100 pb-1">
                  <span>Soccer</span> <strong>2024 Conference Champions</strong>
                </li>
                <li className="flex justify-between border-b border-slate-100 pb-1">
                  <span>Track & Field</span> <strong>3 Olympic Trial Qualifiers</strong>
                </li>
                <li className="flex justify-between">
                  <span>Swimming & Diving</span> <strong>Pac-West Finalists</strong>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <h4 className="text-base font-bold font-serif text-[#0a233f]">Women's Varsity Teams</h4>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex justify-between border-b border-slate-100 pb-1">
                  <span>Volleyball</span> <strong>NCAA Sweet 16 Contenders</strong>
                </li>
                <li className="flex justify-between border-b border-slate-100 pb-1">
                  <span>Basketball</span> <strong>3x Conference Tournament Champions</strong>
                </li>
                <li className="flex justify-between border-b border-slate-100 pb-1">
                  <span>Tennis</span> <strong>All-American Singles Champion</strong>
                </li>
                <li className="flex justify-between">
                  <span>Rowing / Crew</span> <strong>Henley Regatta Invitee</strong>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Tab 5: Health & Wellness */}
      {activeTab === 'wellness' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-xl font-bold font-serif text-[#0a233f]">
              Holistic Student Health & Wellness Center
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              All enrolled students have full access to primary medical care, mental health counseling, stress reduction workshops, and 24/7 crisis support at zero out-of-pocket copay.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <strong className="text-slate-900 block">Primary Medical Clinic</strong>
                <p className="text-slate-600">Urgent care, routine physicals, travel immunizations, and pharmacy.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <strong className="text-slate-900 block">Counseling & Psychological (CAPS)</strong>
                <p className="text-slate-600">Confidential individual therapy, group support circles, and mindfulness.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <strong className="text-slate-900 block">24/7 Crisis Hotline</strong>
                <p className="text-slate-600">Immediate confidential counselor support: (555) 019-HELP</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
