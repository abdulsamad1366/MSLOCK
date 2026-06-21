import React from 'react';
import { ShieldCheck, History, Hammer, Milestone } from 'lucide-react';

export const About = () => {
  return (
    <main className="bg-surface-light min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center mb-12">
          <span className="font-heading text-xs font-semibold text-brand-gold uppercase tracking-widest block mb-2">
            Our Architectural Heritage
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl uppercase tracking-wider text-brand-black mb-4">
            Established In 1972
          </h1>
          <div className="w-16 h-1 bg-brand-gold mx-auto" />
        </div>

        {/* History Details */}
        <div className="bg-white border border-gray-200 p-8 sm:p-12 space-y-8 shadow-sm">
          
          {/* Section 1 */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-lg text-brand-black uppercase tracking-wider flex items-center space-x-3 border-b border-gray-100 pb-2">
              <History className="h-5 w-5 text-brand-red" />
              <span>Over Five Decades of Security</span>
            </h2>
            <p className="font-body text-sm text-gray-600 leading-relaxed">
              Malik Hardware began in 1972 as a small locksmithing workshop founded by Mr. Bashir Malik in Delhi, India. Driven by a rigorous work ethic and strict standards for metallurgical purity, the workshop quickly expanded from crafting mechanical padlocks to manufacturing premium architectural-grade levers for commercial properties and residential estates.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-lg text-brand-black uppercase tracking-wider flex items-center space-x-3 border-b border-gray-100 pb-2">
              <Hammer className="h-5 w-5 text-brand-red" />
              <span>Uncompromised Metallurgy</span>
            </h2>
            <p className="font-body text-sm text-gray-600 leading-relaxed">
              We believe that door hardware is not just an aesthetic final touch, but a building's initial shield. We manufacture handles utilizing high-grade virgin brass, tempered bronze, and hardened steel alloys. This ensures that every handle and padlock can survive continuous mechanical friction and harsh climate exposures for decades.
            </p>
          </section>

          {/* Legacy Timeline */}
          <section className="space-y-6">
            <h2 className="font-heading font-bold text-lg text-brand-black uppercase tracking-wider flex items-center space-x-3 border-b border-gray-100 pb-2">
              <Milestone className="h-5 w-5 text-brand-red" />
              <span>Legacy Timeline Milestones</span>
            </h2>
            
            <div className="border-l-2 border-brand-gold pl-6 ml-3 space-y-6">
              <div className="relative">
                <span className="absolute -left-[31px] top-0 w-3 h-3 bg-brand-gold rounded-full" />
                <span className="font-heading text-xs font-bold text-brand-gold block uppercase tracking-wider">1972</span>
                <span className="font-heading text-sm font-bold text-brand-black block uppercase tracking-wide">Workshop Foundations</span>
                <p className="font-body text-xs text-gray-600 mt-1">Founder Bashir Malik launches Malik Hardware Locksmithing in market square, crafting mechanical key systems.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-0 w-3 h-3 bg-brand-gold rounded-full" />
                <span className="font-heading text-xs font-bold text-brand-gold block uppercase tracking-wider">1989</span>
                <span className="font-heading text-sm font-bold text-brand-black block uppercase tracking-wide">Industrial Expansion</span>
                <p className="font-body text-xs text-gray-600 mt-1">Acquired mechanical lathe plants to manufacture high security brass lever plates for hotels and state buildings.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-0 w-3 h-3 bg-brand-gold rounded-full" />
                <span className="font-heading text-xs font-bold text-brand-gold block uppercase tracking-wider">2005</span>
                <span className="font-heading text-sm font-bold text-brand-black block uppercase tracking-wide">ANSI Certification & Exports</span>
                <p className="font-body text-xs text-gray-600 mt-1">Achieved global quality certifications, exporting hardware lines to B2B architects and contractors globally.</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] top-0 w-3 h-3 bg-brand-gold rounded-full" />
                <span className="font-heading text-xs font-bold text-brand-gold block uppercase tracking-wider">2018</span>
                <span className="font-heading text-sm font-bold text-brand-black block uppercase tracking-wide">Smart Lock Integration</span>
                <p className="font-body text-xs text-gray-600 mt-1">Launched biometric fingerprint and mobile-integrated smart security deadbolts with keyless entry parameters.</p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-surface-light p-6 space-y-3 border border-gray-150">
            <h3 className="font-heading font-bold text-sm text-brand-black uppercase tracking-wider flex items-center space-x-2">
              <ShieldCheck className="h-4.5 w-4.5 text-brand-gold" />
              <span>Malik Hardware Pledge</span>
            </h3>
            <p className="font-body text-xs text-gray-600 leading-relaxed">
              Every deadbolt, lever handle, and cabinet pull leaving our production floors undergoes rigorous mechanical stress tests. We back our craftsmanship with an industry-leading warranty of up to 10 years, ensuring secure estates and peaceful minds.
            </p>
          </section>

        </div>

      </div>
    </main>
  );
};
