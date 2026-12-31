import sizesOf from '@/content/image-sizes.json';

export const isPhone = file => /^(mobile|client|technician)-/.test(file);
export const srcSet = key => sizesOf[key].map(w => `/assets/work/${key}-${w}.webp ${w}w`).join(', ');

/* one screen of a project. `sizes` tells the browser how wide it is drawn, so a phone does not download the desktop file */
export default function ProjectImage({ project, file, alt = '', sizes, className, eager }) {
  const key = `${project.dir}/${file}`, phone = isPhone(file);
  return <img src={`/assets/work/${key}-${sizesOf[key].at(-1)}.webp`} srcSet={srcSet(key)} sizes={sizes} alt={alt} className={className}
    width={phone ? 646 : 1568} height={phone ? 1400 : project.dir.includes('website') ? 784 : 980}
    loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" />;
}
