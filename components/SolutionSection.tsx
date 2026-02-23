import React from 'react';

const SolutionSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFFAFA] relative overflow-hidden">
       {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] bg-purple-100/40 rounded-full blur-[80px]" />
         <div className="absolute bottom-[10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/40 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* 1. Header */}
        <div className="text-center mb-16 relative z-20">
           <p className="text-gray-500 font-medium mb-3 tracking-wide">HEMA STUDIO PREMIUM</p>
           <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
             헤마스튜디오만의<br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                특별한 솔루션
             </span>
           </h2>
        </div>

        {/* 2. Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto relative z-20">
            {/* Feature 01: Media Art */}
            <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(168,85,247,0.1)] hover:border-purple-200 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-5">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-100 text-purple-600 font-bold text-sm">01</span>
                    <h3 className="text-xl font-bold text-gray-900">압도적인 영상미</h3>
                </div>
                <div className="rounded-2xl overflow-hidden mb-6 h-48 w-full relative">
                     <div className="absolute inset-0 bg-purple-900/5 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                     <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800" alt="Media Facade Art" className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"/>
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed break-keep">
                    밋밋한 스튜디오 배경이 아닙니다. 곡의 분위기에 맞는 <strong className="text-purple-700">20가지 미디어 아트</strong>가 당신을 감싸며 한 편의 영화 같은 장면을 연출합니다.
                </p>
            </div>

            {/* Feature 02: DAW Screen */}
            <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(59,130,246,0.1)] hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-5">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold text-sm">02</span>
                    <h3 className="text-xl font-bold text-gray-900">프로급 보컬 사운드</h3>
                </div>
                <div className="rounded-2xl overflow-hidden mb-6 h-48 w-full relative">
                     <div className="absolute inset-0 bg-blue-900/5 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                     <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800" alt="DAW Screen" className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"/>
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed break-keep">
                    노래 실력은 걱정하지 마세요. 전문 엔지니어의 <strong className="text-blue-600">1:1 정밀 보정</strong>을 통해 불안한 음정과 박자를 완벽하게 잡아, 듣기 좋은 목소리로 만들어드립니다.
                </p>
            </div>

            {/* Feature 03: Custom Content */}
            <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(236,72,153,0.1)] hover:border-pink-200 transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center gap-3 mb-5">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-pink-100 text-pink-600 font-bold text-sm">03</span>
                    <h3 className="text-xl font-bold text-gray-900">나만의 커스텀 배경</h3>
                </div>
                <div className="rounded-2xl overflow-hidden mb-6 h-48 w-full relative">
                     <div className="absolute inset-0 bg-pink-900/5 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                     <img src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800" alt="Couple Illustration" className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 mix-blend-multiply opacity-90"/>
                     <div className="absolute inset-0 bg-pink-100 mix-blend-color opacity-20"></div>
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed break-keep">
                    개인 로고나 추억이 담긴 영상이 있다면 가져오세요. 대형 미디어 월에 띄워 <strong className="text-pink-600">세상에 단 하나뿐인 커스텀 배경</strong>을 완성해드립니다.
                </p>
            </div>
        </div>

      </div>
    </section>
  );
};

export default SolutionSection;