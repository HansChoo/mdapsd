import React from 'react';

const PainPoints: React.FC = () => {
  // Mixed worries for both Cover Artists & Wedding Couples
  const backgroundWorries = [
    // General / Vocals
    { text: "음정이 불안해요 😭", top: "8%", left: "22%", opacity: 0.6, delay: "0s" },
    { text: "고음 불가... 🚫", top: "12%", left: "48%", opacity: 0.5, delay: "1.2s" },
    { text: "보정 티 나면 어쩌지?", top: "36%", left: "30%", opacity: 0.45, delay: "2.3s" },
    { text: "내 목소리가 싫어요", top: "42%", left: "48%", opacity: 0.7, delay: "2s" },
    { text: "삑사리 나면... 😱", top: "86%", left: "22%", opacity: 0.7, delay: "1.9s" },

    // Cover Video / Youtube
    { text: "배경이 너무 밋밋해", top: "15%", left: "72%", opacity: 0.55, delay: "2.5s" },
    { text: "조회수 잘 나올까?", top: "20%", left: "38%", opacity: 0.55, delay: "3s" },
    { text: "영상 퀄리티 욕심나", top: "28%", left: "82%", opacity: 0.6, delay: "4s" },
    { text: "전문가처럼 보이고 싶어", top: "15%", left: "32%", opacity: 0.5, delay: "1.0s" },
    { text: "촬영 장비가 없어요", top: "62%", left: "68%", opacity: 0.5, delay: "4.5s" },
    
    // Wedding / Self-congratulatory
    { text: "하객들이 웃을까 봐", top: "18%", left: "62%", opacity: 0.5, delay: "1.2s" },
    { text: "너무 떨릴 것 같아요", top: "22%", left: "15%", opacity: 0.65, delay: "0.5s" },
    { text: "망치면 평생 후회", top: "84%", left: "52%", opacity: 0.5, delay: "4.2s" },
    { text: "라이브는 절대 무리", top: "82%", left: "42%", opacity: 0.5, delay: "3.8s" },
    { text: "특별한 선물이 될까?", top: "70%", left: "65%", opacity: 0.6, delay: "2.1s" },

    // General Production
    { text: "비용이 부담돼요 💸", top: "64%", left: "32%", opacity: 0.55, delay: "0.2s" },
    { text: "촌스러운 건 질색", top: "60%", left: "18%", opacity: 0.5, delay: "1.5s" },
    { text: "MR은 어디서 구하지", top: "88%", left: "72%", opacity: 0.6, delay: "0.5s" },
    { text: "연습할 공간 부족", top: "78%", left: "32%", opacity: 0.5, delay: "3.2s" },
    { text: "녹음실 처음이라...", top: "35%", left: "20%", opacity: 0.45, delay: "1.5s" },
    { text: "표정 연기 어색해 😐", top: "56%", left: "78%", opacity: 0.6, delay: "2.8s" },
  ];

  return (
    <section id="pain-points" className="py-24 bg-[#FFFAFA] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-100/40 rounded-full blur-[80px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-100/40 rounded-full blur-[80px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10 md:mb-16 relative z-20">
          <p className="text-gray-500 font-medium mb-3 tracking-wide">누구나 한 번쯤 하는 고민</p>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
              퀄리티와 실력 때문에 망설이셨나요?
            </span>
          </h2>
        </div>

        {/* Unified Scattered Layout (Mobile & Desktop) */}
        {/* Mobile: Taller height to stack elements, Desktop: Fixed height */}
        <div className="relative h-[850px] md:h-[700px] w-full mb-12 select-none">
           
           {/* --- Background Blurred Opinions (Visual Cloud) --- */}
           {backgroundWorries.map((item, idx) => (
             <div 
                key={idx}
                className="absolute animate-float whitespace-nowrap"
                style={{ 
                    top: item.top, 
                    left: item.left, 
                    opacity: item.opacity, 
                    animationDelay: item.delay,
                    filter: `blur(${item.opacity < 0.5 ? '1px' : '0px'})`
                }}
             >
                <div className="bg-white px-3 py-1 md:px-4 md:py-2 rounded-full border border-gray-100 text-gray-400 font-light shadow-sm text-xs md:text-sm lg:text-base">
                    {item.text}
                </div>
             </div>
           ))}

           {/* --- Main Sharp Opinions --- */}
           
           {/* 1. Youtube/Visuals */}
           <div className="absolute top-[2%] md:top-10 left-[5%] md:left-[15%] z-10 animate-float w-[90%] md:w-auto" style={{ animationDelay: '0.5s' }}>
              <div className="bg-white/95 backdrop-blur-sm px-6 py-4 md:px-8 md:py-6 rounded-2xl rounded-bl-none shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-purple-100 max-w-full md:max-w-md hover:scale-105 transition-transform hover:border-purple-300 hover:shadow-purple-100/50">
                <span className="text-gray-400 text-[10px] md:text-xs font-bold tracking-wider block mb-2 uppercase">유튜버 김OO님</span>
                <p className="text-lg md:text-xl text-gray-800 font-medium leading-snug">
                  "유튜브에 올릴 건데<br/>
                  <span className="text-purple-500 font-bold bg-purple-50 px-1 rounded">배경이 너무 밋밋</span>해서 고민이에요 😔"
                </p>
              </div>
           </div>

           {/* 2. Wedding/Live Anxiety */}
           <div className="absolute top-[27%] md:top-32 right-[5%] md:right-[15%] z-10 animate-float w-[90%] md:w-auto flex justify-end md:block" style={{ animationDelay: '1.5s' }}>
              <div className="bg-white/95 backdrop-blur-sm px-6 py-4 md:px-8 md:py-6 rounded-2xl rounded-br-none shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-purple-100 max-w-full md:max-w-md text-right hover:scale-105 transition-transform hover:border-purple-300 hover:shadow-purple-100/50">
                <span className="text-gray-400 text-[10px] md:text-xs font-bold tracking-wider block mb-2 uppercase">예비신부 양OO님</span>
                <p className="text-lg md:text-xl text-gray-800 font-medium leading-snug">
                  "하객들 앞에서 직접 부르자니<br/><span className="text-red-500 font-bold bg-red-50 px-1 rounded">실수할까 봐</span> 너무 떨려요 😰"
                </p>
              </div>
           </div>

           {/* 3. Professional Vibe */}
           <div className="absolute top-[52%] md:top-auto md:bottom-24 left-[5%] md:left-[18%] z-10 animate-float w-[90%] md:w-auto" style={{ animationDelay: '2.5s' }}>
              <div className="bg-white/95 backdrop-blur-sm px-6 py-4 md:px-8 md:py-6 rounded-2xl rounded-tr-none shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-pink-100 max-w-full md:max-w-md hover:scale-105 transition-transform hover:border-pink-300 hover:shadow-pink-100/50">
                <span className="text-gray-400 text-[10px] md:text-xs font-bold tracking-wider block mb-2 uppercase">커버 가수 박OO님</span>
                <p className="text-lg md:text-xl text-gray-800 font-medium leading-snug">
                  "나도 가수들처럼<br/>
                  <span className="text-pink-500 font-bold bg-pink-50 px-1 rounded">뮤직비디오 같은 영상</span> 찍고 싶어요! ✨"
                </p>
              </div>
           </div>

           {/* 4. Vocal Correction */}
           <div className="absolute top-[77%] md:top-auto md:bottom-48 right-[5%] md:right-[18%] z-10 animate-float w-[90%] md:w-auto flex justify-end md:block" style={{ animationDelay: '1.0s' }}>
              <div className="bg-white/95 backdrop-blur-sm px-6 py-4 md:px-8 md:py-6 rounded-2xl rounded-tl-none shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-blue-100 max-w-full md:max-w-md text-right hover:scale-105 transition-transform hover:border-blue-300 hover:shadow-blue-100/50">
                <span className="text-gray-400 text-[10px] md:text-xs font-bold tracking-wider block mb-2 uppercase">일반인 축가 최OO님</span>
                <p className="text-lg md:text-xl text-gray-800 font-medium leading-snug">
                  "노래를 못해서<br/>
                  <span className="text-blue-500 font-bold bg-blue-50 px-1 rounded">음정 보정</span>이 꼭 필요해요! 🎤"
                </p>
              </div>
           </div>
        </div>

        {/* Conclusion / CTA */}
        <div className="text-center relative">
            {/* Divider */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent -translate-y-1/2 z-0"></div>
            
            <div className="relative z-10 inline-block bg-white p-3 rounded-full shadow-sm mb-8 animate-bounce">
                <div className="w-10 h-10 flex items-center justify-center bg-purple-50 rounded-full text-xl text-purple-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                    </svg>
                </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 p-[3px] rounded-3xl shadow-2xl shadow-purple-200/50 transform transition-all hover:scale-[1.01] max-w-4xl mx-auto">
                <div className="bg-white rounded-[21px] py-12 px-6 md:px-16 relative overflow-hidden">
                    {/* Subtle Background pattern inside CTA */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none"></div>

                    <h3 className="text-2xl md:text-4xl font-bold text-gray-900 mb-8 leading-snug relative z-10">
                        커버 영상부터 셀프 축가까지, <br className="md:hidden" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-extrabold border-b-4 border-purple-100 inline-block pb-1">
                             프리미엄 미디어파사드 영상으로
                        </span><br/>
                        완벽하게 해결해 드립니다
                    </h3>
                    <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-12 text-left md:text-center relative z-10 mb-10">
                        <div className="flex items-start md:items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-1 md:mt-0">
                                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <p className="text-gray-600 text-lg">전문 보정으로 <span className="text-gray-900 font-bold">누구나 가수처럼</span></p>
                        </div>
                        <div className="flex items-start md:items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-1 md:mt-0">
                                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <p className="text-gray-600 text-lg">압도적 영상미로 <span className="text-gray-900 font-bold">시선 집중 퀄리티</span></p>
                        </div>
                    </div>

                    {/* Definition Added Here */}
                    <div className="relative z-10 pt-8 border-t border-gray-100">
                        <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                            <span className="font-bold text-gray-500">💡 미디어파사드란?</span><br/>
                            벽을 거대한 캔버스 삼아 빛과 영상으로 그림을 그리는 최첨단 미디어 아트 기술입니다.<br/>
                            단순한 조명을 넘어, 당신의 노래에 맞춰 별이 쏟아지고 꽃이 피어나는 마법 같은 경험을 선사합니다.
                        </p>
                    </div>

                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default PainPoints;