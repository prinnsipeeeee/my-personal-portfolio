/**
 * Certifications Showcase Data
 *
 * Paano magdagdag ng certifications & images:
 * 1. Ilagay ang mga picture ng certificates mo sa `public/certifications/`
 *    (hal. `public/certifications/cert-1.jpg`, `public/certifications/cert-2.png`).
 * 2. Mag-copy-paste lang ng bagong object sa `items` array sa ibaba:
 *    {
 *      id: 'cert-3',
 *      title: 'Pangalan ng Certificate',
 *      description: 'Maikling description tungkol sa certificate o training na ito.',
 *      image: '/certifications/cert-3.jpg',
 *    }
 * 3. Kapag blank ang `image: ''`, awtomatikong magpapakita ng malinis na image placeholder.
 */

export const certificationsData = {
  intro:
    'A visual showcase of my certifications and completed trainings. Click any card to zoom in and read the details.',

  items: [
    {
      id: 'java-nc3-sil',
      title: 'Supervised Industry Learning (SIL) — Programming (Java) NC III',
      description:
        'Completed 120 hours of Supervised Industry Learning at SpringValleyTech Corp. (May 2026), applying Java programming, object-oriented design, testing, and collaborative development workflows.',
      image: '/certs/SIL.jpg',
    },
    {
      id: 'java-nc3-training',
      title: 'Programming (Java) NC III — Competency Training',
      description:
        'Completed 241 hours of TESDA-aligned national competency training at the Center for International Industries Competence Corp. (CIICC, Mar – May 2026) covering core Java, data structures, and clean application logic.',
      image: '/certs/TESDA.jpg',
    },
    {
      id: 'computer-hardware-troubleshooting',
      title: 'Certificate of Appreciation — Computer Hardware Troubleshooting Seminar',
      description:
        'Recognized for actively participating in the seminar titled "Crash Course to Computer Hardware Troubleshooting" organized by the Association of Concerned Computer Engineering Students (ACCSS) at the University of Rizal System – Antipolo Campus on November 17, 2023.',
      image: '/certs/CRASH.png',
    }
  ],
}
