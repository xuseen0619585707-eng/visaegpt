
import React from 'react';
import { User, Globe, Calendar, CreditCard, Save, X } from 'lucide-react';

const Registering: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">New Visa Application</h1>
        <p className="text-slate-500 text-sm mt-1">Register a new applicant for Visa processing.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-600 text-white text-xs">1</span>
            Applicant Information
          </div>
        </div>
        
        <div className="p-8">
          <form className="space-y-8">
            {/* Personal Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <User size={20} className="text-brand-500" />
                Personal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Enter first name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="Enter last name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nationality</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none">
                    <option>Egypt</option>
                    <option>Saudi Arabia</option>
                    <option>United Arab Emirates</option>
                    <option>United States</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Passport Number</label>
                  <input type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="A00000000" />
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Visa Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Globe size={20} className="text-brand-500" />
                Visa Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Visa Type</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" className="px-4 py-2 border-2 border-brand-500 bg-brand-50 text-brand-700 rounded-lg text-sm font-medium">Tourist</button>
                    <button type="button" className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50">Business</button>
                    <button type="button" className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50">Student</button>
                    <button type="button" className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50">Medical</button>
                  </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Duration of Stay (Days)</label>
                        <input type="number" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" placeholder="e.g. 30" />
                    </div>
                    <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Entry Date</label>
                        <div className="relative">
                            <input type="date" className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none" />
                            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                        </div>
                    </div>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Payment Info */}
            <div className="space-y-4">
                 <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <CreditCard size={20} className="text-brand-500" />
                Payment
              </h3>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                <div>
                    <span className="text-sm text-slate-500 block">Estimated Cost</span>
                    <span className="text-xl font-bold text-slate-900">$150.00</span>
                </div>
                 <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="payment" className="text-brand-600 focus:ring-brand-500" checked />
                        <span className="text-sm text-slate-700">Cash</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="payment" className="text-brand-600 focus:ring-brand-500" />
                        <span className="text-sm text-slate-700">Card</span>
                    </label>
                 </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-4 pt-4">
              <button type="button" className="px-6 py-2.5 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 flex items-center gap-2 transition-colors">
                <X size={18} />
                Cancel
              </button>
              <button type="button" className="px-6 py-2.5 bg-brand-600 text-white rounded-lg font-medium hover:bg-brand-700 shadow-lg shadow-brand-500/30 flex items-center gap-2 transition-all">
                <Save size={18} />
                Register Applicant
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Registering;
