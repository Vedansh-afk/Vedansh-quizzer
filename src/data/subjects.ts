import type { SubjectId, SubjectInfo } from '../types';

export const HERO_IMAGE = '/src/assets/images/hero_vedansh_studio_1797923420333.jpg';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'maths',
    name: 'Maths',
    textbook: 'Ganita Prakash',
    subtitle: 'Numbers, algebra, lines, triangles & fractions',
    accentHex: '#0284C7',
    softBg: '#EFF6FF',
    image: '/src/assets/images/subject_maths_1797923419477.jpg',
    ncertUrl: 'https://ncert.nic.in/textbook.php?gegp1=0-8',
    badgeText: 'Part 1 & 2',
  },
  {
    id: 'science',
    name: 'Science',
    textbook: 'Curiosity',
    subtitle: 'Electricity, heat, life processes, light & space',
    accentHex: '#059669',
    softBg: '#ECFDF5',
    image: '/src/assets/images/subject_science_1797923418449.jpg',
    ncertUrl: 'https://ncert.nic.in/textbook.php?gecu1=0-12',
    badgeText: '12 Chapters',
  },
  {
    id: 'sst',
    name: 'SST',
    textbook: 'Exploring Society',
    subtitle: 'Geography, Indian empires, civics & economy',
    accentHex: '#B45309',
    softBg: '#FFFBEB',
    image: '/src/assets/images/subject_sst_1797923418826.jpg',
    ncertUrl: 'https://ncert.nic.in/textbook.php?gees1=0-12',
    badgeText: 'Part 1 & 2',
  },
  {
    id: 'sanskrit',
    name: 'Sanskrit',
    textbook: 'Deepakam',
    subtitle: 'Shlokas, stories, conversation & grammar',
    accentHex: '#C2410C',
    softBg: '#FFF7ED',
    ncertUrl: 'https://ncert.nic.in/textbook.php?gsde1=0-12',
    badgeText: 'दीपकम्',
  },
  {
    id: 'english',
    name: 'English',
    textbook: 'Poorvi',
    subtitle: 'Stories, poetry, humour, travel & bravehearts',
    accentHex: '#0F766E',
    softBg: '#F0FDFA',
    image: '/src/assets/images/subject_english_1797923419840.jpg',
    ncertUrl: 'https://ncert.nic.in/textbook.php?gepr1=0-5',
    badgeText: '5 Units',
  },
  {
    id: 'hindi',
    name: 'Hindi',
    textbook: 'Malhar',
    subtitle: 'कविता, लोककथा, निबंध एवं साहित्य',
    accentHex: '#BE185D',
    softBg: '#FDF2F8',
    image: '/src/assets/images/subject_hindi_malhar_1797923420186.jpg',
    ncertUrl: 'https://ncert.nic.in/textbook.php?ghmh1=0-10',
    badgeText: 'मल्हार',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectInfo> = SUBJECTS.reduce(
  (acc, s) => {
    acc[s.id] = s;
    return acc;
  },
  {} as Record<SubjectId, SubjectInfo>
);
