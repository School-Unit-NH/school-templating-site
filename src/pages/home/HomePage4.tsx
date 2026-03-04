import React from 'react';
import luxuryHero from '../../assets/luxury_hero.png';

const HomePage4: React.FC = () => {
    return (
        <div className="min-h-screen bg-[#FDFCFB] dark:bg-[#111111] text-slate-900 dark:text-[#E5E5E5] font-serif selection:bg-amber-500/30">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
                <div className=" mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="relative z-10">
                        <span className="inline-block text-amber-500 font-sans tracking-[0.3em] uppercase text-xs mb-6 font-bold">
                            Private Wealth Management
                        </span>
                        <h1 className="text-6xl md:text-8xl font-light leading-[1.1] mb-8 text-slate-900 dark:text-white">
                            The Art of <br />
                            <span className="italic">Capital.</span>
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-lg mb-12 font-sans leading-relaxed">
                            Regency Capital offers bespoke financial solutions for the world's most discerning individuals. Tradition meets innovation in perfect harmony.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-8">
                            <button className="h-14 px-10 bg-amber-600 text-white font-sans font-bold hover:bg-amber-700 transition-all tracking-widest uppercase text-xs">
                                Request Invitation
                            </button>
                            <button className="h-14 px-10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white font-sans font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-all tracking-widest uppercase text-xs">
                                Our Philosophy
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 border border-amber-500/20 rounded-sm rotate-3"></div>
                        <div className="relative aspect-square overflow-hidden border border-slate-200 dark:border-white/10 grayscale-0 hover:grayscale-0 transition-all duration-700">
                            <img src={luxuryHero} alt="Luxury Banking Hero" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-1000" />
                        </div>
                        <div className="absolute -bottom-10 -left-10 p-8 bg-white dark:bg-[#1a1a1a] border border-slate-200 dark:border-white/5 shadow-2xl hidden md:block">
                            <div className="text-3xl font-light text-slate-900 dark:text-white mb-1">24.5%</div>
                            <div className="text-[10px] font-sans font-bold text-amber-500 uppercase tracking-widest">Avg. Portfolio Yield</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-32 bg-[#F7F4F0] dark:bg-[#0a0a0a] border-y border-slate-200 dark:border-white/5">
                <div className=" mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        {[
                            {
                                title: 'Bespoke Advisory',
                                desc: 'Tailored investment strategies designed to preserve and grow multib generational wealth.'
                            },
                            {
                                title: 'Global Concierge',
                                desc: 'Access to exclusive markets and opportunities anywhere in the world, at any time.'
                            },
                            {
                                title: 'Secure Custody',
                                desc: 'Unparalleled security protocols for your most valuable digital and physical assets.'
                            }
                        ].map((service, idx) => (
                            <div key={idx} className="text-center group">
                                <div className="w-px h-12 bg-amber-500/30 mx-auto mb-8 group-hover:h-20 transition-all duration-500"></div>
                                <h3 className="text-2xl font-light text-slate-900 dark:text-white mb-4 tracking-tight">{service.title}</h3>
                                <p className="text-slate-600 dark:text-slate-500 font-sans text-sm leading-relaxed">{service.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage4;
