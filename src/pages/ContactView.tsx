import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  Building,
  Car,
  Plane,
  Train,
} from 'lucide-react';
import { InteractiveCampusMap } from '../components/InteractiveCampusMap';

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('Admissions Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Contact Hero Banner */}
      <section className="bg-[#0a233f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto relative z-10 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2]">
            Connect with Crestview
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold font-serif">
            Contact & Campus Directions
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl font-light leading-relaxed">
            We are here to assist prospective students, current scholars, parents, alumni, and academic collaborators. Reach out to our dedicated campus offices.
          </p>
        </div>
      </section>

      {/* Embedded Interactive Campus Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold font-serif text-[#0a233f]">
            Interactive Campus Map & Wayfinding
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Explore 420 acres of academic halls, research centers, dorms, and transit lines.</p>
        </div>
        <InteractiveCampusMap />
      </section>

      {/* Key Administrative Office Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-2xl font-bold font-serif text-[#0a233f]">
            Key University Offices & Hotlines
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Admissions */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold font-serif text-[#0a233f]">Undergraduate Admissions</h3>
            <p className="text-xs text-slate-500">Admissions counseling, campus visits, application status.</p>
            <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>(555) 019-2001</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>admissions@crestview.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>Founders Hall, Suite 100</span>
              </div>
            </div>
          </div>

          {/* Financial Aid */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold font-serif text-[#0a233f]">Financial Aid & Scholarships</h3>
            <p className="text-xs text-slate-500">FAFSA assistance, work-study programs, merit grants.</p>
            <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>(555) 019-2002</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>finaid@crestview.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>Founders Hall, Suite 120</span>
              </div>
            </div>
          </div>

          {/* Registrar */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold font-serif text-[#0a233f]">Office of the Registrar</h3>
            <p className="text-xs text-slate-500">Official transcripts, course registration, degree audits.</p>
            <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>(555) 019-2003</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>registrar@crestview.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>Sterling Hall, Room 210</span>
              </div>
            </div>
          </div>

          {/* Campus Police / Emergency */}
          <div className="bg-red-50/50 p-6 rounded-2xl border border-red-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold font-serif text-red-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#d02433]" /> Campus Police & 24/7 Safety
            </h3>
            <p className="text-xs text-red-700">Emergency dispatch, safety escorts, lost & found.</p>
            <div className="text-xs text-red-800 space-y-1.5 pt-2 border-t border-red-200">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d02433]" /> <span><strong>Emergency:</strong> (555) 019-9111</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-red-600" /> <span>Non-Emergency: (555) 019-SAFE</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-600" /> <span>Public Safety Pavilion (24/7)</span>
              </div>
            </div>
          </div>

          {/* IT & Student Technology */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold font-serif text-[#0a233f]">IT & Digital Helpdesk</h3>
            <p className="text-xs text-slate-500">Student email accounts, campus Wi-Fi, LMS portal.</p>
            <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>(555) 019-4357 (HELP)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>helpdesk@crestview.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>Turing Hall, Room 102</span>
              </div>
            </div>
          </div>

          {/* Alumni & University Relations */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold font-serif text-[#0a233f]">Alumni & Giving Relations</h3>
            <p className="text-xs text-slate-500">Alumni chapters, endowment giving, reunions.</p>
            <div className="text-xs text-slate-700 space-y-1.5 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>(555) 019-8000</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>alumni@crestview.edu</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" /> <span>Alumni House, 500 Oakridge Rd</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form & Transit Directions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h3 className="text-xl font-bold font-serif text-[#0a233f]">Send Us an Inquiry</h3>
              <p className="text-xs text-slate-500 mt-1">Our university representative team typically responds within 24 business hours.</p>
            </div>

            {submitted ? (
              <div className="text-center py-8 space-y-3 bg-slate-50 rounded-xl border border-slate-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold font-serif text-slate-900">Message Received!</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{name}</strong>. Your inquiry regarding "{category}" has been assigned ticket <strong>#INQ-{Math.floor(1000 + Math.random() * 9000)}</strong>.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="text-xs text-[#0a233f] font-bold underline"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Taylor Reed"
                      required
                      className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. taylor.reed@email.com"
                      required
                      className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Inquiry Topic</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium"
                  >
                    <option>Undergraduate Admissions</option>
                    <option>Graduate Program Application</option>
                    <option>Financial Aid & FAFSA</option>
                    <option>Campus Visit & Tour</option>
                    <option>Media & Press Relations</option>
                    <option>General Academic Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Your Message *</label>
                  <textarea
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we assist you?"
                    required
                    className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f]"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#0a233f] hover:bg-[#163a63] text-white font-bold py-3 px-6 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>Submit Message</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Getting Here & Transportation Directions */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold font-serif text-[#0a233f]">
                Getting to Campus & Transit
              </h3>

              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <Car className="w-4 h-4 text-[#00b2e2] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">Driving & Visitor Parking</strong>
                    <span>Take Interstate 280, Exit 24 (University Parkway). Park at Welcome Pavilion Garage (Floors 1-2 designated for visitors).</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <Train className="w-4 h-4 text-[#00b2e2] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">Public Rail Transit</strong>
                    <span>Crestview Station is directly serviced by the Bay Metro Green Line. Free campus shuttle runs every 10 mins.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <Plane className="w-4 h-4 text-[#00b2e2] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block">Airport Connections</strong>
                    <span>Located 22 miles from International Airport (SFO). Express airport express shuttles depart hourly.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
