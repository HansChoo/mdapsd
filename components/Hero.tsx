import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Spline Background - Zoomed in */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <div className="w-full h-full transform scale-125 origin-center">
            <iframe 
            src='https://my.spline.design/3dglassherobg-dNtwaIigKV1CkKHJdgzdjllh/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            title="Spline 3D Background"
            className="w-full h-full opacity-90"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            />
        </div>
      </div>

      {/* Overlay Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none px-6">
        
        {/* New Design: Glass Frame Title */}
        {/* Background darkened to bg-black/40 for better text visibility */}
        <div className="relative backdrop-blur-md bg-black/40 border border-white/20 p-8 md:p-12 rounded-[2rem] shadow-2xl overflow-hidden max-w-4xl w-full text-center group">
          
          {/* Shine Effect */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

          {/* Top Label */}
          <div className="mb-6 flex items-center justify-center gap-4">
             <div className="h-px w-8 md:w-16 bg-gradient-to-r from-transparent to-purple-200"></div>
             <span className="text-purple-200 tracking-[0.3em] text-xs md:text-sm uppercase font-medium">Hema Studio Premium</span>
             <div className="h-px w-8 md:w-16 bg-gradient-to-l from-transparent to-purple-200"></div>
          </div>

          {/* Main Title */}
          <h1 className="flex flex-col gap-2 mb-8">
            <span className="text-lg md:text-2xl font-light text-gray-200 tracking-[0.2em] block opacity-90">
              상상 그 이상의 무대
            </span>
            <span className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-100 via-white to-pink-100 tracking-wider drop-shadow-sm mt-4 pb-2 leading-tight">
              프리미엄<br className="md:hidden" /> 미디어파사드 영상
            </span>
          </h1>

          {/* Description */}
          <p className="text-gray-100 text-sm md:text-lg font-light leading-relaxed max-w-2xl mx-auto opacity-90">
            유튜브용 커버 영상부터 결혼식 셀프 축가까지.<br/>
            압도적인 몰입감의 무대에서 당신만의 영상을 만들어보세요.
          </p>
          
          {/* Decorative Corners */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/30 rounded-tl-lg"></div>
          <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/30 rounded-tr-lg"></div>
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/30 rounded-bl-lg"></div>
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/30 rounded-br-lg"></div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 pointer-events-auto cursor-pointer animate-bounce text-white hover:text-purple-200 transition-colors">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          fill="none" 
          viewBox="0 0 24 24" 
          strokeWidth={1} 
          stroke="currentColor" 
          className="w-8 h-8 opacity-70"
          onClick={() => {
            const nextSection = document.getElementById('pain-points');
            nextSection?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;