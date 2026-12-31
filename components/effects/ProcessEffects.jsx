'use client';
import molecules from '@/effects/molecules';
import designProcess from '@/effects/process';
import site from '@/effects/site';
import useEffects from './useEffects';

export default function ProcessEffects() { useEffects(molecules, designProcess, site); return null; }
