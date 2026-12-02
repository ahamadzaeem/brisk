'use client';

import React from 'react';
import { AboutSection } from './about/AboutSection';

interface AboutBriskProps {
  onOpenEnquiry: () => void;
}

export function AboutBrisk({ onOpenEnquiry }: AboutBriskProps) {
  return <AboutSection onOpenEnquiry={onOpenEnquiry} />;
}
