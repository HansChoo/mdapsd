import React from 'react';

export interface PricingTier {
  title: string;
  originalPrice: number;
  salePrice: number;
  features: string[];
  recommended?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Feature {
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
}