import React from 'react';

const IntroSection: React.FC = () => {
  return (
    <section id="intro" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-100/50 to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="md:w-1/2 space-y-8">
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-200 bg-white text-purple-600 text-sm font-semibold tracking-wider mb-2 shadow-sm">
              PREMIUM UPGRADE
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900">
              기존 셀프축가의 감동에<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">시각적 전율</span>을 더하다
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              우리스튜디오의 베스트셀러 '셀프축가영상'이 미디어파사드 기술과 만났습니다.
              기존의 꼼꼼한 <strong className="text-purple-600">보컬 녹음 및 음정 보정</strong> 서비스는 그대로 유지하면서,
              영상 촬영의 퀄리티를 차원이 다르게 업그레이드했습니다.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg shadow-gray-200/50">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Sound</h3>
                <p className="text-gray-500 text-sm">전문 엔지니어의<br/>정밀한 음정 보정</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-2xl border border-purple-100 shadow-lg shadow-purple-100/50">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Visual</h3>
                <p className="text-gray-600 text-sm">몰입감을 극대화하는<br/>초대형 미디어 월</p>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full h-[500px] rounded-3xl overflow-hidden relative group shadow-2xl shadow-gray-200">
            <img 
              src="https://picsum.photos/id/452/800/1000" 
              alt="Media Facade Studio" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-8 left-8">
              <p className="text-sm font-light tracking-widest text-white/90 mb-2">THE STAGE</p>
              <h3 className="text-3xl font-bold text-white">압도적인 스케일의<br/>미디어 아트 배경</h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IntroSection;