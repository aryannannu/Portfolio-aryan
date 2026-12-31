'use client';
import journey from '@/effects/journey';
import lift from '@/effects/lift';
import molecules from '@/effects/molecules';
import designProcess from '@/effects/process';
import site from '@/effects/site';
import useEffects from './useEffects';

export default function HomeEffects() { useEffects(molecules, designProcess, journey, lift, site); return null; }
