import React, { useState } from 'react';
import {
  X,
  Compass,
  ArrowRight,
  ArrowLeft,
  Volume2,
  VolumeX,
  Sparkles,
  MapPin,
  Eye,
  Info,
} from 'lucide-react';
import { CAMPUS_BUILDINGS } from '../data/mockUniversityData';

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VirtualTourModal: React.FC<VirtualTourModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ambientAudio, setAmbientAudio] = useState(false);

  const tourStops = [
    {
      title: 'Sterling Memorial Library & Grand Reading Commons',
      location: '120 Scholars Way',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80',
      description: 'Step into the historic grand vaulted reading room. Over 1.8 million volumes, high-tech collaborative study pods, and 24/7 research archives.',
      stat: '48 Group Study Rooms • 24/7 Student Access',
    },
    {
      title: 'Central Memorial Quadrangle & Founders Bell Tower',
      location: 'Heart of Crestview Campus',
      image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1600&q=80',
      description: 'The green heart of student life. Experience traditions like the fall Lantern Lighting and spring symphony galas surrounded by Romanesque architecture.',
      stat: 'Established 1888 • 420 Acres of Parklands',
    },
    {
      title: 'Turing Hall of Computing & Robotics Prototyping Hub',
      location: '250 Innovation Way',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80',
      description: 'Home to cutting-edge artificial intelligence, autonomous robotics labs, and a 500-GPU supercomputing cluster.',
      stat: '$48M Sponsored AI Research • 24/7 Hacker Lounge',
    },
    {
      title: 'Curie Complex for Life Sciences & High-Fidelity Medical Simulation',
      location: '300 BioSciences Road',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=80',
      description: 'Where breakthrough gene therapies and clinical trials are pioneered alongside world-class simulation wards.',
      stat: 'BSL-3 Biosafety Labs • 800+ Clinical Rotations',
    },
    {
      title: 'Oakridge Residential Commons & Courtyards',
      location: '620 Residential Quad Way',
      image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1600&q=80',
      description: 'Modern suite-style living with living-learning communities, floor study lounges, and vibrant outdoor fire pits.',
      stat: '98% First-Year On-Campus Residence Rate',
    },
  ];

  if (!isOpen) return null;

  const currentStop = tourStops[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % tourStops.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + tourStops.length) % tourStops.length);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-700 w-full max-w-5xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[92vh]">
        {/* Top bar */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-[#00b2e2] animate-spin-slow" />
            <div>
              <h3 className="text-sm font-bold tracking-wide font-serif">
                Crestview University • 360° Virtual Campus Experience
              </h3>
              <p className="text-xs text-slate-400">Stop {currentIndex + 1} of {tourStops.length}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAmbientAudio(!ambientAudio)}
              className={`text-xs px-2.5 py-1 rounded-lg border font-semibold flex items-center gap-1.5 cursor-pointer ${
                ambientAudio
                  ? 'bg-emerald-950 border-emerald-600 text-emerald-300'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {ambientAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{ambientAudio ? 'Ambient Sound: On' : 'Ambient: Muted'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Panoramic Viewer Stage */}
        <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] bg-black overflow-hidden flex items-end">
          <img
            src={currentStop.image}
            alt={currentStop.title}
            className="absolute inset-0 w-full h-full object-cover opacity-90 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-[#0a233f] text-white border border-slate-700 flex items-center justify-center backdrop-blur-md shadow-xl transition-all hover:scale-105 cursor-pointer z-20"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-[#0a233f] text-white border border-slate-700 flex items-center justify-center backdrop-blur-md shadow-xl transition-all hover:scale-105 cursor-pointer z-20"
          >
            <ArrowRight className="w-5 h-5" />
          </button>

          {/* Location Details Overlay Card */}
          <div className="relative z-10 p-6 sm:p-8 max-w-2xl space-y-2 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00b2e2] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> {currentStop.location}
            </span>
            <h4 className="text-xl sm:text-2xl font-bold font-serif text-white">{currentStop.title}</h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{currentStop.description}</p>
            <div className="pt-2 flex items-center gap-2">
              <span className="text-xs font-semibold bg-white/10 px-3 py-1 rounded-full border border-white/10 text-cyan-200">
                {currentStop.stat}
              </span>
            </div>
          </div>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-2 overflow-x-auto">
          <div className="flex items-center gap-2">
            {tourStops.map((stop, idx) => (
              <button
                key={stop.title}
                onClick={() => setCurrentIndex(idx)}
                className={`relative rounded-lg overflow-hidden w-20 h-12 border-2 transition-all shrink-0 cursor-pointer ${
                  currentIndex === idx ? 'border-[#00b2e2] scale-105 shadow-md' : 'border-slate-800 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={stop.image}
                  alt={stop.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <span>Next Landmark</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#00b2e2]" />
          </button>
        </div>
      </div>
    </div>
  );
};
