import React from 'react';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import SolutionSection from './components/SolutionSection';
// IntroSection removed
import ProductOptions from './components/ProductOptions';
import ProcessTimeline from './components/ProcessTimeline';
import FAQSection from './components/FAQSection';
// PricingSection removed (integrated into ProductOptions)
import { ConsultationProvider, useConsultation } from './contexts/ConsultationContext';

// Create a separate component for the content to use the hook
const AppContent = () => {
  const { openConsultation } = useConsultation();

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-purple-200 selection:text-purple-900">
      <Hero />
      <div className="relative z-10 bg-white">
        <PainPoints />
        <SolutionSection />
        {/* ProductOptions now includes Pricing */}
        <ProductOptions />
        <ProcessTimeline />
        <FAQSection />
        
        {/* Sticky Call to Action Button (Mobile/Desktop) */}
        <div className="fixed bottom-6 right-6 z-50">
             <button 
                onClick={openConsultation}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-purple-200 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
             >
                <span>문의하기</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
             </button>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <ConsultationProvider>
      <AppContent />
    </ConsultationProvider>
  );
}

export default App;