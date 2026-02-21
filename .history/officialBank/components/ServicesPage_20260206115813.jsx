
import React from 'react';

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Premium Services</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            From smart wealth tracking to instant global payments, we offer a comprehensive suite of digital financial tools designed for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: 'Smart Wealth Tracking', 
              description: 'Interactive spending analytics and real-time transaction monitoring to keep you in control of your net worth.',
              icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', 
              color: 'bg-indigo-50 text-indigo-600' 
            },
            { 
              title: 'Instant Global Transfers', 
              description: 'Send money anywhere in the world in seconds with zero fees and the best exchange rates on the market.',
              icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064', 
              color: 'bg-emerald-50 text-emerald-600' 
            },
            { 
              title: 'AI Financial Advisory', 
              description: 'Harness the power of Gemini AI to get personalized financial advice, budgeting tips, and savings plans.',
              icon: 'M13 10V3L4 14h7v7l9-11h-7z', 
              color: 'bg-amber-50 text-amber-600' 
            },
            { 
              title: 'Secure Savings Vaults', 
              description: 'Create multiple vaults for different goals with competitive interest rates and automatic rounding features.',
              icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', 
              color: 'bg-purple-50 text-purple-600' 
            },
            { 
              title: 'Premium Debit Cards', 
              description: 'Get exclusive metal cards with worldwide lounge access, concierge services, and insurance coverage.',
              icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', 
              color: 'bg-blue-50 text-blue-600' 
            },
            { 
              title: 'Business Solutions', 
              description: 'Enterprise-grade banking for startups and corporations with bulk payments and advanced team permissions.',
              icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', 
              color: 'bg-rose-50 text-rose-600' 
            }
          ].map((service, idx) => (
            <div key={idx} className="p-10 rounded-3xl border border-slate-100 bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={service.icon} /></svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
