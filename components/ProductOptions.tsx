import React, { useState, useRef, useEffect } from 'react';
import { MEDIA_FACADE_TYPES, PRICING_TIERS, BACKGROUND_PRESETS } from '../constants';
import { useConsultation } from '../contexts/ConsultationContext';

const ProductOptions: React.FC = () => {
  const { openConsultation } = useConsultation();
  const [selectedImage, setSelectedImage] = useState<{url: string, title: string, sub: string} | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const scrollAccumulator = useRef(0); // For handling sub-pixel scrolling

  // Duplicate presets for seamless infinite scroll
  const doubledPresets = [...BACKGROUND_PRESETS, ...BACKGROUND_PRESETS];

  // Manual Scroll
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = direction === 'left' ? -400 : 400;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Auto Scroll Effect
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let animationFrameId: number;
    const scrollSpeed = 0.8; // Speed of auto-scroll

    const animateScroll = () => {
      if (!isPaused && container) {
        // Accumulate fractional scroll amounts
        scrollAccumulator.current += scrollSpeed;
        
        // Only move when we have at least 1 pixel to move
        if (scrollAccumulator.current >= 1) {
             const pixelMove = 1; // Move 1px at a time for smoothness
             scrollAccumulator.current -= pixelMove;
             
             // Check if we reached the halfway point (end of first set)
             // We use >= here. If scrolling is blocked (end of container), this might fail in single list,
             // but with doubled list, we reset to 0 way before the physical end.
             if (container.scrollLeft >= (container.scrollWidth / 2)) {
                 // Seamlessly jump back to start
                 // Subtract half width to maintain exact visual position if we overshot slightly
                 container.scrollLeft = container.scrollLeft - (container.scrollWidth / 2);
             } else {
                 container.scrollLeft += pixelMove;
             }
        }
      }
      animationFrameId = requestAnimationFrame(animateScroll);
    };

    animationFrameId = requestAnimationFrame(animateScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  return (
    <section className="py-24 bg-[#FFFAFA] relative overflow-hidden">
      {/* Custom Styles for hiding scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] bg-purple-100/40 rounded-full blur-[80px]" />
         <div className="absolute bottom-[10%] left-[-10%] w-[50%] h-[50%] bg-pink-100/40 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-20 md:mb-32">
           <span className="text-purple-600 font-bold tracking-widest text-xs uppercase mb-3 block">Service & Pricing</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              상품 구성 및 가격
            </span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
             아티스트를 위한 커버 영상부터, 신랑신부를 위한 축가 영상까지.<br className="hidden md:block"/>
             원하는 컨셉과 인원수에 맞춰 상품을 선택하세요.
          </p>
        </div>

        {/* STEP 1: CONCEPTS (Redesigned Layout) */}
        <div className="mb-12 max-w-6xl mx-auto space-y-16">
            {MEDIA_FACADE_TYPES.map((type, index) => {
                const isTypeA = index === 0;
                
                // Intuitive Naming
                const englishTitle = isTypeA ? "Media Art" : "Custom Background";
                const koreanTitle = isTypeA ? "미디어아트 배경" : "커스텀 배경"; 
                const accentColor = isTypeA ? "text-purple-600" : "text-pink-600";
                const bgAccent = isTypeA ? "bg-purple-50" : "bg-pink-50";
                const isComingSoon = !isTypeA;
                
                return (
                    <div key={index} className={`relative bg-white/80 backdrop-blur-md rounded-[2.5rem] p-6 md:p-12 border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-500 group ${isComingSoon ? 'overflow-hidden' : 'hover:shadow-[0_20px_40px_rgba(168,85,247,0.1)]'}`}>
                        
                        {/* Coming Soon Overlay */}
                        {isComingSoon && (
                            <div className="absolute inset-0 z-50 bg-white/60 backdrop-blur-[2px] flex flex-col items-center justify-center rounded-[2.5rem]">
                                <span className="bg-gray-900 text-white px-6 py-2 rounded-full text-lg font-bold tracking-widest uppercase shadow-xl animate-pulse">
                                    Coming Soon
                                </span>
                                <p className="text-gray-600 font-medium mt-3 text-sm">준비 중인 상품입니다</p>
                            </div>
                        )}

                        <div className={`${isComingSoon ? 'grayscale opacity-50 pointer-events-none' : ''}`}>
                            
                            {/* TOP SECTION: Text + Main Video Visual */}
                            <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start mb-12">
                                
                                {/* Left Content */}
                                <div className="w-full lg:w-5/12 pt-2">
                                    <div className="flex items-baseline gap-4 mb-2">
                                        <span className={`text-5xl md:text-6xl font-serif font-bold text-gray-200 select-none`}>
                                            0{index + 1}
                                        </span>
                                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">
                                            {koreanTitle}
                                        </h3>
                                    </div>
                                    <div className={`inline-block mt-2 ${bgAccent} px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase ${accentColor}`}>
                                        {englishTitle}
                                    </div>
                                    
                                    <p className="text-gray-600 leading-loose my-8 text-base md:text-lg break-keep">
                                        {type.description}
                                    </p>

                                    <div className="flex flex-wrap gap-3">
                                        {type.tags.map((tag, tIdx) => (
                                            <span key={tIdx} className={`px-4 py-2 rounded-xl ${bgAccent} ${accentColor} text-sm font-bold flex items-center gap-2`}>
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Right Content: Main Video Preview */}
                                <div className="w-full lg:w-7/12">
                                    {isTypeA ? (
                                        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-purple-200/40 border border-white/50 group/video cursor-pointer bg-black">
                                            <img 
                                                src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200&auto=format&fit=crop" 
                                                alt="Media Art Atmosphere" 
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover/video:scale-105 opacity-90 group-hover/video:opacity-100"
                                            />
                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover/video:opacity-80 transition-opacity"></div>
                                            
                                            {/* Play Button */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-20 h-20 bg-white/10 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-300 group-hover/video:scale-110 group-hover/video:bg-white/20">
                                                    <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
                                                        <path d="M8 5v14l11-7z" />
                                                    </svg>
                                                </div>
                                            </div>
                                            
                                            {/* Subtle Tag */}
                                            <div className="absolute bottom-6 right-6">
                                                <div className="bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                                                    Preview Video
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        /* Type B Placeholder */
                                        <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl shadow-gray-200/50 bg-black">
                                            <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 group-hover:bg-gray-800 transition-colors border border-gray-800">
                                                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4 backdrop-blur-sm border border-white/20">
                                                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M8 5v14l11-7z" />
                                                    </svg>
                                                </div>
                                                <p className="text-gray-400 text-sm font-medium tracking-wide">Custom Video Upload</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* BOTTOM SECTION: Carousel Gallery (Only for Type A) */}
                            {isTypeA && (
                                <div className="mt-16 pt-10 border-t border-gray-100">
                                    <div className="flex items-end justify-between mb-8 px-2">
                                        <div>
                                            <h4 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                                20가지 테마 갤러리
                                                <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded-md font-bold">ALL</span>
                                            </h4>
                                            <p className="text-gray-500 text-sm mt-2">
                                                좌우로 스크롤하여 취향에 맞는 배경을 확인해보세요.
                                            </p>
                                        </div>
                                        {/* Navigation Buttons */}
                                        <div className="hidden md:flex gap-3">
                                            <button 
                                                onClick={() => scroll('left')}
                                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-200 hover:text-purple-600 transition-all active:scale-95"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                </svg>
                                            </button>
                                            <button 
                                                onClick={() => scroll('right')}
                                                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-purple-50 hover:border-purple-200 hover:text-purple-600 transition-all active:scale-95"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Horizontal Scroll Container */}
                                    <div 
                                        className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 px-2"
                                        ref={scrollContainerRef}
                                        onMouseEnter={() => setIsPaused(true)}
                                        onMouseLeave={() => setIsPaused(false)}
                                    >
                                        {doubledPresets.map((bg, index) => (
                                            <div 
                                                key={`${bg.id}-${index}`} 
                                                className="snap-center shrink-0 w-[280px] md:w-[340px] aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-purple-200/40 transition-all duration-300 group/card relative"
                                                onClick={() => setSelectedImage(bg)}
                                            >
                                                <img 
                                                    src={bg.url} 
                                                    alt={bg.title} 
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover/card:opacity-90 transition-opacity"></div>
                                                
                                                <div className="absolute bottom-0 left-0 w-full p-5">
                                                    <div className="transform translate-y-2 group-hover/card:translate-y-0 transition-transform duration-300">
                                                        <span className="text-purple-300 text-xs font-bold tracking-widest uppercase mb-1 block">Theme {bg.id < 10 ? `0${bg.id}` : bg.id}</span>
                                                        <h5 className="text-white text-lg font-bold truncate">{bg.sub}</h5>
                                                    </div>
                                                </div>

                                                {/* Hover Zoom Icon */}
                                                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity transform scale-75 group-hover/card:scale-100 duration-300">
                                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                );
            })}
        </div>

        {/* STEP 2: PRICING (Styled like PainPoints Conclusion Box) */}
        <div className="max-w-5xl mx-auto">
             {/* Mobile: 2 cols, Desktop: 2 cols */}
             <div className="grid grid-cols-2 gap-3 md:gap-12 px-0 md:px-4">
                {PRICING_TIERS.map((tier, index) => {
                    const isFirst = index === 0;
                    // Gradient borders based on tier
                    const gradientClass = isFirst 
                        ? "from-purple-300 to-purple-500" 
                        : "from-pink-300 to-pink-500";
                    const buttonGradient = isFirst
                        ? "from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400"
                        : "from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400";
                    
                    const iconColor = isFirst ? "text-purple-500" : "text-pink-500";

                    return (
                        <div key={index} className={`group relative p-[2px] md:p-[3px] rounded-[1.5rem] md:rounded-[2.5rem] bg-gradient-to-br ${gradientClass} shadow-xl shadow-gray-200 hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 hover:-translate-y-2`}>
                            {/* Inner Card Content */}
                            <div className="bg-white rounded-[1.4rem] md:rounded-[2.3rem] p-5 md:p-10 h-full flex flex-col items-center text-center justify-between relative overflow-hidden">
                                
                                {/* Background Glow */}
                                <div className={`absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 ${isFirst ? 'bg-purple-50' : 'bg-pink-50'} rounded-full blur-2xl md:blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none group-hover:opacity-80 transition-opacity`}></div>

                                <div className="w-full pt-2 md:pt-4 relative z-10">
                                    <h3 className="text-xl md:text-3xl font-bold text-gray-900 mb-1 md:mb-2">{tier.title}</h3>
                                    <p className="text-gray-400 text-[10px] md:text-sm font-medium tracking-wide uppercase break-keep">Media Facade Edition</p>
                                </div>

                                <div className="mt-6 mb-4 md:my-10 w-full relative z-10">
                                    <div className="flex flex-col items-center">
                                        <span className="text-gray-400 line-through text-xs md:text-lg mb-0.5 md:mb-1">{tier.originalPrice.toLocaleString()}원</span>
                                        <div className="flex items-center justify-center gap-0.5 md:gap-1">
                                            <span className={`text-2xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${isFirst ? 'from-purple-600 to-purple-800' : 'from-pink-600 to-pink-800'}`}>
                                                {tier.salePrice.toLocaleString()}
                                            </span>
                                            <span className="text-gray-600 text-sm md:text-xl font-medium mt-1 md:mt-4">원</span>
                                        </div>
                                    </div>
                                </div>

                                {/* FEATURES LIST - ADDED HERE */}
                                <div className="w-full mb-8 relative z-10 px-1 md:px-4">
                                     <div className="h-px w-full bg-gray-100 mb-6"></div>
                                     <ul className="space-y-3 text-left">
                                          {tier.features.map((feature, fIdx) => (
                                              <li key={fIdx} className="flex items-start text-gray-600 text-xs md:text-base font-medium leading-snug">
                                                  <svg className={`w-4 h-4 md:w-5 md:h-5 mr-2 shrink-0 ${iconColor} mt-0.5`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                  </svg>
                                                  {feature}
                                              </li>
                                          ))}
                                     </ul>
                                </div>

                                <button 
                                    onClick={openConsultation}
                                    className={`w-full py-3 md:py-5 rounded-xl md:rounded-2xl font-bold text-xs md:text-base text-white shadow-lg bg-gradient-to-r ${buttonGradient} transition-all duration-300 transform group-hover:scale-[1.02] relative z-10 flex items-center justify-center gap-1 md:gap-2`}
                                >
                                    <span>예약하기</span>
                                    <svg className="w-3 h-3 md:w-5 md:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    );
                })}
             </div>

             <p className="text-center text-gray-400 text-xs mt-12 leading-relaxed">
                * 런칭 이벤트 가격은 예고 없이 변동될 수 있습니다.
             </p>
        </div>

        {/* IMAGE PREVIEW MODAL */}
        {selectedImage && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <div 
                    className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    onClick={() => setSelectedImage(null)}
                ></div>
                <div className="relative bg-white rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl animate-float">
                    <button 
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                    <div className="aspect-video w-full bg-black relative flex items-center justify-center">
                        <img 
                            src={selectedImage.url.replace('w=600', 'w=1200')} 
                            alt={selectedImage.title} 
                            className="w-full h-full object-cover opacity-90"
                        />
                         {/* Play Button Overlay */}
                         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center pl-1 border border-white/30">
                                <svg className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8 5v14l11-7z" />
                                </svg>
                            </div>
                         </div>
                    </div>
                    <div className="p-6 bg-white">
                        <h4 className="text-2xl font-bold text-gray-900 mb-1">{selectedImage.id < 10 ? `0${selectedImage.id}` : selectedImage.id}. {selectedImage.title}</h4>
                        <p className="text-gray-500">{selectedImage.sub}</p>
                    </div>
                </div>
            </div>
        )}

      </div>
    </section>
  );
};

export default ProductOptions;