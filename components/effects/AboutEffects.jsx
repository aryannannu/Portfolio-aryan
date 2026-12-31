'use client';
import molecules from '@/effects/molecules';
import play from '@/effects/play';
import site from '@/effects/site';
import useEffects from './useEffects';

export default function AboutEffects() { useEffects(molecules, play, site); return null; }
