import { ArrowLeft, ArrowRight } from "lucide-react";
import React, { useState } from "react";

export default function DemoComponentWrapper({ children }: { children: React.ReactNode[] }) {
    const [currentComponent, setCurrentComponent] = useState(0);

    const next = () => setCurrentComponent(cur => Math.min(children.length - 1, cur + 1));
    const prev = () => setCurrentComponent(cur => Math.max(0, cur - 1));

    return (
        <div className="group relative my-16 w-full">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl shadow-slate-200/50 dark:shadow-none">
                <div
                    className="flex transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                    style={{ transform: `translateX(-${currentComponent * 100}%)` }}
                >
                    {children.map((child, index) => (
                        <div key={index} className="w-full flex-shrink-0 p-8 md:p-12">
                            {child}
                        </div>
                    ))}
                </div>

                <div className="absolute inset-y-0 left-4 flex items-center">
                    <button
                        disabled={currentComponent === 0}
                        onClick={prev}
                        className="p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white shadow-lg opacity-0 group-hover:opacity-100 disabled:opacity-0 transition-all hover:scale-110 active:scale-95"
                        aria-label="Previous component"
                    >
                        <ArrowLeft size={20} />
                    </button>
                </div>
                <div className="absolute inset-y-0 right-4 flex items-center">
                    <button
                        disabled={currentComponent === children.length - 1}
                        onClick={next}
                        className="p-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white shadow-lg opacity-0 group-hover:opacity-100 disabled:opacity-0 transition-all hover:scale-110 active:scale-95"
                        aria-label="Next component"
                    >
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-3">
                {children.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentComponent(index)}
                        className={`transition-all duration-300 rounded-full ${currentComponent === index
                                ? "w-8 h-2.5 bg-blue-600"
                                : "w-2.5 h-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
                            }`}
                        aria-label={`Go to component ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}