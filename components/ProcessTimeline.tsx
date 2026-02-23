import React from 'react';
import { PROCESS_STEPS } from '../constants';

const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-purple-50 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-purple-600 font-bold tracking-widest text-xs uppercase mb-3 block">Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">완벽한 영상을 위한 여정</h2>
          <p className="text-gray-500">체계적인 시스템으로 최상의 결과물을 약속합니다.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-200 via-pink-200 to-gray-200 transform md:-translate-x-1/2"></div>

            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="flex flex-col md:flex-row items-center mb-16 md:mb-24 last:mb-0 group relative">
                
                {/* Dot on Line */}
                <div className="absolute left-[19px] md:left-1/2 top-0 w-4 h-4 rounded-full bg-white border-4 border-purple-500 z-20 transform md:-translate-x-1/2 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>

                {/* Content Wrapper - alternating for desktop */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:order-last text-left'}`}>
                   
                   {/* Card */}
                   <div className={`bg-white p-6 md:p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(168,85,247,0.1)] hover:-translate-y-1 group-hover:border-purple-200 relative overflow-hidden ${idx % 2 === 0 ? 'md:items-end' : 'md:items-start'}`}>
                        {/* Subtle number bg */}
                        <div className={`absolute -bottom-6 text-9xl font-bold text-gray-50 opacity-50 z-0 pointer-events-none leading-none ${idx % 2 === 0 ? '-right-4' : '-left-4'}`}>
                            {step.number}
                        </div>

                        <div className="relative z-10">
                            <div className={`flex items-center gap-3 mb-4 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                            </div>
                            <p className="text-gray-600 leading-relaxed word-keep text-sm md:text-base">
                                {step.description}
                            </p>
                        </div>
                   </div>

                </div>

                {/* Empty Half for Desktop Layout balance */}
                <div className="hidden md:block w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProcessTimeline;