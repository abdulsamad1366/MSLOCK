import React, { useState } from 'react';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Handshake, HelpCircle, FileText, CheckCircle2 } from 'lucide-react';

export const Partner = () => {
  const [formData, setFormData] = useState({
    firmName: '',
    contactName: '',
    email: '',
    phone: '',
    licenseNumber: '',
    firmType: 'architect',
    purchasingVolume: '10k-50k',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors((prev) => ({ ...prev, [id]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.firmName.trim()) nextErrors.firmName = "Firm name is required.";
    if (!formData.contactName.trim()) nextErrors.contactName = "Contact representative name is required.";
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = "Please specify a valid email address.";
    }
    if (!formData.phone.trim()) nextErrors.phone = "Business phone number is required.";
    
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <main className="bg-surface-light min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="font-heading text-xs font-semibold text-brand-gold uppercase tracking-widest block mb-2">
            B2B Commercial Accounts
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wider text-brand-black mb-4">
            Architect & Contractor Portal
          </h1>
          <div className="w-16 h-1 bg-brand-gold mx-auto" />
          <p className="font-body text-xs sm:text-sm text-gray-500 max-w-lg mx-auto mt-4">
            Register your trade credentials to access contractor pricing tiers, bulk freight logistics, and dedicated technical specification documentation.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white border border-gray-200 p-8 sm:p-12 text-center space-y-6 shadow-sm">
            <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto stroke-[1.5]" />
            <h2 className="font-heading font-bold text-xl uppercase tracking-wider text-brand-black">
              Application Received Successfully
            </h2>
            <p className="text-sm font-body text-gray-600 max-w-md mx-auto">
              Thank you for applying to the Malik Trade Partner Program. Our commercial division will audit your business details (License ref: {formData.licenseNumber || 'N/A'}) and contact you at <strong>{formData.email}</strong> within 1-2 business days with account activation details.
            </p>
            <Button variant="outline" onClick={() => setSubmitted(false)}>
              Submit Another Application
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Form Left Side info panel */}
            <div className="space-y-6 md:col-span-1">
              <div className="bg-brand-black text-white p-6 space-y-4">
                <h3 className="font-heading font-bold text-xs uppercase tracking-widest text-brand-gold">
                  Trade Privileges
                </h3>
                <ul className="space-y-4 text-xs font-body text-gray-300">
                  <li className="flex items-start space-x-2.5">
                    <Handshake className="h-4.5 w-4.5 text-brand-gold shrink-0 mt-0.5" />
                    <span>Up to 25% bulk hardware discounts.</span>
                  </li>
                  <li className="flex items-start space-x-2.5">
                    <FileText className="h-4.5 w-4.5 text-brand-gold shrink-0 mt-0.5" />
                    <span>Free CAD & PDF specification files.</span>
                  </li>
                  <li className="flex items-start space-x-2.5">
                    <HelpCircle className="h-4.5 w-4.5 text-brand-gold shrink-0 mt-0.5" />
                    <span>Dedicated account engineering specialist.</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-white p-5 border border-gray-200 text-xs font-body leading-relaxed text-gray-500">
                Note: Valid trade credentials or corporate registration documents matching construction and architectural licensing rules are required for discount program approval.
              </div>
            </div>

            {/* Form Sheet right side */}
            <div className="bg-white border border-gray-200 p-6 sm:p-8 md:col-span-2 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Company Name"
                    id="firmName"
                    value={formData.firmName}
                    onChange={handleChange}
                    error={errors.firmName}
                    placeholder="e.g. Apex Builders Ltd"
                  />
                  <Input
                    label="Representative Name"
                    id="contactName"
                    value={formData.contactName}
                    onChange={handleChange}
                    error={errors.contactName}
                    placeholder="e.g. John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Corporate Email"
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="e.g. info@apex.com"
                  />
                  <Input
                    label="Business Phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    error={errors.phone}
                    placeholder="e.g. +1 (555) 019-2834"
                  />
                </div>

                <Input
                  label="Architect / Trade License Number (Optional)"
                  id="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  placeholder="e.g. AR-998877"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Select: Firm Type */}
                  <div className="mb-4">
                    <label htmlFor="firmType" className="block text-xs font-heading font-semibold text-brand-black uppercase tracking-wider mb-1.5">
                      Business Category
                    </label>
                    <select
                      id="firmType"
                      value={formData.firmType}
                      onChange={handleChange}
                      className="w-full px-3 py-3 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                    >
                      <option value="architect">Architectural Firm</option>
                      <option value="contractor">General Contractor</option>
                      <option value="locksmith">Professional Locksmith</option>
                      <option value="distributor">Hardware Retailer / Distributor</option>
                    </select>
                  </div>

                  {/* Select: Purchasing Volume */}
                  <div className="mb-4">
                    <label htmlFor="purchasingVolume" className="block text-xs font-heading font-semibold text-brand-black uppercase tracking-wider mb-1.5">
                      Est. Annual Purchasing
                    </label>
                    <select
                      id="purchasingVolume"
                      value={formData.purchasingVolume}
                      onChange={handleChange}
                      className="w-full px-3 py-3 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                    >
                      <option value="under-10k">Under $10,000 USD</option>
                      <option value="10k-50k">$10,000 - $50,000 USD</option>
                      <option value="50k-100k">$50,000 - $100,000 USD</option>
                      <option value="over-100k">Over $100,000 USD</option>
                    </select>
                  </div>

                </div>

                {/* Textarea: Notes */}
                <div className="mb-6">
                  <label htmlFor="notes" className="block text-xs font-heading font-semibold text-brand-black uppercase tracking-wider mb-1.5">
                    Project Requirements / Detail
                  </label>
                  <textarea
                    id="notes"
                    rows="4"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Tell us about your active construction specifications..."
                    className="w-full px-3 py-3 bg-surface-white border border-gray-300 font-body text-xs text-brand-black focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                  />
                </div>

                <Button type="submit" variant="primary" fullWidth>
                  Submit Trade Application
                </Button>

              </form>
            </div>

          </div>
        )}

      </div>
    </main>
  );
};
