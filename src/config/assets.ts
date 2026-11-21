/**
 * Centralized Assets Configuration
 * 
 * Maps directly to original files located in `d:\Vansh Portfolio\asset\`
 * Zero duplicates, zero file renaming.
 * 
 * Identified Files and Formats:
 * 1. vansh.png          (.png, 784 KB)  -> Profile photograph of Vansh Chauhan
 * 2. College-Vidya.webp  (.webp, 7.1 KB) -> Official College Vidya logo
 * 3. uttranchal.jpg     (.jpg, 79.5 KB) -> Uttaranchal University logo
 * 4. lpu.jpg            (.jpg, 37.6 KB) -> Lovely Professional University (LPU) logo
 * 5. muj.jpg            (.jpg, 25.4 KB) -> Manipal University Jaipur (Online Manipal) logo
 * 6. amity.jpg          (.jpg, 98.0 KB) -> Amity University logo
 * 7. nmims.jpg          (.jpg, 21.9 KB) -> NMIMS logo
 * 8. dpu.jpg            (.jpg, 27.1 KB) -> Dr. D. Y. Patil Vidyapeeth (DPU Pune) logo
 * 9. uu campus.jpg      (.jpg, 65.7 KB) -> Uttaranchal University campus photograph
 * 10. university edu.jpg (.jpg, 19.5 KB) -> Higher education ecosystem photograph
 */

export const ASSETS = {
  // 1. Profile Photograph (Vansh Chauhan)
  profile: {
    hero: '/asset/vansh.png',
    filename: 'vansh.png',
    format: 'png',
    alt: 'Vansh Chauhan - Career Development Advisor at College Vidya',
  },

  // 2. Organization Logo (College Vidya)
  organization: {
    collegeVidya: '/asset/College-Vidya.webp',
    filename: 'College-Vidya.webp',
    format: 'webp',
    alt: 'College Vidya Logo',
  },

  // 3. The Six University Logos (For Floating 3D Background & Ecosystem Section)
  universities: {
    uttaranchal: {
      id: 'uttaranchal',
      name: 'Uttaranchal University',
      logo: '/asset/uttranchal.jpg',
      filename: 'uttranchal.jpg',
      format: 'jpg',
      brandColor: '#1E3A8A',
      glowColor: 'rgba(30, 58, 138, 0.4)',
    },
    lpu: {
      id: 'lpu',
      name: 'Lovely Professional University',
      logo: '/asset/lpu.jpg',
      filename: 'lpu.jpg',
      format: 'jpg',
      brandColor: '#E11D48',
      glowColor: 'rgba(225, 29, 72, 0.4)',
    },
    manipal: {
      id: 'manipal',
      name: 'Manipal University (Online Manipal)',
      logo: '/asset/muj.jpg',
      filename: 'muj.jpg',
      format: 'jpg',
      brandColor: '#EA580C',
      glowColor: 'rgba(234, 88, 12, 0.4)',
    },
    amity: {
      id: 'amity',
      name: 'Amity University Online',
      logo: '/asset/amity.jpg',
      filename: 'amity.jpg',
      format: 'jpg',
      brandColor: '#F59E0B',
      glowColor: 'rgba(245, 158, 11, 0.4)',
    },
    nmims: {
      id: 'nmims',
      name: 'NMIMS CDOE',
      logo: '/asset/nmims.jpg',
      filename: 'nmims.jpg',
      format: 'jpg',
      brandColor: '#DC2626',
      glowColor: 'rgba(220, 38, 38, 0.4)',
    },
    dpu: {
      id: 'dpu',
      name: 'DPU Pune (Dr. D. Y. Patil Vidyapeeth)',
      logo: '/asset/dpu.jpg',
      filename: 'dpu.jpg',
      format: 'jpg',
      brandColor: '#4338CA',
      glowColor: 'rgba(67, 56, 202, 0.4)',
    },
  },

  // 4. Institutional & Campus Photographs
  campus: {
    uttaranchalCampus: '/asset/uu%20campus.jpg',
    filename: 'uu campus.jpg',
    format: 'jpg',
    alt: 'Uttaranchal University Campus',
  },

  education: {
    universityEdu: '/asset/university%20edu.jpg',
    filename: 'university edu.jpg',
    format: 'jpg',
    alt: 'University Education Ecosystem',
  },
} as const;

export default ASSETS;
