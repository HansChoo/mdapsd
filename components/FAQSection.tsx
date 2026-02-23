import React, { useState } from 'react';
import { useConsultation } from '../contexts/ConsultationContext';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "노래를 정말 못하는데 괜찮나요?",
    answer: "네, 걱정하지 마세요! 전문 사운드 엔지니어가 녹음 후 음정과 박자를 정밀하게 보정해 드립니다. 마치 앨범을 낸 가수처럼 매끄럽고 듣기 좋은 목소리로 만들어 드리니 자신감만 가지고 오세요."
  },
  {
    question: "유튜브나 SNS에 업로드해도 되나요?",
    answer: "네, 물론입니다. 커버 영상 제작 목적에 맞춰 고화질 영상 파일을 제공해 드립니다. 단, 커버 곡의 저작권과 관련된 수익 창출 여부는 유튜브 정책 및 원작자의 가이드라인을 따르셔야 합니다."
  },
  {
    question: "미디어파사드 배경은 어떻게 선택하나요?",
    answer: "총 20가지의 다양한 테마(몽환적, 화려함, 심플함 등)가 준비되어 있습니다. 곡의 분위기와 의상에 어울리는 배경을 현장에서 직접 프리뷰를 보고 선택하실 수 있습니다."
  },
  {
    question: "개인 로고나 사진을 배경으로 띄울 수 있나요?",
    answer: "네, 가능합니다. '커스텀 배경(Type B)'을 선택하시면 보내주신 로고, 사진, 영상을 미디어 월에 띄워 촬영해 드립니다. 나만의 브랜딩이 필요한 유튜버 분들이나 추억을 담고 싶은 커플 분들께 추천합니다."
  },
  {
    question: "촬영 소요 시간은 얼마나 걸리나요?",
    answer: "녹음과 촬영을 합쳐 약 2시간 ~ 2시간 30분 정도 소요됩니다. 충분한 녹음 시간을 드리므로 여유롭게 진행하실 수 있습니다."
  },
  {
    question: "결과물은 언제 받을 수 있나요?",
    answer: "촬영일로부터 약 1주일 정도 소요됩니다. 정밀한 사운드 보정과 시네마틱 영상 편집 과정을 거쳐 최상의 퀄리티로 제공해 드립니다. 급한 일정이신 경우 상담 시 미리 말씀해 주세요."
  },
  {
    question: "의상은 대여가 가능한가요?",
    answer: "의상은 대여해 드리지 않으며, 직접 준비해 오셔야 합니다. 커버 영상의 컨셉이나 축가 분위기에 맞는 복장을 자유롭게 준비해 주세요."
  },
  {
    question: "원본 파일도 제공해 주시나요?",
    answer: "기본적으로 보정과 편집이 완료된 최종 마스터 영상만 제공됩니다. 원본 소스가 필요하신 경우 별도 문의 부탁드립니다."
  },
  {
    question: "예약 변경이나 취소는 언제까지 가능한가요?",
    answer: "예약 변경 및 취소는 촬영일 기준 7일 전까지 가능합니다. 그 이후에는 스튜디오 스케줄 예약으로 인해 위약금이 발생할 수 있으니 신중한 예약을 부탁드립니다."
  },
  {
    question: "주차는 가능한가요?",
    answer: "스튜디오 내 주차는 불가합니다. 인근 유료 주차장을 이용해 주셔야 합니다. 예약 확정 시 가까운 주차장 위치를 안내해 드립니다."
  }
];

const FAQSection: React.FC = () => {
  const { openConsultation } = useConsultation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-purple-600 font-bold tracking-widest text-xs uppercase mb-3 block">Q&A</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">자주 묻는 질문</h2>
          <p className="text-gray-500">궁금하신 점을 미리 확인해보세요.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border border-gray-200 rounded-2xl transition-all duration-300 ${openIndex === index ? 'bg-purple-50 border-purple-200 shadow-md' : 'bg-white hover:border-purple-200'}`}
            >
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => toggleFAQ(index)}
              >
                <span className={`font-bold text-lg ${openIndex === index ? 'text-purple-800' : 'text-gray-800'}`}>
                  Q. {faq.question}
                </span>
                <span className={`transform transition-transform duration-300 text-purple-500 ${openIndex === index ? 'rotate-180' : ''}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 pb-6 pt-0 text-gray-600 leading-relaxed border-t border-purple-100/50 mt-2">
                  <div className="pt-4">
                    <span className="font-bold text-purple-600 mr-2">A.</span>
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
             <p className="text-gray-500 mb-6">더 궁금한 점이 있으신가요?</p>
             <button 
                onClick={openConsultation}
                className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 shadow-sm text-sm font-medium rounded-full text-gray-700 bg-white hover:bg-gray-50 hover:text-purple-600 hover:border-purple-300 transition-colors"
             >
                카카오톡 1:1 상담하기
             </button>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;