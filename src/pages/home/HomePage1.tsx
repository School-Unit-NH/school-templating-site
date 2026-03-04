import React from 'react';
import DemoComponentWrapper from '../../components/DemoComponentWrapper';

const HomePage1: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-12 lg:pt-32 lg:pb-32 px-6">
                <div className=" mx-auto">
                    <div className="text-center">
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8">
                            Banking for the <span className="text-blue-600">modern era</span>.
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
                            Nexus provides a seamless, secure, and intelligent platform for all your financial needs. Experience the future of personal banking today.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <button className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                                Open Free Account
                            </button>
                            <button className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                                Learn More
                            </button>
                        </div>
                    </div>

                    <div className="mt-20 relative">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                        </div>
                    </div>
                    <DemoComponentWrapper>
                        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50 dark:invert dark:opacity-30">
                            <div className="flex justify-center items-center text-xl font-bold">TRUSTED</div>
                            <div className="flex justify-center items-center text-xl font-bold">BY</div>
                            <div className="flex justify-center items-center text-xl font-bold">THE</div>
                            <div className="flex justify-center items-center text-xl font-bold">BEST</div>
                        </div>
                        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50 dark:invert dark:opacity-30">
                            <div className="flex justify-center items-center text-xl font-bold">TRUSTED</div>
                            <div className="flex justify-center items-center text-xl font-bold">BY</div>
                            <div className="flex justify-center items-center text-xl font-bold">THE</div>
                            <div className="flex justify-center items-center text-xl font-bold">EST</div>
                        </div>
                        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50 dark:invert dark:opacity-30">
                            <div className="flex justify-center items-center text-xl font-bold">TRUSTED</div>
                            <div className="flex justify-center items-center text-xl font-bold">BY</div>
                            <div className="flex justify-center items-center text-xl font-bold">THE</div>
                            <div className="flex justify-center items-center text-xl font-bold">ST</div>
                        </div>
                        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-50 dark:invert dark:opacity-30">
                            <div className="flex justify-center items-center text-xl font-bold">TRUSTED</div>
                            <div className="flex justify-center items-center text-xl font-bold">BY</div>
                            <div className="flex justify-center items-center text-xl font-bold">THE</div>
                            <div className="flex justify-center items-center text-xl font-bold">T</div>
                        </div>
                    </DemoComponentWrapper>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white dark:bg-slate-950 px-6">
                <div className=" mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                title: 'Instant Transfers',
                                description: 'Send money to anyone, anywhere in the world, instantly and with zero fees.',
                                icon: '⚡'
                            },
                            {
                                title: 'Smart Savings',
                                description: 'Our AI-driven tools help you save more by analyzing your spending habits.',
                                icon: '📈'
                            },
                            {
                                title: 'Bank-Grade Security',
                                description: 'Your security is our priority. We use the latest encryption and biometric tech.',
                                icon: '🛡️'
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-8 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-100 dark:hover:border-blue-900 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-all">
                                <div className="text-4xl mb-6">{feature.icon}</div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage1;
