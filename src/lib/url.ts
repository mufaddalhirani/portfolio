/** Prefix an internal path with the site's base path ("/portfolio/" on GitHub Pages). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const clean = path.replace(/^\/+/, '')
  return `${base}/${clean}`
}

export const site = {
  name: 'Mufaddal Hirani',
  role: 'IT infrastructure & networking',
  email: 'mufaddalhirani7@gmail.com',
  github: 'https://github.com/mufaddalhirani',
  linkedin: 'https://www.linkedin.com/in/mufaddal-hirani/',
  location: 'Vasai (Mumbai area), India',
  availability: 'Open to a paid full-time six-month internship from December 2026',
  updated: 'November 2026',
}
