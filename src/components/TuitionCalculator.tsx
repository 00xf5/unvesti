import React, { useState } from 'react';
import {
  DollarSign,
  Calculator,
  HelpCircle,
  Sparkles,
  PieChart,
  CheckCircle,
  FileSpreadsheet,
} from 'lucide-react';
import { TUITION_RATES } from '../data/mockUniversityData';

export const TuitionCalculator: React.FC = () => {
  const [residency, setResidency] = useState<'inState' | 'outOfState' | 'international'>('inState');
  const [level, setLevel] = useState<'undergraduate' | 'graduate'>('undergraduate');
  const [housing, setHousing] = useState<'standardDorm' | 'apartment' | 'offCampus'>('standardDorm');
  const [highSchoolGPA, setHighSchoolGPA] = useState<number>(3.8);
  const [householdIncome, setHouseholdIncome] = useState<string>('75000');

  // Calculation logic
  let baseTuition = 0;
  if (level === 'undergraduate') {
    if (residency === 'inState') baseTuition = TUITION_RATES.inStateTuition;
    else if (residency === 'outOfState') baseTuition = TUITION_RATES.outOfStateTuition;
    else baseTuition = TUITION_RATES.internationalTuition;
  } else {
    baseTuition = residency === 'inState' ? TUITION_RATES.graduateInState : TUITION_RATES.graduateOutOfState;
  }

  const fees = TUITION_RATES.fees;
  const books = TUITION_RATES.booksAndSupplies;
  const personal = TUITION_RATES.personalExpenses;

  let housingCost = 0;
  if (housing === 'standardDorm') housingCost = TUITION_RATES.roomAndBoardStandard;
  else if (housing === 'apartment') housingCost = TUITION_RATES.roomAndBoardApartment;
  else housingCost = 4500; // estimated utilities / commuting

  const grossTotal = baseTuition + fees + housingCost + books + personal;

  // Estimated Merit Scholarship calculation
  let estimatedMeritAid = 0;
  if (highSchoolGPA >= 3.9) estimatedMeritAid = 10000;
  else if (highSchoolGPA >= 3.7) estimatedMeritAid = 6500;
  else if (highSchoolGPA >= 3.4) estimatedMeritAid = 3500;

  // Estimated Need-Based Aid
  const incomeNum = parseInt(householdIncome, 10) || 75000;
  let estimatedNeedAid = 0;
  if (incomeNum < 65000) {
    estimatedNeedAid = residency === 'inState' ? 12000 : 16000;
  } else if (incomeNum < 100000) {
    estimatedNeedAid = 7500;
  } else if (incomeNum < 140000) {
    estimatedNeedAid = 3000;
  }

  const totalAid = estimatedMeritAid + estimatedNeedAid;
  const estimatedNetCost = Math.max(0, grossTotal - totalAid);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-8">
      <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-xl font-bold font-serif text-[#0a233f] flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#00b2e2]" /> Interactive Net Price & Tuition Estimator
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Calculate your personalized estimated cost of attendance for the 2026-2027 academic year.
          </p>
        </div>
        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full shrink-0">
          82% of Crestview Students Receive Aid
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Level & Residency */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Academic Level</label>
              <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLevel('undergraduate')}
                  className={`text-xs py-1.5 font-semibold rounded-md transition-colors cursor-pointer ${
                    level === 'undergraduate' ? 'bg-[#0a233f] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Undergraduate
                </button>
                <button
                  type="button"
                  onClick={() => setLevel('graduate')}
                  className={`text-xs py-1.5 font-semibold rounded-md transition-colors cursor-pointer ${
                    level === 'graduate' ? 'bg-[#0a233f] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Graduate / MS
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Residency Status</label>
              <select
                value={residency}
                onChange={(e) => setResidency(e.target.value as any)}
                className="w-full text-xs p-2 rounded-lg border border-slate-300 focus:outline-none focus:border-[#0a233f] bg-white font-medium"
              >
                <option value="inState">California Resident (In-State)</option>
                <option value="outOfState">Non-Resident (Out-of-State)</option>
                <option value="international">International Student (F-1 Visa)</option>
              </select>
            </div>
          </div>

          {/* Housing Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Housing & Meal Plan Choice</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setHousing('standardDorm')}
                className={`p-3 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                  housing === 'standardDorm'
                    ? 'border-[#0a233f] bg-blue-50/50 text-[#0a233f] ring-1 ring-[#0a233f]'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <strong className="block">On-Campus Dorm</strong>
                <span className="text-[11px] text-slate-500">Standard + All-Access Meal</span>
              </button>
              <button
                type="button"
                onClick={() => setHousing('apartment')}
                className={`p-3 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                  housing === 'apartment'
                    ? 'border-[#0a233f] bg-blue-50/50 text-[#0a233f] ring-1 ring-[#0a233f]'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <strong className="block">Campus Suite</strong>
                <span className="text-[11px] text-slate-500">Private room & kitchen</span>
              </button>
              <button
                type="button"
                onClick={() => setHousing('offCampus')}
                className={`p-3 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                  housing === 'offCampus'
                    ? 'border-[#0a233f] bg-blue-50/50 text-[#0a233f] ring-1 ring-[#0a233f]'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <strong className="block">Commuter / Home</strong>
                <span className="text-[11px] text-slate-500">Living with family</span>
              </button>
            </div>
          </div>

          {/* GPA & Household Income for Aid Estimate */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Merit & Need-Based Aid Estimator
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  High School GPA: <strong className="text-[#0a233f]">{highSchoolGPA.toFixed(2)}</strong>
                </label>
                <input
                  type="range"
                  min="2.5"
                  max="4.0"
                  step="0.05"
                  value={highSchoolGPA}
                  onChange={(e) => setHighSchoolGPA(parseFloat(e.target.value))}
                  className="w-full accent-[#0a233f] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>2.50</span>
                  <span>3.50</span>
                  <span>4.00</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Estimated Household Annual Income
                </label>
                <select
                  value={householdIncome}
                  onChange={(e) => setHouseholdIncome(e.target.value)}
                  className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white font-medium"
                >
                  <option value="45000">Under $65,000 (Maximum Aid Eligibility)</option>
                  <option value="75000">$65,000 – $100,000</option>
                  <option value="120000">$100,000 – $150,000</option>
                  <option value="200000">$150,000+</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Estimated Summary Breakdown Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#0a233f] to-[#061628] text-white p-6 rounded-2xl shadow-xl flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs uppercase tracking-widest text-[#00b2e2] font-bold">
                Estimated Annual Net Price
              </span>
              <span className="text-xs text-slate-400">2 Semesters (1 Academic Yr)</span>
            </div>

            <div className="py-4">
              <div className="text-3xl sm:text-4xl font-bold font-serif text-white tracking-tight">
                ${estimatedNetCost.toLocaleString()}
                <span className="text-xs font-normal text-slate-300 ml-1.5">/ year</span>
              </div>
              <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Includes ${(totalAid).toLocaleString()} in estimated gift aid & scholarships
              </p>
            </div>

            {/* Line Item Cost Breakdown */}
            <div className="space-y-2 text-xs border-t border-white/10 pt-3">
              <div className="flex justify-between text-slate-300">
                <span>Tuition ({level === 'undergraduate' ? 'Undergraduate' : 'Graduate'}):</span>
                <span className="font-semibold text-white">${baseTuition.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Campus Fees & Technology:</span>
                <span className="font-semibold text-white">${fees.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Housing & Dining ({housing === 'offCampus' ? 'Commuter' : 'Residential'}):</span>
                <span className="font-semibold text-white">${housingCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Books, Supplies & Personal:</span>
                <span className="font-semibold text-white">${(books + personal).toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-slate-300 font-bold border-t border-white/10 pt-2">
                <span>Gross Cost of Attendance:</span>
                <span className="text-white">${grossTotal.toLocaleString()}</span>
              </div>

              {/* Reductions */}
              {estimatedMeritAid > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>- Estimated Merit Scholarship (GPA {highSchoolGPA.toFixed(2)}):</span>
                  <span>-${estimatedMeritAid.toLocaleString()}</span>
                </div>
              )}
              {estimatedNeedAid > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>- Estimated Crestview Need Grant:</span>
                  <span>-${estimatedNeedAid.toLocaleString()}</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2 text-[11px] text-slate-400 leading-normal border-t border-white/10">
            * Note: This estimator provides an unofficial planning guideline. Official financial aid award packages are finalized following formal FAFSA submission and admissions evaluation.
          </div>
        </div>
      </div>
    </div>
  );
};
