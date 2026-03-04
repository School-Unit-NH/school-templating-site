import React from 'react';

const HomePage2: React.FC = () => {
    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-pink-500/20 blur-[120px] -z-10"></div>

                <div className=" mx-auto text-center">
                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase bg-indigo-50 dark:bg-indigo-900/30 rounded-full">
                        The New Standard
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight">
                        Payments <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                            Redefined.
                        </span>
                    </h1>
                    <p className="text-2xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-12 font-medium">
                        Vivid Pay is built for creators, innovators, and disruptors. Manage your wealth with a platform that moves as fast as you do.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <button className="h-16 px-10 bg-indigo-600 text-white font-bold rounded-2xl hover:scale-105 transition-transform shadow-2xl shadow-indigo-200">
                            Get Started Now
                        </button>
                        <button className="h-16 px-10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-500 transition-colors">
                            Watch Demo
                        </button>
                    </div>
                </div>

                {/* Floating Cards Mockup */}
                <div className="mt-24 relative max-w-5xl mx-auto">
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-800 relative z-10">
                        <div className="aspect-[16/9] bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center">
                            <span className="text-slate-300 dark:text-slate-600 font-bold text-4xl">DASHBOARD PREVIEW</span>
                        </div>
                    </div>
                    <div className="absolute -top-12 -right-12 w-64 h-80 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-[2rem] shadow-2xl rotate-6 -z-10 hidden lg:block"></div>
                    <div className="absolute top-24 -left-12 w-64 h-80 bg-gradient-to-br from-pink-500 to-rose-500 rounded-[2rem] shadow-2xl -rotate-12 -z-10 hidden lg:block"></div>
                </div>
            </section>

            {/* Grid Section */}
            <section className="py-32 px-6">
                <div className=" mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-12 bg-slate-900 rounded-[3rem] text-white">
                            <h2 className="text-4xl font-black mb-6">Global Scale.</h2>
                            <p className="text-slate-400 text-xl mb-8">Send and receive money in 150+ currencies with the click of a button.</p>
                            <div className="text-6xl font-black text-indigo-500">150+</div>
                        </div>
                        <div className="p-12 bg-indigo-50 dark:bg-indigo-950/50 rounded-[3rem] text-slate-900 dark:text-slate-100">
                            <h2 className="text-4xl font-black mb-6">Real-time Data.</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-xl mb-8">Every transaction, every insight, delivered instantly to your fingertips.</p>
                            <div className="text-6xl font-black text-indigo-600 dark:text-indigo-400">0.1s</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage2;
