import { useEffect } from 'react';

let started = false;
/* The canvas, scroll and pointer effects work on the finished page, so they start once React has taken it over.
   Pages change with a full load behind the iris, so they run once and need no clean-up. */
export default function useEffects(...effects) {
  useEffect(() => { if (started) return; started = true; effects.forEach(run => run()); }, []);
}
