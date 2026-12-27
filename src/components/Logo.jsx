/**
 * العلامة: عمودين + مايل تيل. مرسومة كـ SVG عشان تفضل حادة، والمايل بقى أزرق البراند.
 * الألوان بتتوارث من currentColor عشان تشتغل على الكريمي والنيفي.
 */
export function Mark({ size = 26, className = '', title = 'Novera' }) {
  return (
    <svg
      className={className}
      width={(size * 430) / 498}
      height={size}
      viewBox="0 0 430 498"
      role="img"
      aria-label={title}
      focusable="false"
    >
      <rect x="0" y="0" width="96" height="498" fill="currentColor" />
      <rect x="334" y="0" width="96" height="498" fill="currentColor" />
      <polygon points="280,0 376,0 149,498 53,498" fill="#1D4ED8" />
    </svg>
  )
}

/**
 * اللوجو الأفقي الرسمي (PNG من أصول البراند).
 * variant: 'dark' على خلفية فاتحة، 'light' على خلفية غامقة.
 */
export function Logo({ variant = 'dark', height = 30, className = '' }) {
  // BASE_URL keeps the paths right when the site is served from a sub-path
  // (GitHub Pages project sites live under /<repo>/).
  const base = import.meta.env.BASE_URL
  const src =
    variant === 'light'
      ? `${base}brand/novera-logo-white.png`
      : `${base}brand/novera-logo-dark.png`
  return (
    <img
      className={className}
      src={src}
      alt="Novera"
      height={height}
      style={{ height, width: 'auto' }}
      decoding="async"
    />
  )
}
