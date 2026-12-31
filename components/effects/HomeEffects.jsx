'use client';
import journey from '@/effects/journey';
import lift from '@/effects/lift';
import molecules from '@/effects/molecules';
import play from '@/effects/play';
import designProcess from '@/effects/process';
import site from '@/effects/site';
import useEffects from './useEffects';

export default function HomeEffects() { useEffects(molecules, play, designProcess, journey, lift, site); return null; }
