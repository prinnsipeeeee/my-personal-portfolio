/**
 * Certifications & Accredited Training Data
 *
 * Paano i-edit o magdagdag ng bagong certificate:
 * 1. Kung may scan/screenshot ka ng certificate, ilagay ang image sa `public/certifications/`
 *    (hal. `public/certifications/java-nc3-sil.jpg`) at ilagay ang path sa `image: '/certifications/java-nc3-sil.jpg'`.
 * 2. Kung blank ang `image: ''`, awtomatikong magpapakita ng malinis na monochrome credential plaque.
 * 3. Kung may online verification link, ilagay sa `credentialUrl: 'https://...'` (auto-hide kapag blank).
 */

export const certificationsData = {
  intro:
    'Formal competency training, industry immersion, and accredited technical credentials supporting my software and front-end development foundation.',

  stats: [
    { label: 'Verified Programs', value: '02', detail: 'Accredited training & immersion' },
    { label: 'Training Hours', value: '361 hrs', detail: 'Combined lab & industry hours' },
    { label: 'Core Track', value: 'Java NC III', detail: 'TESDA competency & OOP' },
  ],

  items: [
    {
      id: 'java-nc3-sil',
      num: '01',
      title: 'Supervised Industry Learning (SIL) — Programming (Java) NC III',
      issuer: 'SpringValleyTech Corp.',
      category: 'Industry Immersion',
      year: '2026',
      period: 'May 2026',
      hours: '120 Training Hours',
      status: 'Completed',
      summary:
        'Completed 120 hours of supervised industry immersion applying Java programming, object-oriented architecture, structured debugging, and real-world team development workflows.',
      competencies: ['Java Programming', 'Object-Oriented Design', 'Industry Immersion', 'Testing & Debugging'],
      image: '',
      imageAlt: 'Supervised Industry Learning Programming Java NC III certificate',
      credentialId: 'SIL-JAVA-NCIII-2026',
      credentialUrl: '',
    },
    {
      id: 'java-nc3-training',
      num: '02',
      title: 'Programming (Java) NC III — Competency Training',
      issuer: 'Center for International Industries Competence Corp. (CIICC)',
      category: 'TESDA NC III',
      year: '2026',
      period: 'Mar – May 2026',
      hours: '241 Training Hours',
      status: 'Completed',
      summary:
        'Completed 241 hours of accredited national competency training covering core Java development, data structures, control logic, software problem-solving, and clean application builds.',
      competencies: ['Java NC III', 'Data Structures', 'Algorithms', 'Clean Code', 'Software Logic'],
      image: '',
      imageAlt: 'Programming Java NC III Competency Training certificate from CIICC',
      credentialId: 'CIICC-JAVA-NCIII-2026',
      credentialUrl: '',
    },
  ],
}

export function getCertificationCategories(items = []) {
  const seen = new Set()
  const categories = []
  for (const item of items) {
    const cat = typeof item?.category === 'string' ? item.category.trim() : ''
    if (cat && !seen.has(cat)) {
      seen.add(cat)
      categories.push(cat)
    }
  }
  return categories
}
