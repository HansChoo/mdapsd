import React, { createContext, useContext, useState, ReactNode } from 'react';

interface ConsultationContextType {
  openConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

export const useConsultation = () => {
  const context = useContext(ConsultationContext);
  if (!context) {
    throw new Error('useConsultation must be used within a ConsultationProvider');
  }
  return context;
};

export const ConsultationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const openConsultation = () => {
    setIsOpen(true);
    setCountdown(5);

    // 1. Copy tracking text to clipboard
    const trackingText = "[미디어파사드 상품 문의] 상담 요청드립니다.";
    if (navigator.clipboard) {
      navigator.clipboard.writeText(trackingText).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    }

    // 2. Countdown and Redirect
    let count = 5;
    const timer = setInterval(() => {
      count -= 1;
      setCountdown(count);
      if (count === 0) {
        clearInterval(timer);
        window.open("http://pf.kakao.com/_PKavxd/chat", "_blank");
        // Close modal shortly after redirect
        setTimeout(() => setIsOpen(false), 500);
      }
    }, 1000);
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      {children}
      
      {/* Global Consultation Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />
          
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center animate-float">
            
            {/* Kakao Icon */}
            <div className="w-16 h-16 bg-[#FEE500] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
                <svg viewBox="0 0 24 24" className="w-10 h-10 fill-gray-900" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 3c-4.97 0-9 3.185-9 7.115 0 2.557 1.707 4.8 4.27 6.054-.188.702-.682 2.545-.78 2.94-.122.49.178.483.376.351.155-.103 2.466-1.675 3.464-2.353.541.08 1.1.123 1.67.123 4.97 0 9-3.186 9-7.115C21 6.185 16.97 3 12 3z"/>
                </svg>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              헤마스튜디오 상담톡으로 이동합니다
            </h3>
            
            <p className="text-gray-500 mb-6 text-sm leading-relaxed">
              고객님의 상담 편의를 위해<br/>
              <span className="text-purple-600 font-bold bg-purple-50 px-1 rounded">'문의 내용'이 클립보드에 복사되었습니다.</span><br/>
              채팅창에 <strong className="text-gray-900 border-b border-gray-400">붙여넣기(Ctrl+V)</strong> 해주시면<br/>담당자가 더 빠르게 상품을 확인해드립니다.
            </p>

            <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2 overflow-hidden">
                <div 
                    className="h-full bg-[#FEE500] transition-all duration-1000 ease-linear"
                    style={{ width: `${((5 - countdown) / 5) * 100}%` }}
                ></div>
            </div>
            
            <p className="text-xs text-gray-400 font-medium">
              잠시 후 상담창이 열립니다... ({countdown}초)
            </p>
          </div>
        </div>
      )}
    </ConsultationContext.Provider>
  );
};