'use client';
import molecules from '@/effects/molecules';
import site from '@/effects/site';
import useEffects from './useEffects';

export default function SiteEffects() { useEffects(molecules, site); return null; }
