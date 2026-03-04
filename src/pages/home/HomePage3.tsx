import React from 'react';

const HomePage3: React.FC = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-[#020617] text-slate-900 dark:text-white font-sans selection:bg-cyan-500/30">
            {/* Background Effects */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-purple-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
            </div>

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-6">
                <div className=" mx-auto">
                    <div className="flex flex-col items-center text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-bold tracking-widest uppercase mb-8">
                            <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400 animate-pulse"></span>
                            Mainnet Live
                        </div>

                        <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-800 to-slate-500 dark:from-white dark:via-white dark:to-slate-500">
                            The Architecture <br /> of Future Finance.
                        </h1>

                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                            Decentralized, algorithmic, and unstoppable. Aether Wallet is the first neural-linked financial interface built for the next century of wealth.
                        </p>

                        <div className="flex flex-wrap justify-center gap-6">
                            <button className="group relative px-8 py-4 font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 transition-all group-hover:brightness-110"></div>
                                <span className="relative z-10 text-white">Initialize Protocol</span>
                            </button>
                            <button className="px-8 py-4 font-bold rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/50 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all text-slate-700 dark:text-slate-300">
                                Read Whitepaper
                            </button>
                        </div>
                    </div>

                    {/* Stats Bar */}
                    <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-4 p-1 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 backdrop-blur-xl">
                        {[
                            { label: 'TVL', value: '$4.2B+' },
                            { label: 'Latency', value: '12ms' },
                            { label: 'Uptime', value: '99.99%' },
                            { label: 'Nodes', value: '12,402' }
                        ].map((stat, idx) => (
                            <div key={idx} className="p-8 text-center border-r border-slate-200 dark:border-slate-800 last:border-none">
                                <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1 tracking-tight">{stat.value}</div>
                                <div className="text-xs font-bold text-cyan-600 dark:text-cyan-500/70 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Grid Pattern Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                <div className=" mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 p-1 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-3xl">
                            <div className="h-full p-12 bg-white dark:bg-[#020617] rounded-3xl border border-slate-200 dark:border-white/5">
                                <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Neural Optimization</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-lg">Our algorithms adapt to global market shifts in real-time, ensuring your assets are always positioned for maximum yield through non-custodial rebalancing.</p>
                            </div>
                        </div>
                        <div className="p-1 bg-gradient-to-br from-purple-500/20 to-transparent rounded-3xl">
                            <div className="h-full p-12 bg-white dark:bg-[#020617] rounded-3xl border border-slate-200 dark:border-white/5">
                                <h3 className="text-3xl font-bold mb-6 text-slate-900 dark:text-white">Quantum Safe</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-lg">Next-gen encryption protects your private keys against theoretical quantum computing threats.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage3;
