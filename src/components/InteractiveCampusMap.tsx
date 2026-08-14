import React, { useState } from 'react';
import {
  MapPin,
  Building,
  Clock,
  Navigation,
  Sparkles,
  Info,
  CheckCircle2,
  Layers,
  Search,
  ExternalLink,
} from 'lucide-react';
import { CAMPUS_BUILDINGS } from '../data/mockUniversityData';
import { CampusBuilding } from '../types';

export const InteractiveCampusMap: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBuilding, setSelectedBuilding] = useState<CampusBuilding>(CAMPUS_BUILDINGS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showTransitLayer, setShowTransitLayer] = useState(true);
  const [walkingRouteStart, setWalkingRouteStart] = useState<string | null>(null);

  const categories = ['All', 'Academic', 'Residential', 'Dining', 'Library', 'Administration', 'Recreation'];

  const filteredBuildings = CAMPUS_BUILDINGS.filter((b) => {
    const matchesCat = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesSearch =
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.facilities.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden space-y-0">
      {/* Top Toolbar */}
      <div className="p-4 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold font-serif flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#00b2e2]" /> Crestview Campus Interactive Map
          </h3>
          <p className="text-xs text-slate-400">420 Acres • Crestview Heights, CA</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter landmarks..."
              className="bg-slate-800 border border-slate-700 text-xs text-slate-200 rounded-lg pl-8 pr-3 py-1.5 focus:outline-none focus:border-[#00b2e2] w-40 sm:w-56"
            />
          </div>
          <button
            onClick={() => setShowTransitLayer(!showTransitLayer)}
            className={`text-xs px-2.5 py-1.5 rounded-lg border font-semibold flex items-center gap-1 cursor-pointer ${
              showTransitLayer
                ? 'bg-[#00b2e2]/20 border-[#00b2e2] text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Shuttles
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto text-xs font-semibold">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-full transition-colors shrink-0 cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0a233f] text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat} {cat === 'All' ? `(${CAMPUS_BUILDINGS.length})` : ''}
          </button>
        ))}
      </div>

      {/* Main Map Body: Visual Canvas + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
        {/* Visual Map Canvas / Vector Representation */}
        <div className="lg:col-span-8 bg-[#0b1928] p-6 relative overflow-hidden flex items-center justify-center select-none">
          {/* Decorative Campus Background Elements */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#00b2e2_1px,transparent_1px)] [background-size:24px_24px]"></div>

          {/* Campus Grounds SVG Layout */}
          <svg className="w-full h-full min-h-[460px] max-h-[550px] relative z-10" viewBox="0 0 1000 600">
            {/* Campus Boundary & Lawns */}
            <rect x="50" y="40" width="900" height="520" rx="30" fill="#0f263e" stroke="#1d426a" strokeWidth="3" />
            
            {/* Central Quad Lawn */}
            <ellipse cx="500" cy="300" rx="190" ry="110" fill="#143b2f" stroke="#1b5241" strokeWidth="3" />
            <text x="500" y="305" fill="#5eead4" fontSize="13" fontWeight="bold" textAnchor="middle" opacity="0.6">
              CENTRAL MEMORIAL QUAD
            </text>

            {/* Pathways & Roads */}
            <path d="M 100 300 Q 500 250 900 300" stroke="#2a4e76" strokeWidth="8" fill="none" strokeDasharray="4 4" />
            <path d="M 500 50 L 500 550" stroke="#2a4e76" strokeWidth="8" fill="none" strokeDasharray="4 4" />
            <circle cx="500" cy="300" r="160" stroke="#2a4e76" strokeWidth="4" fill="none" />

            {/* Shuttle Transit Route if enabled */}
            {showTransitLayer && (
              <g className="animate-pulse">
                <rect x="120" y="90" width="760" height="420" rx="40" fill="none" stroke="#00b2e2" strokeWidth="2.5" strokeDasharray="8 6" opacity="0.8" />
                <circle cx="200" cy="90" r="6" fill="#00b2e2" />
                <text x="200" y="75" fill="#00b2e2" fontSize="10" fontWeight="bold" textAnchor="middle">Hawks Shuttle Stop #1</text>
                <circle cx="800" cy="90" r="6" fill="#00b2e2" />
                <text x="800" y="75" fill="#00b2e2" fontSize="10" fontWeight="bold" textAnchor="middle">Stop #2 (Dorms)</text>
                <circle cx="500" cy="510" r="6" fill="#00b2e2" />
                <text x="500" y="530" fill="#00b2e2" fontSize="10" fontWeight="bold" textAnchor="middle">Stop #3 (Union & Dining)</text>
              </g>
            )}

            {/* Interactive Campus Buildings Pins */}
            {filteredBuildings.map((b) => {
              const svgX = (b.x / 100) * 800 + 100;
              const svgY = (b.y / 100) * 450 + 70;
              const isSelected = selectedBuilding.id === b.id;

              return (
                <g
                  key={b.id}
                  transform={`translate(${svgX}, ${svgY})`}
                  className="cursor-pointer group"
                  onClick={() => setSelectedBuilding(b)}
                >
                  {/* Pin Glow if selected */}
                  {isSelected && (
                    <circle r="30" fill="#00b2e2" opacity="0.25" className="animate-ping" />
                  )}

                  {/* Building Base Marker */}
                  <rect
                    x="-24"
                    y="-24"
                    width="48"
                    height="48"
                    rx="12"
                    fill={isSelected ? '#d02433' : '#0a233f'}
                    stroke={isSelected ? '#ffffff' : '#00b2e2'}
                    strokeWidth={isSelected ? '3' : '2'}
                    className="transition-transform group-hover:scale-110 shadow-xl"
                  />

                  {/* Building Code Text */}
                  <text
                    x="0"
                    y="4"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {b.code}
                  </text>

                  {/* Hover Floating Name Tag */}
                  <g className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" transform="translate(0, -34)">
                    <rect x="-70" y="-12" width="140" height="24" rx="6" fill="#061628" stroke="#00b2e2" strokeWidth="1" />
                    <text x="0" y="4" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                      {b.name.split(' ')[0]} {b.name.split(' ')[1] || ''}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Compass & Legend */}
          <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-700 text-[11px] text-slate-300 space-y-1 z-20">
            <div className="font-bold text-white mb-1">Campus Map Legend</div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#0a233f] border border-[#00b2e2]"></span>
              <span>Building Landmark</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#d02433]"></span>
              <span>Selected Landmark</span>
            </div>
            {showTransitLayer && (
              <div className="flex items-center gap-2">
                <span className="w-4 h-0.5 bg-[#00b2e2]"></span>
                <span>Hawks Express Shuttle Line</span>
              </div>
            )}
          </div>
        </div>

        {/* Building Detail Sidebar */}
        <div className="lg:col-span-4 bg-white p-6 flex flex-col justify-between border-l border-slate-200">
          <div className="space-y-4">
            <div className="relative rounded-xl overflow-hidden shadow-sm h-40">
              <img
                src={selectedBuilding.image}
                alt={selectedBuilding.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 right-3 bg-[#0a233f] text-white text-xs font-bold font-mono px-2.5 py-1 rounded-lg shadow">
                Code: {selectedBuilding.code}
              </span>
              <span className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                {selectedBuilding.category}
              </span>
            </div>

            <div>
              <h4 className="text-lg font-bold font-serif text-[#0a233f]">{selectedBuilding.name}</h4>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#00b2e2]" /> {selectedBuilding.address}
              </p>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedBuilding.description}
            </p>

            <div className="space-y-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span><strong>Hours:</strong> {selectedBuilding.hours}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700">
                <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Accessibility:</strong> {selectedBuilding.accessibilityNotes}</span>
              </div>
            </div>

            {/* Facilities Chips */}
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                Facilities & Key Labs
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedBuilding.facilities.map((fac) => (
                  <span
                    key={fac}
                    className="text-[11px] bg-slate-100 text-slate-700 font-medium px-2 py-0.5 rounded-md border border-slate-200"
                  >
                    {fac}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-slate-100 flex gap-2">
            <button
              onClick={() => {
                setWalkingRouteStart(selectedBuilding.name);
                alert(`Calculated accessible walking route to ${selectedBuilding.name} (Estimated walking time: 4 mins from Quad).`);
              }}
              className="flex-1 bg-[#0a233f] hover:bg-[#163a63] text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-[#00b2e2]" /> Get Walking Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
