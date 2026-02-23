import React from 'react';
import { PRICING_TIERS, Icons } from '../constants';

const PricingSection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100/50 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-bold tracking-wider text-sm uppercase mb-2 block">Grand Opening Event</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
             런칭 기념 한정 특가
          </h2>
          <p className="text-gray-500">
            지금 예약하시면 할인된 가격으로 미디어파사드 축가 영상을 제작하실 수 있습니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {PRICING_TIERS.map((tier, index) => (
            <div 
                key={index} 
                className={`relative rounded-3xl p-1 transition-transform hover:-translate-y-2 duration-300 ${tier.recommended ? 'bg-gradient-to-b from-purple-400 to-pink-500 shadow-xl shadow-purple-200' : 'bg-gray-100 border border-gray-200'}`}
            >
                <div className={`rounded-[22px] h-full p-8 flex flex-col relative overflow-hidden ${tier.recommended ? 'bg-white' : 'bg-gray-50'}`}>
                    {tier.recommended && (
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-400 to-pink-500"></div>
                    )}
                    
                    {tier.recommended && (
                         <div className="absolute top-5 right-5">
                            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-3 py-1 rounded-full border border-purple-200">
                                BEST CHOICE
                            </span>
                        </div>
                    )}

                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.title}</h3>
                    <div className="flex items-baseline gap-2 mb-6">
                        <span className="text-gray-400 line-through text-lg">
                            {tier.originalPrice.toLocaleString()}원
                        </span>
                        <span className="text-4xl font-bold text-gray-900">
                            {tier.salePrice.toLocaleString()}
                        </span>
                        <span className="text-lg text-gray-600">원</span>
                    </div>

                    <div className="w-full h-px bg-gray-200 mb-6"></div>

                    <ul className="space-y-4 mb-8 flex-1">
                        {tier.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-gray-600">
                                <span className="mr-3 text-purple-500">
                                    <Icons.Star />
                                </span>
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <button className={`w-full py-4 rounded-xl font-bold transition-all duration-300 shadow-md ${
                        tier.recommended 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90' 
                        : 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50'
                    }`}>
                        상담 및 예약하기
                    </button>
                </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm">
                * VAT 별도 금액입니다. <br/>
                * 런칭 이벤트 가격은 예고 없이 종료될 수 있습니다.
            </p>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;