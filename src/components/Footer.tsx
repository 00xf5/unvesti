import React, { useState } from 'react';
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Shield,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  BookOpen,
  Globe,
  Award,
  HeartHandshake,
} from 'lucide-react';
import { PageRoute } from '../types';
import { UNIVERSITY_INFO } from '../data/mockUniversityData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenStudentPortal: () => void;
  onOpenFacultyPortal: () => void;
  onOpenApplyModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenStudentPortal,
  onOpenFacultyPortal,
  onOpenApplyModal,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="bg-[#061628] text-slate-300 border-t border-slate-800">
      {/* Top Pre-Footer Ribbon: Important Portals & Resources */}
      <div className="bg-[#0a233f] border-b border-slate-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            <button
              onClick={onOpenStudentPortal}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-xs font-semibold text-slate-200 flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <GraduationCap className="w-5 h-5 text-[#00b2e2]" />
              <span>Student Portal</span>
            </button>
            <button
              onClick={onOpenFacultyPortal}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-xs font-semibold text-slate-200 flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-amber-400" />
              <span>Faculty/Staff Hub</span>
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-xs font-semibold text-slate-200 flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <MapPin className="w-5 h-5 text-rose-400" />
              <span>Campus Map</span>
            </button>
            <button
              onClick={() => onNavigate('academics')}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-xs font-semibold text-slate-200 flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <Award className="w-5 h-5 text-purple-400" />
              <span>Degree Catalog</span>
            </button>
            <button
              onClick={() => onNavigate('research')}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 text-xs font-semibold text-slate-200 flex flex-col items-center gap-1.5 cursor-pointer"
            >
              <Globe className="w-5 h-5 text-emerald-400" />
              <span>Research Centers</span>
            </button>
            <button
              onClick={onOpenApplyModal}
              className="p-3 bg-[#d02433] hover:bg-[#b01b28] text-white rounded-xl transition-all text-xs font-bold flex flex-col items-center gap-1.5 shadow-lg cursor-pointer"
            >
              <HeartHandshake className="w-5 h-5" />
              <span>Apply Online</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: University Identity & Contact */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#0a233f] border border-[#00b2e2]/40 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-[#00b2e2]" />
              </div>
              <div>
                <span className="text-xl font-bold font-serif text-white tracking-tight">
                  CRESTVIEW UNIVERSITY
                </span>
                <p className="text-xs text-slate-400">Founded 1888 • Crestview Heights, CA</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              A premier public research institution dedicated to pioneering scholarship, world-class teaching, and cultivating ethical leaders for a changing world.
            </p>

            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00b2e2] shrink-0 mt-0.5" />
                <span>100 University Boulevard, Crestview Heights, CA 94025</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00b2e2] shrink-0" />
                <span>General: (555) 849-2000 | Admissions: (555) 849-2100</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00b2e2] shrink-0" />
                <span>admissions@crestview.edu</span>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2">
                Subscribe to Crestview Gazette & Updates
              </span>
              <form onSubmit={handleSubscribe} className="flex max-w-sm gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg px-3 py-2 flex-1 focus:outline-none focus:border-[#00b2e2]"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#00b2e2] hover:bg-cyan-600 text-[#061628] font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-2 animate-in fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully!
                </div>
              )}
            </div>
          </div>

          {/* Col 2: Academics & Admissions */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Academics & Admissions
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Undergraduate Programs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Graduate & Doctoral Studies
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admissions')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  How to Apply
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admissions')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Tuition & Financial Aid
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Course Bulletin & Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('admissions')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Schedule a Campus Tour
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('academics')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Academic Calendar 2026-27
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Campus Life */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Research & Campus
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('research')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Research Centers & Institutes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('research')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Undergraduate Research (UROP)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campus-life')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Housing & Residential Life
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campus-life')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Campus Dining Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campus-life')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Student Clubs & Greek Life
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('campus-life')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  Hawks Athletics & Recreation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#00b2e2] transition-colors cursor-pointer">
                  University News & Gazette
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Portals & Safety */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">
              Campus Resources
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={onOpenStudentPortal} className="text-[#00b2e2] hover:underline flex items-center gap-1 cursor-pointer">
                  Student Portal (LMS & Grades) <ExternalLink className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button onClick={onOpenFacultyPortal} className="hover:text-amber-400 flex items-center gap-1 cursor-pointer">
                  Faculty & Staff Workday <ExternalLink className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('people')} className="hover:text-white transition-colors cursor-pointer">
                  Faculty & Staff Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
                  IT Help Desk & Tech Support
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Campus Safety & Police: (555) 849-9111
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">
                  Title IX & Non-Discrimination
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">
                  Accessibility Services (WCAG AA)
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Land Acknowledgement & Accreditation */}
        <div className="mt-12 pt-8 border-t border-slate-800 text-xs text-slate-400 space-y-4">
          <p className="leading-relaxed">
            <strong className="text-slate-300">Land Acknowledgement:</strong> Crestview University recognizes that our campus is situated on the ancestral and unceded lands of the Indigenous peoples who have stewarded this territory for generations. We honor their enduring connection to these lands, waters, and communities.
          </p>
          <p className="leading-relaxed">
            <strong className="text-slate-300">Accreditation:</strong> Crestview University is accredited by the WASC Senior College and University Commission (WSCUC). Professional degree programs hold specialized accreditations including ABET (Engineering & Computing), AACSB (Business), CCNE (Nursing), and NAAB (Architecture).
          </p>
        </div>

        {/* Bottom Bar: Copyright & Policies */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Crestview University. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => onNavigate('about')} className="hover:text-slate-200">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => onNavigate('about')} className="hover:text-slate-200">Terms of Use</button>
            <span>•</span>
            <button onClick={() => onNavigate('about')} className="hover:text-slate-200">Consumer Disclosures</button>
            <span>•</span>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-200">Emergency Alerts</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
