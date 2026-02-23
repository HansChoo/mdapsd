import React from 'react';
import { PricingTier, ProcessStep, Feature } from './types';

// Icons using simple SVG strings for zero-dependency
export const Icons = {
  Mic: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
  ),
  Camera: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Edit: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  Music: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
    </svg>
  ),
  Upload: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
};

export const PRICING_TIERS: PricingTier[] = [
  {
    title: "1인 (SOLO)",
    originalPrice: 590000,
    salePrice: 490000,
    features: [
      "녹음 (1시간)",
      "음정 보정",
      "미디어파사드 영상 제작"
    ]
  },
  {
    title: "2인 (DUET)",
    originalPrice: 790000,
    salePrice: 620000,
    recommended: false, 
    features: [
      "녹음 (1시간 30분)",
      "음정 보정 (2인)",
      "미디어파사드 영상 제작"
    ]
  }
];

export const MEDIA_FACADE_TYPES: Feature[] = [
  {
    title: "Type A. 미디어아트 배경",
    description: "곡의 분위기와 가사에 완벽하게 어울리는 20가지의 프리셋 미디어 아트 배경을 선택하세요. 몽환적인 숲속부터 화려한 샹들리에 홀까지, 아티스트가 돋보이는 무대를 연출합니다.",
    imageUrl: "https://picsum.photos/id/119/800/600", // Dark moody atmosphere
    tags: [
        "20가지 다양한 테마",
        "영화같은 셀프축가영상",
        "독보적인 커버영상"
    ]
  },
  {
    title: "Type B. 커스텀 배경",
    description: "전달해주신 사진과 영상을 대형 미디어월에 띄워 세상에 단 하나뿐인 배경을 만듭니다. 나만의 브랜드 로고나 추억이 담긴 영상으로 특별한 무대를 완성해보세요.",
    imageUrl: "https://picsum.photos/id/338/800/600", // Looks like visuals/gallery
    tags: ["나만의 배경", "커스텀 로고/영상", "세상에 단 하나"]
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "예약 및 컨셉 상담",
    description: "일정 예약 후 촬영 곡 및 원하는 배경 컨셉 미팅",
    icon: <Icons.Music />
  },
  {
    number: "02",
    title: "전문 녹음",
    description: "스튜디오에서 생생한 고음질 보컬 녹음 진행",
    icon: <Icons.Mic />
  },
  {
    number: "03",
    title: "미디어파사드 촬영",
    description: "대형 미디어 월 앞에서 뮤직비디오급 영상 촬영",
    icon: <Icons.Camera />
  },
  {
    number: "04",
    title: "음정 보정",
    description: "전문 엔지니어의 섬세한 음정/박자 믹싱 & 마스터링",
    icon: <Icons.Edit />
  },
  {
    number: "05",
    title: "편집 및 완성",
    description: "영상과 음원을 합친 고퀄리티 마스터 영상 제공",
    icon: <Icons.Upload />
  }
];

// 20 Preset Backgrounds with reliable Unsplash IDs
export const BACKGROUND_PRESETS = [
  { id: 1, title: "Theme 01", sub: "Dreamy Pink Sky", url: "https://images.unsplash.com/photo-1534234828569-1f942f15eb89?auto=format&fit=crop&q=80&w=600" },
  { id: 2, title: "Theme 02", sub: "Mystic Waterfall", url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&q=80&w=600" },
  { id: 3, title: "Theme 03", sub: "Heavenly Clouds", url: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?auto=format&fit=crop&q=80&w=600" },
  { id: 4, title: "Theme 04", sub: "Enchanted Forest", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=600" },
  { id: 5, title: "Theme 05", sub: "Moonlight Structure", url: "https://images.unsplash.com/photo-1548625361-e87dd47f4577?auto=format&fit=crop&q=80&w=600" },
  { id: 6, title: "Theme 06", sub: "Golden Interior", url: "https://images.unsplash.com/photo-1576511520692-7f97b5cb9b51?auto=format&fit=crop&q=80&w=600" },
  { id: 7, title: "Theme 07", sub: "Rainy Window", url: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=600" },
  { id: 8, title: "Theme 08", sub: "Stained Glass", url: "https://images.unsplash.com/photo-1490079027102-cd08f2308c73?auto=format&fit=crop&q=80&w=600" },
  { id: 9, title: "Theme 09", sub: "Full Moon", url: "https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&q=80&w=600" },
  { id: 10, title: "Theme 10", sub: "Cyberpunk Studio", url: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=600" },
  { id: 11, title: "Theme 11", sub: "Pink Nebula", url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=600" },
  { id: 12, title: "Theme 12", sub: "Starry Night", url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600" },
  { id: 13, title: "Theme 13", sub: "Galaxy", url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=600" },
  { id: 14, title: "Theme 14", sub: "Orange Sky", url: "https://images.unsplash.com/photo-1504386106331-1e41c434c660?auto=format&fit=crop&q=80&w=600" },
  { id: 15, title: "Theme 15", sub: "Dark Mood", url: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?auto=format&fit=crop&q=80&w=600" },
  { id: 16, title: "Theme 16", sub: "Blue Universe", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600" },
  { id: 17, title: "Theme 17", sub: "Neon Room", url: "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?auto=format&fit=crop&q=80&w=600" },
  { id: 18, title: "Theme 18", sub: "Neon Lights", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600" },
  { id: 19, title: "Theme 19", sub: "Abstract Blue", url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600" },
  { id: 20, title: "Theme 20", sub: "Sci-Fi Tunnel", url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600" }
];