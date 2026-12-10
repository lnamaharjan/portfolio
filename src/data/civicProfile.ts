export interface LegacyEra {
  id: string;
  period: string;
  title: string;
  role: string;
  summary: string;
  milestones: {
    year: string;
    heading: string;
    detail: string;
  }[];
}

export interface CareerMilestone {
  id: string;
  year: string;
  eraId: string;
  eraLabel: string;
  role: string;
  focusArea: string;
  title: string;
  narrative: string;
  outcome: string;
  institutionScope: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface AcademicQualification {
  sn: number;
  degree: string;
  institution: string;
  year: string;
  major: string;
}

export interface TrainingItem {
  sn: number;
  title: string;
  duration: string;
  organizer: string;
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  conferredBy: string;
  occasion: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
}

export interface AchievementHighlight {
  id: string;
  figure: string;
  label: string;
  detail: string;
}

export interface AchievementRecord {
  id: string;
  domain: string;
  initiative: string;
  measurableResult: string;
  verificationSource: string;
}

export type InitiativeCategory = 'all' | 'schools' | 'philanthropy' | 'research';

export interface WelfareInitiative {
  id: string;
  index: string;
  category: Exclude<InitiativeCategory, 'all'>;
  categoryLabel: string;
  timeframe: string;
  scope: string;
  title: string;
  summary: string;
  methodology: string;
  communityImpact: string;
  wardsCovered: string;
  imageSrc: string;
  imageAlt: string;
}

export interface PolicyPriority {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  tagline: string;
  objective: string;
  researchBasis: string;
  wardActions: string[];
  accountabilityTargets: {
    metric: string;
    target: string;
    horizon: string;
  }[];
}

export type GalleryCategory = 'all' | 'history' | 'welfare' | 'campus' | 'recognition';

export interface GalleryPhoto {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  src: string;
  alt: string;
  figureNumber: string;
  title: string;
  eventContext: string;
  caption: string;
}

export interface CommunityPerspective {
  id: string;
  quote: string;
  person: string;
  relation: 'Former Student' | 'Fellow Teacher' | 'Community Member';
  role: string;
  wardOrInstitution: string;
}

export interface ResidentSubmission {
  id: string;
  authorUid?: string;
  mode: 'Volunteer' | 'Feedback';
  residentName: string;
  ward: string;
  topic: string;
  message: string;
  submittedAt: string;
}

export const REAL_PHOTOS = {
  heroPortrait: '/assets/aistudio/8770e7dc-e88b-42dd-ad12-ca46817c8f62_a7957957.jpg',
  guestsGarland: '/assets/aistudio/651219206_1661751011936135_3349827449685236212_n_ba207794.jpg',
  historicalJourney: '/assets/aistudio/652255805_1661750811936155_7055599831302096730_n_96bea50f.jpg',
  earlyStudentsBrick: '/assets/aistudio/655023338_10215322953905213_9146395844429069901_n_4943dbda.jpg',
  ward13Seminar: '/assets/aistudio/686889191_4455577351389427_4022428986601103805_n_9a75b6cc.jpg',
  sammanPlaque: '/assets/aistudio/739024957_4524467637833731_1772810729781264544_n_73d65a0c.jpg',
  candidSeminar: '/assets/aistudio/778318705_4567828266831001_1995566830964959667_n_1eb7c7b8.jpg',
  rooftopConstruction: '/assets/aistudio/932170587_10216935198890330_7173526460472563557_n_e4ec687b.jpg',
  vintageStageSpeech: '/assets/aistudio/928949050_10216918195585258_716431522620109304_n_7eaf9881.jpg',
  kitHandover: '/assets/aistudio/736798595_122289548954214719_4212334528596814709_n_b3c685a8.jpg',
  nccPlantation: '/assets/aistudio/493075833_10213321572751935_2984806484499809691_n_c888dbfd.jpg',
  groundConstruction: '/assets/aistudio/476609793_10212929770437122_1514285386610005973_n_cd09f173.jpg',
  modernCourtyard: '/assets/aistudio/494121788_10213384045753721_2080525956571195827_n_51a216be.jpg',
  qualitySeminarGroup: '/assets/aistudio/652972996_10215293232322192_6441675290960510033_n_643350fb.jpg',
  schoolGateGarden: '/assets/aistudio/487969956_10213202611497978_5521583910550282447_n_7491fcc7.jpg',
  studentsKitsGroup: '/assets/aistudio/736248504_122289549080214719_7325332788707391810_n_322d05e0.jpg',
  saplingPlanting: '/assets/aistudio/748873699_10215962892383275_5449274308720570750_n_b184e322.jpg',
  communityElder: '/assets/aistudio/838804400_10216450021041187_6830387285653495291_n_fbaddbc8.jpg',
  marigoldHonor: '/assets/aistudio/776666101_1621332029609406_5987232743136992644_n_c71c5864.jpg',
  ceremonyAudience: '/assets/aistudio/775154300_1504508211436217_2032098453155897682_n_0e8d6d10.jpg',
  scienceExhibition: '/assets/aistudio/727773616_2032671960705698_219559319012550716_n_380f6723.jpg',
  panAwardStage: '/assets/aistudio/473648228_122195138804214719_9030917521563753160_n_bde39236.jpg',
  panLongTenureCert: '/assets/aistudio/896425835_1160318613317346_6958136074250024198_n_a296af4a.jpg',
  pragyaSabhaPlaque: '/assets/aistudio/932873418_4691020134511813_8374038181120837862_n_507e7375.jpg',
  schoolLibrary: '/assets/aistudio/474762337_122198230946214719_1878214048067307752_n_4f95429a.jpg',
  historicAssemblyPeepal: '/assets/aistudio/650999422_10215279035887290_8282578074804707446_n_22eafecf.jpg',
  historicKankaliSign: '/assets/aistudio/651725875_10215279034847264_3407072023059590766_n_6e2a6922.jpg',
  scoutsArmyPlantation: '/assets/aistudio/503382074_1134662832020647_4600383048360150570_n_b3371b46.jpg',
  scholarship2080Ceremony: '/assets/aistudio/481077355_1359570182154221_5491146624681173421_n_5de526cd.jpg',
  techBlockECourtyard: '/assets/aistudio/481078700_1359559745488598_5697242415470772400_n_dc29ee35.jpg',
  dentalHealthCamp: '/assets/aistudio/489920591_4056510181296148_5636283739866384419_n_1ee49b21.jpg',
  luxembourgBlocksCourtyard: '/assets/aistudio/480968596_1359559705488602_6971256490874442583_n_7017a73b.jpg',
  seePlusTwoHonor: '/assets/aistudio/838683001_10216451340554174_2518691702257275509_n_1123deb6.jpg',
  kssCampusAward: '/assets/aistudio/513686974_23878184818508803_1961527064408951748_n_1e0fcb75.jpg',
  festivalGreetingsCard: '/assets/aistudio/843521058_10216470324948772_3834758229843444266_n_f22995fa.jpg',
  staffBriefingBlue: '/assets/aistudio/511973947_1451098286334743_6757823237724874011_n_57d2f87d.jpg',
  staffGroupCake: '/assets/aistudio/534945149_4191618667785298_3651729281638360747_n_9480954c.jpg',
  smartboardMeeting: '/assets/aistudio/720751341_122286161300214719_68415544672576225_n_bc678fbb.jpg',
  studentCounseling: '/assets/aistudio/722604884_122286734384214719_4549261900343380475_n_cf7b92f3.jpg',
  chandragiriShaikshikSamman: '/assets/aistudio/739917698_122290020548214719_3807923142687805999_n_1a6547db.jpg',
  araucariaCourtyard: '/assets/aistudio/480873448_1359559722155267_3181166996540627054_n_603bf6ec.jpg',
  fourSchoolBuses: '/assets/aistudio/683652203_1695697875208115_234719612599696405_n_1c3c061d.jpg',
  girlsScholarship: '/assets/aistudio/516194476_1460935975350974_5350898327185581074_n_df2cac60.jpg',
  campaignMayoralBanner: '/assets/aistudio/853627700_1843423677102200_3877833515921039479_n_293273b2.jpg',
  padhdaiKamaudai2081: '/assets/aistudio/473335609_122195132402214719_3436606809402872061_n_f8320167.jpg',
  childhoodCancerAwareness: '/assets/aistudio/913198838_1874049154039652_2740030651548755529_n_822f1dc8.jpg',
  excursionTwoBuses: '/assets/aistudio/491983388_1399443701500202_6189457201316254929_n_b8e2ab48.jpg',
  bhairabnathAnnualDay: '/assets/aistudio/487685285_4044058502541316_2410775962364853507_n_3af5f30f.jpg',
  eveningCourtyardColleagues: '/assets/aistudio/494035533_10213383496259984_6655606031117927121_n_261df396.jpg',
  skillDevMemorialSeminar: '/assets/aistudio/472865368_122193263336214719_2119395729361905152_n_355946c1.jpg',
  educatorsTourGroup: '/assets/aistudio/508979277_3495712367232332_6960981195700605610_n_a7bbdeda.jpg',
};

export const HERO_ASSETS = {
  portrait: REAL_PHOTOS.heroPortrait,
  campus: REAL_PHOTOS.luxembourgBlocksCourtyard,
  dialogue: REAL_PHOTOS.qualitySeminarGroup,
  valley: '/src/assets/images/chandragiri_valley_vista_1795952819435.jpg',
  scholarshipEvent: REAL_PHOTOS.kitHandover,
  campaignBanner: REAL_PHOTOS.campaignMayoralBanner,
};

export const CV_PROFILE = {
  fullName: 'Mr. Bishnu Prasad Paneru',
  parents: 'Late Rudra Prasad Paneru & Late Thala Kumari Paneru',
  dob: '17/08/1966 A.D. (2023/05/01 B.S.)',
  nationality: 'Nepali',
  permanentAddress: 'Chandragiri–13, Purano Naikap, Kathmandu, Nepal',
  careerObjective:
    'A dedicated education leader, school administrator, and academic consultant with 43 years of experience in school management, educational leadership, policy implementation, and institutional development—committed to strengthening quality education and mentoring schools across Nepal.',
  languages: ['Nepali', 'English', 'French (Intermediate)', 'Hindi', 'Newari'],
  countriesVisited: [
    'France',
    'Belgium',
    'Spain',
    'Switzerland',
    'Netherlands',
    'Luxembourg',
    'Scotland',
    'United Kingdom',
    'Germany',
    'China',
    'India',
    'Thailand',
    'South Korea',
  ],
};

export const ACADEMIC_QUALIFICATIONS: AcademicQualification[] = [
  {
    sn: 1,
    degree: 'S.L.C.',
    institution: 'Gyanodaya Ma. Vi., Kalimati, Kathmandu',
    year: '1984',
    major: 'English, Science, Mathematics',
  },
  {
    sn: 2,
    degree: 'Intermediate in Law (I.L.)',
    institution: 'Nepal Law Campus, Kathmandu (TU)',
    year: '1990',
    major: 'Law',
  },
  {
    sn: 3,
    degree: 'Bachelor in Humanities (B.A.)',
    institution: 'Tribhuvan University (Private)',
    year: '1995',
    major: 'History, Political Science',
  },
  {
    sn: 4,
    degree: 'Bachelor in Law (B.L.)',
    institution: 'Nepal Law Campus, Kathmandu (TU)',
    year: '1996',
    major: 'Law',
  },
  {
    sn: 5,
    degree: 'Bachelor’s in Education (B.Ed.)',
    institution: 'Mahendra Ratna Campus, Kathmandu',
    year: '1998',
    major: 'Educational Management & Planning (EMP)',
  },
  {
    sn: 6,
    degree: 'Master’s in Education (M.Ed.)',
    institution: 'Mahendra Ratna Campus, Kathmandu',
    year: '2013',
    major: 'Educational Planning & Management (EPM)',
  },
];

export const TRAININGS_ATTENDED: TrainingItem[] = [
  {
    sn: 1,
    title: 'Computer Basic Course',
    duration: '6 Months (1999 A.D.)',
    organizer: 'Kankali Secondary School, Naikap',
  },
  {
    sn: 2,
    title: 'Leadership Capacity Building',
    duration: '1 Month',
    organizer: 'Government of Nepal (NCT)',
  },
  {
    sn: 3,
    title: 'TDP / TIP / SIP Training',
    duration: '1 Month',
    organizer: 'Ministry of Education, Government of Nepal',
  },
  {
    sn: 4,
    title: 'French Language (Intermediate)',
    duration: 'Certificate Course',
    organizer: 'World Language Campus & Alliance Language Center',
  },
];

export const EXPERIENCE_ROLES = {
  educationLeadership: [
    'Head Teacher / Principal of Kankali Secondary School (1984 A.D. – 2026 A.D., starting 2040/07/07 B.S.)',
    'Member Secretary, Kankali Secondary School Management Committee',
    'Superintendent for multiple Government S.L.C. Board Examinations',
    'Chairman, West Regional Schools Committee, Kathmandu',
    'Chairman, Committee Managed Public Schools Committee of Kathmandu Valley',
    'Secretary, Kathmandu–Makawanpur Schools Management Committee',
    'School Consultant & Adviser — L.R.I. School, Kalanki & Basic Learning School, Satungal',
    'Management Committee Member — Ganeshman Singh Multi Technical College, Chandragiri',
  ],
  civicAndHumanitarian: [
    'Member, Health Centre of Chandragiri Municipality Ward No. 13',
    'Chairman — NNTA, Kathmandu & Chairman — CNT, Kathmandu',
    'Secretary — Chandra Surya Youth Club, Purano Naikap, Kathmandu',
    'Member — Amnesty International Nepal & UNESCO, Kathmandu',
    'Member — Lions Club of Eureka, Kathmandu & Rotary Club Humanitarian Involvement',
    'Active Engagement — Nepal Scouts & Nepal Red Cross Society',
    'Associate — Nepal–Luxembourg Association',
  ],
};

export const MEDALS_AND_AWARDS: AwardItem[] = [
  {
    id: 'awd-2008',
    year: '2008 A.D.',
    title: 'National Education Prize',
    conferredBy: 'Ministry of Education, Government of Nepal',
    occasion: 'Awarded for precious contributions to public education leadership.',
  },
  {
    id: 'awd-2009',
    year: '2009 A.D.',
    title: 'Presidential Felicitation for Model Public School Development',
    conferredBy: 'Rt. Hon. President of Nepal Dr. Ram Baran Yadav',
    occasion:
      'Felicitated for remarkable contribution in developing infrastructure and quality education at Kankali Secondary Community School.',
  },
  {
    id: 'awd-2013',
    year: 'Dec. 25, 2013',
    title: 'Silver Jubilee Education Contribution Felicitation',
    conferredBy: 'In presence of Chief Guest Rt. Hon. Khil Raj Regmi, Chairman of Council of Ministers',
    occasion: 'Recognized during the Silver Jubilee of L.R.I. School for distinguished service in education.',
  },
  {
    id: 'awd-jbs',
    year: 'Morang Honor',
    title: 'Jeevan Bikash Samaj Award',
    conferredBy: 'Hon. Former President of Nepal Mrs. Bidhya Devi Bhandari',
    occasion: 'Conferred in Morang in recognition of dedicated social and educational service.',
  },
  {
    id: 'awd-pan-2024',
    year: 'June 8, 2024',
    title: 'PAN Best Education Award 2024 — Recognition of Long Tenure Service',
    conferredBy: 'Principals Association of Nepal (PAN), Kathmandu',
    occasion:
      'Honored for remarkable long-tenure service as Principal, transforming student outcomes and community school standards.',
  },
];

export const CV_REFERENCES: ReferenceItem[] = [
  { name: 'Mr. Shiv Raj Pant', role: 'Founder Trustee, L.R.I. School, Kalanki-14, Kathmandu' },
  { name: 'Mr. Shree Ram Lamichhane', role: 'Hon. Consulate of Luxembourg & Chief Commissioner of Nepal Scouts' },
  { name: 'Mr. Tapraj Pant', role: 'Education Director of Suden' },
  { name: 'Madam Claudine Hengesh', role: 'Educational Partner, Luxembourg' },
  { name: 'Mr. Andre Linden', role: 'Educational Partner, Luxembourg' },
  { name: 'Mr. Janak Raj Gautam', role: 'Secretary of Government of Nepal' },
];

export const KEY_METRICS = [
  {
    figure: '1984–2026',
    label: 'Head Teacher, Kankali Secondary School',
    context: '43 years of service starting 2040/07/07 B.S. in Purano Naikap',
  },
  {
    figure: '4 → 1,000',
    label: 'Student Enrollment Growth',
    context: 'From 1 teacher and 4 students to a 1,000-student model school',
  },
  {
    figure: '84 Rooms',
    label: '9 Ropani Campus & 4 School Buses',
    context: 'Expanded with Grade 9–12 Technical & Vocational streams',
  },
  {
    figure: '5 Honors',
    label: 'National & Presidential Recognition',
    context: 'National Education Prize (2008), Presidential Honor (2009) & PAN 2024',
  },
];

export const BIOGRAPHY_CHAPTERS = [
  {
    step: '01. Academic & Legal Foundation',
    heading: 'Law, Humanities & Master’s in Education',
    body: 'Born on 17 August 1966 A.D. (2023/05/01 B.S.) to Late Rudra Prasad Paneru and Late Thala Kumari Paneru, he paired S.L.C. from Gyanodaya Ma. Vi. (1984) with degrees in Law (I.L., B.L.), Humanities (History & Political Science), and Education (B.Ed. & M.Ed. in Educational Planning & Management from Mahendra Ratna Campus, TU).',
  },
  {
    step: '02. Building Kankali From 4 Students to 1,000',
    heading: 'Forty-Three Years at Purano Naikap (1984–2026)',
    body: 'Beginning on 2040/07/07 B.S. with just one teacher and four students in modest rooms, Bishnu Prasad Paneru led Kankali Secondary School (Chandragiri–13) through four decades of steady expansion—growing it to 1,000 students, 84 rooms, 9 ropani of school land, 4 school buses, and Grade 9–12 technical and vocational classes.',
  },
  {
    step: '03. Public Educator, Activist & Mayoral Candidate',
    heading: 'Regional, Civic & International Engagement',
    body: 'Alongside leading valley-wide school committees, serving on the Chandragiri Ward-13 Health Centre, and advising Ganeshman Singh Multi Technical College, he has collaborated through Nepal Scouts, Red Cross, Lions, Rotary, UNESCO, and the Nepal–Luxembourg Association—now stepping forward to serve as Mayor of Chandragiri Municipality.',
  },
];

export const ACHIEVEMENT_HIGHLIGHTS: AchievementHighlight[] = [
  {
    id: 'ach-students',
    figure: '1,000 Students',
    label: 'Grown From 4 Students (1984)',
    detail: 'Transformed Kankali Secondary School from 1 teacher & 4 pupils into a 1,000-student model public school.',
  },
  {
    id: 'ach-rooms',
    figure: '84 Rooms',
    label: 'Expanded Campus Infrastructure',
    detail: 'Multi-wing concrete classrooms, science labs, and halls built across 9 ropani of purchased school land.',
  },
  {
    id: 'ach-buses',
    figure: '4 Buses & 9–12 Tech',
    label: 'Transport & Vocational Streams',
    detail: 'Operates 4 school buses and technical & vocational classes from Grade 9 to 12.',
  },
  {
    id: 'ach-awards',
    figure: '2008 & 2009 Honors',
    label: 'National & Presidential Recognition',
    detail: 'Ministry National Education Prize (2008) & Presidential Felicitation by Dr. Ram Baran Yadav (2009).',
  },
];

export const ACHIEVEMENT_RECORDS: AchievementRecord[] = [
  {
    id: 'rec-kankali-growth',
    domain: 'Institutional Growth',
    initiative: 'Kankali Secondary Community School Transformation (2040/07/07 B.S. – 2026)',
    measurableResult: 'Expanded from 1 teacher & 4 students to 1,000 students with Grade 9–12 technical & vocational streams',
    verificationSource: 'Kankali School Archives (kankalischool.edu.np)',
  },
  {
    id: 'rec-infrastructure',
    domain: 'Land, Rooms & Transport',
    initiative: 'Land Acquisition, Multi-Wing Construction & Student Mobility',
    measurableResult: '9 ropani of land purchased, 84 academic & support rooms constructed, 4 school buses operated',
    verificationSource: 'School Management Committee Property Records',
  },
  {
    id: 'rec-exams',
    domain: 'Board & Academic Leadership',
    initiative: 'S.L.C. Board Examination Supervision & Valley-Wide School Committees',
    measurableResult: 'Superintendent for government S.L.C. examinations; chaired Kathmandu Valley public school committees',
    verificationSource: 'Kathmandu District Education & Committee Records',
  },
  {
    id: 'rec-national-awards',
    domain: 'National Recognition',
    initiative: 'Ministry of Education Prize & Presidential Felicitations',
    measurableResult: '2008 National Education Prize, 2009 President Dr. Ram Baran Yadav honor, 2013 & Jeevan Bikash Samaj awards',
    verificationSource: 'Government of Nepal & Institutional Citations',
  },
  {
    id: 'rec-community',
    domain: 'Civic & Humanitarian Work',
    initiative: 'Chandragiri-13 Health Centre, Technical College & Global Partnerships',
    measurableResult: 'Member of Ward-13 Health Centre, Ganeshman Singh Multi Technical College & Nepal–Luxembourg Association',
    verificationSource: 'Chandragiri-13 & Partner Organization Records',
  },
];

export const LEGACY_ERAS: LegacyEra[] = [
  {
    id: 'foundation',
    period: '1984 – 1995',
    title: 'Founding Years: 1 Teacher, 4 Students & Law Studies',
    role: 'Head Teacher & Educator',
    summary:
      'Starting on 2040/07/07 B.S. (1984 A.D.) when Kankali had one teacher and four students in modest Purano Naikap rooms, Bishnu Prasad Paneru built parent confidence while completing Intermediate in Law (1990) and Humanities (1995) at Tribhuvan University.',
    milestones: [
      {
        year: '1984',
        heading: 'Educational Journey Begins (2040/07/07 B.S.)',
        detail:
          'Assumed stewardship of Kankali School with 1 teacher and 4 students after completing S.L.C. at Gyanodaya Ma. Vi., Kalimati.',
      },
      {
        year: '1990',
        heading: 'Intermediate in Law (Nepal Law Campus, TU)',
        detail:
          'Completed I.L. while strengthening school attendance and Children’s Day prize assemblies.',
      },
      {
        year: '1995',
        heading: 'Bachelor in Humanities (History & Political Science)',
        detail:
          'Deepened civic and historical grounding alongside expanding Kankali’s classrooms and scholarship funds.',
      },
    ],
  },
  {
    id: 'consolidation',
    period: '1996 – 2009',
    title: 'Academic Degrees, Valley Leadership & National Awards',
    role: 'Head Teacher & Regional Committee Chair',
    summary:
      'Earning his B.L. (1996) and B.Ed. (1998), he chaired Kathmandu Valley public school committees, fostered Nepal–Luxembourg educational partnerships, and earned the 2008 National Education Prize and 2009 Presidential Felicitation.',
    milestones: [
      {
        year: '1998',
        heading: 'B.Ed. (Mahendra Ratna Campus) & Valley School Leadership',
        detail:
          'Completed Bachelor’s in Education and led inter-school collaboration across West Kathmandu and Makawanpur.',
      },
      {
        year: '2008',
        heading: 'National Education Prize (Ministry of Education)',
        detail:
          'Conferred the National Education Prize by the Government of Nepal for precious contributions to education.',
      },
      {
        year: '2009',
        heading: 'Felicitated by President Dr. Ram Baran Yadav',
        detail:
          'Honored by the President of Nepal for remarkable contributions to infrastructure and quality education at Kankali.',
      },
    ],
  },
  {
    id: 'resilience',
    period: '2010 – 2019',
    title: 'M.Ed., Model Campus Construction & Ward-13 Civic Work',
    role: 'Principal, M.Ed. Researcher & Social Activist',
    summary:
      'Completing his Master’s in Education (M.Ed. in EPM, 2013), he oversaw the acquisition of 9 ropani of land, 84-room multi-wing construction, L.R.I. Silver Jubilee honor, and Chandragiri Ward-13 health & social seminars.',
    milestones: [
      {
        year: '2013',
        heading: 'M.Ed. (Mahendra Ratna Campus) & Dec. 25 Felicitation',
        detail:
          'Earned Master’s in Educational Planning & Management and received Silver Jubilee honors in presence of Rt. Hon. Khil Raj Regmi.',
      },
      {
        year: '2015',
        heading: 'Multi-Wing Concrete Construction & Land Expansion',
        detail:
          'Supervised reinforced concrete construction across 9 ropani of campus land to establish an 84-room model facility.',
      },
      {
        year: '2017',
        heading: 'Chandragiri Ward-13 Health & Social Activism',
        detail:
          'Served on Ward 13 Health Centre and hosted municipal seminars on gender-based violence rescue and livelihoods.',
      },
    ],
  },
  {
    id: 'transition',
    period: '2020 – 2026',
    title: '1,000 Students, Technical Streams & PAN Honor',
    role: 'Retired Principal & Academic Consultant',
    summary:
      'Operating Grade 9–12 technical & vocational streams and 4 school buses for 1,000 students, Bishnu Prasad Paneru concludes his 43-year principalship (1984–2026) to offer academic consulting, school mentorship, and community leadership.',
    milestones: [
      {
        year: '2021',
        heading: 'Grade 9–12 Technical & Vocational Classes & NCC',
        detail:
          'Expanded practical technical streams, 4 school buses, and NCC youth cadet environmental drives.',
      },
      {
        year: '2024',
        heading: 'PAN Best Education Award & Jeevan Bikash Samaj Honor',
        detail:
          'Honored with the PAN Best Education Award 2024 for long tenure and the Jeevan Bikash Samaj award from Former President Bidhya Devi Bhandari.',
      },
      {
        year: '2026',
        heading: 'Concluding 43 Years as Principal (1984–2026)',
        detail:
          'Completes four decades of continuous principalship at Kankali Secondary School, continuing as an academic consultant and social activist.',
      },
    ],
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: 'm-1984',
    year: '1984',
    eraId: 'foundation',
    eraLabel: '1984 – 1995',
    role: 'Head Teacher (2040/07/07 B.S.)',
    focusArea: 'Modest Beginnings',
    title: 'Started With 1 Teacher & 4 Students in Purano Naikap',
    narrative:
      'Beginning on 2040/07/07 B.S. (1984 A.D.) immediately after completing S.L.C. at Gyanodaya Ma. Vi., Bishnu Prasad Paneru took charge when Kankali operated out of humble brick-and-mud wings with one teacher and four pupils.',
    outcome: 'Laid the disciplined foundation for three generations of Chandragiri students.',
    institutionScope: 'Kankali Secondary School, Chandragiri-13',
    imageSrc: REAL_PHOTOS.earlyStudentsBrick,
    imageAlt: 'Archival photo of early students outside the historic brick classroom building',
  },
  {
    id: 'm-1996',
    year: '1996',
    eraId: 'consolidation',
    eraLabel: '1996 – 2009',
    role: 'Head Teacher & Law / Education Scholar',
    focusArea: 'B.A., B.L. & B.Ed. Degrees',
    title: 'Law & Education Degrees Alongside Science Mentorship',
    narrative:
      'Paired Humanities (1995), Bachelor in Law (1996), and Bachelor’s in Education (Mahendra Ratna Campus, 1998) while chairing Kathmandu Valley public school committees and building international goodwill through the Nepal–Luxembourg Association.',
    outcome: 'Strengthened valley-wide school leadership and student science exhibitions.',
    institutionScope: 'Tribhuvan University & Valley School Committees',
    imageSrc: REAL_PHOTOS.scienceExhibition,
    imageAlt: 'Bishnu Prasad Paneru reviewing a student wireless power transmitter science project',
  },
  {
    id: 'm-2008',
    year: '2008',
    eraId: 'consolidation',
    eraLabel: '1996 – 2009',
    role: 'National Award Recipient',
    focusArea: 'National Education Prize',
    title: 'National Education Prize — Ministry of Education',
    narrative:
      'Recognized at the national level in 2008 A.D. with the National Education Prize organized by the Ministry of Education, Government of Nepal, for sustained contributions to public education.',
    outcome: 'National validation of decades of dedication to community schooling.',
    institutionScope: 'Ministry of Education, Government of Nepal',
    imageSrc: REAL_PHOTOS.candidSeminar,
    imageAlt: 'Bishnu Prasad Paneru at an academic education leadership workshop',
  },
  {
    id: 'm-2009',
    year: '2009',
    eraId: 'consolidation',
    eraLabel: '1996 – 2009',
    role: 'Model School Principal',
    focusArea: 'Presidential Honor',
    title: 'Felicitated by President of Nepal Dr. Ram Baran Yadav',
    narrative:
      'In 2009 A.D., President Dr. Ram Baran Yadav felicitated Bishnu Prasad Paneru for remarkable contributions to developing infrastructure and quality education at Kankali Secondary Community School.',
    outcome: 'Established Kankali as a benchmark community secondary school in Kathmandu.',
    institutionScope: 'Office of the President & Kankali Community',
    imageSrc: REAL_PHOTOS.sammanPlaque,
    imageAlt: 'Bishnu Prasad Paneru receiving a carved Samman Patra honor plaque and shawl',
  },
  {
    id: 'm-2015',
    year: '2015',
    eraId: 'resilience',
    eraLabel: '2010 – 2019',
    role: 'M.Ed. (EPM) Principal & Builder',
    focusArea: '84 Rooms & 9 Ropani Campus',
    title: 'M.Ed. (2013), 9 Ropani Land & 84-Room Campus Construction',
    narrative:
      'After completing M.Ed. in Educational Planning & Management (2013), oversaw the acquisition of 9 ropani of school land and personally inspected concrete slab and steel rebar construction to establish an 84-room resilient campus.',
    outcome: 'Secured safe, seismic-resilient learning infrastructure for 1,000 students.',
    institutionScope: 'Kankali Secondary School, Chandragiri-13',
    imageSrc: REAL_PHOTOS.rooftopConstruction,
    imageAlt: 'Bishnu Prasad Paneru inspecting rooftop concrete rebar construction at Kankali',
  },
  {
    id: 'm-2026',
    year: '2026',
    eraId: 'transition',
    eraLabel: '2020 – 2026',
    role: 'Retired Principal & Civic Leader',
    focusArea: '1,000 Students, Grade 9–12 Tech & PAN Honor',
    title: '43 Years Completed (1984–2026) — 1,000 Students & 4 Buses',
    narrative:
      'Expanded Grade 9–12 Technical & Vocational education, launched four school buses, earned the PAN Best Education Award 2024 for long-tenure leadership, and concluded 43 continuous years as Principal to dedicate himself to broader educational advisory and Chandragiri civic life.',
    outcome: '4 students grown to 1,000 learners across an 84-room model community campus.',
    institutionScope: 'Kankali Secondary School & Chandragiri Community',
    imageSrc: REAL_PHOTOS.fourSchoolBuses,
    imageAlt: 'Four yellow Kankali Secondary School buses lined up in the campus courtyard',
  },
];

export const WELFARE_INITIATIVES: WelfareInitiative[] = [
  {
    id: 'quality-seminar-network',
    index: '01',
    category: 'schools',
    categoryLabel: 'Public Schools',
    timeframe: '1998 – Present',
    scope: 'Kathmandu Valley & Chandragiri Schools',
    title: 'Community School Educational Quality Improvement Coalition',
    summary:
      'As Chairman of the West Regional Schools Committee and Committee Managed Public Schools Committee of Kathmandu Valley, convened principals and educators to elevate community school standards across Chandragiri.',
    methodology:
      'Facilitated peer-review dialogues, S.L.C. examination coordination, and advisory mentorship with L.R.I. School and Basic Learning School.',
    communityImpact:
      'Strengthened collective standards across public schools and helped establish Kankali as a model 1,000-student institution.',
    wardsCovered: 'Across Chandragiri & Valley Schools',
    imageSrc: REAL_PHOTOS.qualitySeminarGroup,
    imageAlt: 'Bishnu Prasad Paneru and Chandragiri educators at a Community School Quality Improvement seminar',
  },
  {
    id: 'student-kit-distribution',
    index: '02',
    category: 'philanthropy',
    categoryLabel: 'Philanthropy',
    timeframe: '1993 – 2026',
    scope: 'Student Welfare Drive',
    title: 'Student School Bag, Tracksuit & Textbook Distributions',
    summary:
      'Mobilized corporate social responsibility partners, Lions Club of Eureka, Rotary, alumni, and local donors to hand over full school bags, tracksuits, and stationery kits directly to students.',
    methodology:
      'Verified family need through faculty and SMC committees and distributed kits openly in school courtyard assemblies.',
    communityImpact:
      'Eased household expenses for working families and encouraged proud, regular attendance across grades.',
    wardsCovered: 'Purano Naikap & Chandragiri-13',
    imageSrc: REAL_PHOTOS.studentsKitsGroup,
    imageAlt: 'Students seated with distributed school kits alongside Bishnu Prasad Paneru and fellow educators',
  },
  {
    id: 'ward13-social-protection',
    index: '03',
    category: 'research',
    categoryLabel: 'Social Activism',
    timeframe: '2017 – 2024',
    scope: 'Ward 13 Health & Civic Program',
    title: 'Ward-13 Health Centre, Gender Protection & Livelihood Advocacy',
    summary:
      'Served on the Health Centre of Chandragiri Municipality Ward No. 13 and addressed community workshops on gender-based violence rescue, rehabilitation, and family livelihood improvement.',
    methodology:
      'Connected public school halls with municipal Ward 13 officials, health workers, Amnesty International Nepal values, and local livelihood coordinators.',
    communityImpact:
      'Increased neighborhood awareness of rescue channels, preventive healthcare, and household self-reliance in Ward 13.',
    wardsCovered: 'Chandragiri Ward 13 & Neighboring Wards',
    imageSrc: REAL_PHOTOS.ward13Seminar,
    imageAlt: 'Bishnu Prasad Paneru speaking at the Chandragiri Ward 13 Gender Violence and Livelihood workshop',
  },
  {
    id: 'campus-concrete-expansion',
    index: '04',
    category: 'schools',
    categoryLabel: 'Public Schools',
    timeframe: '1984 – 2026',
    scope: '9 Ropani · 84 Rooms · 4 Buses',
    title: '84-Room Campus, 9 Ropani Land & Technical Grade 9–12 Expansion',
    summary:
      'Guided Kankali from 1 teacher and 4 students to 1,000 students by securing 9 ropani of land, constructing 84 rooms, running 4 school buses, and launching Grade 9–12 technical & vocational education.',
    methodology:
      'Personally supervised steel rebar, concrete slab casting, compound fencing, and pathway construction on site.',
    communityImpact:
      'Provided safe, accessible technical and academic schooling without families needing to commute out of Chandragiri.',
    wardsCovered: 'Chandragiri–13 & Catchment Wards',
    imageSrc: REAL_PHOTOS.rooftopConstruction,
    imageAlt: 'Bishnu Prasad Paneru inspecting concrete slab and rebar construction at Kankali',
  },
  {
    id: 'international-philanthropy',
    index: '05',
    category: 'philanthropy',
    categoryLabel: 'Global Partnerships',
    timeframe: '2005 – Present',
    scope: 'Nepal–Luxembourg Association & International Partners',
    title: 'Nepal–Luxembourg & International Education Philanthropy',
    summary:
      'Through the Nepal–Luxembourg Association and UNESCO Kathmandu connections—supported by partners such as Madam Claudine Hengesh, Mr. Andre Linden, and Hon. Consulate Shree Ram Lamichhane—built lasting international goodwill for local schools.',
    methodology:
      'Hosted on-site community welcomes, transparent utilization briefings, and cultural exchanges across 13+ visited countries.',
    communityImpact:
      'Channeled international solidarity directly into public classrooms, student welfare, and technical learning.',
    wardsCovered: 'Kankali & Partner Chandragiri Schools',
    imageSrc: REAL_PHOTOS.guestsGarland,
    imageAlt: 'Bishnu Prasad Paneru welcoming garlanded international educational supporters',
  },
  {
    id: 'ncc-environmental-stewardship',
    index: '06',
    category: 'research',
    categoryLabel: 'Youth & Environment',
    timeframe: '2018 – 2026',
    scope: 'Scouts, Red Cross & NCC Cadets',
    title: 'NCC Cadets, Nepal Scouts, Red Cross & Campus Tree Plantation',
    summary:
      'Active across Nepal Scouts, Nepal Red Cross Society, Chandra Surya Youth Club, and NCC student cadets—combining youth discipline, disaster readiness, and hands-on tree plantation along school slopes.',
    methodology:
      'Integrated student cadet leadership with seasonal sapling planting and neighborhood civic outreach.',
    communityImpact:
      'Trained disciplined, environmentally conscious youth ready to serve Chandragiri neighborhoods.',
    wardsCovered: 'Chandragiri Youth & School Grounds',
    imageSrc: REAL_PHOTOS.saplingPlanting,
    imageAlt: 'Bishnu Prasad Paneru planting a tree sapling along the school boundary',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-journey',
    category: 'history',
    categoryLabel: 'Historical Journey',
    src: REAL_PHOTOS.historicalJourney,
    alt: 'Kankali Secondary School Chandragiri-13 Purano Naikap Historical Journey collage',
    figureNumber: 'Plate 01',
    title: 'Kankali Secondary School — Historical Journey',
    eventContext: 'Chandragiri-13, Purano Naikap (1984–2026)',
    caption:
      'Visual chronicle tracing Kankali from 1 teacher and 4 students in mud-brick classrooms to 1,000 students and 84 rooms.',
  },
  {
    id: 'gal-early-students',
    category: 'history',
    categoryLabel: 'Historical Journey',
    src: REAL_PHOTOS.earlyStudentsBrick,
    alt: 'Archival photo of early students outside the historic brick classroom building',
    figureNumber: 'Plate 02',
    title: 'Early Student Cohort at Brick Classrooms',
    eventContext: 'Foundational Years · Purano Naikap',
    caption:
      'Early students gathered on the veranda of Kankali’s original brick-and-mud academic block.',
  },
  {
    id: 'gal-vintage-stage',
    category: 'history',
    categoryLabel: 'Historical Journey',
    src: REAL_PHOTOS.vintageStageSpeech,
    alt: 'Archival photo of Bishnu Prasad Paneru speaking at a Children’s Day and prize distribution event',
    figureNumber: 'Plate 03',
    title: 'National Children’s Day & Prize Distribution',
    eventContext: 'Shree Kankali Secondary School · Early Years',
    caption:
      'Bishnu Prasad Paneru addressing students, parents, and guests during an early National Children’s Day prize ceremony.',
  },
  {
    id: 'gal-science-exhibition',
    category: 'history',
    categoryLabel: 'Historical Journey',
    src: REAL_PHOTOS.scienceExhibition,
    alt: 'Bishnu Prasad Paneru and a colleague examining a student wireless power transmitter science project',
    figureNumber: 'Plate 04',
    title: 'Student Science & Innovation Exhibition',
    eventContext: 'Hands-On STEM Learning · Kankali Secondary School',
    caption:
      'Inspecting a student-built wireless power transmitter model alongside faculty and secondary science learners.',
  },
  {
    id: 'gal-rooftop-construction',
    category: 'campus',
    categoryLabel: 'Campus & Growth',
    src: REAL_PHOTOS.rooftopConstruction,
    alt: 'Bishnu Prasad Paneru standing on reinforced concrete rebar rooftop slab under construction',
    figureNumber: 'Plate 05',
    title: 'Supervising Academic Building Construction',
    eventContext: 'Expanding Toward 84 Rooms · On-Site Oversight',
    caption:
      'On-site inspection during reinforced concrete slab and steel rebar construction overlooking the Chandragiri valley.',
  },
  {
    id: 'gal-four-buses',
    category: 'campus',
    categoryLabel: 'Campus & Growth',
    src: REAL_PHOTOS.fourSchoolBuses,
    alt: 'Four yellow Shree Kankali Secondary School TATA buses parked on the paved school courtyard',
    figureNumber: 'Plate 06',
    title: 'Four-Bus Fleet Serving Chandragiri Students',
    eventContext: 'Student Transport · Buses A, B, C & D',
    caption:
      'All four Kankali Secondary School buses lined up in the paved courtyard, connecting wards across Chandragiri.',
  },
  {
    id: 'gal-tech-block-e',
    category: 'campus',
    categoryLabel: 'Campus & Growth',
    src: REAL_PHOTOS.techBlockECourtyard,
    alt: 'Kankali Secondary School Block-C and Technical Block-E Computer Engineering wing overlooking green courtyard',
    figureNumber: 'Plate 07',
    title: 'Block-C & Technical Block-E (Computer Engineering)',
    eventContext: 'Grades 9–12 Technical & Vocational Wing',
    caption:
      'Dedicated technical and vocational classroom wings supporting Grades 9–12 Computer Engineering alongside green campus terraces.',
  },
  {
    id: 'gal-school-library',
    category: 'campus',
    categoryLabel: 'Campus & Growth',
    src: REAL_PHOTOS.schoolLibrary,
    alt: 'Kankali Secondary School students reading books around colorful tables in a well-stocked modern library',
    figureNumber: 'Plate 08',
    title: 'Student Reading & Modern School Library',
    eventContext: 'Kankali Secondary School · Library Hall',
    caption:
      'Students engaged in daily reading inside Kankali’s bright, well-stocked library room.',
  },
  {
    id: 'gal-ward13-seminar',
    category: 'welfare',
    categoryLabel: 'Social & Welfare',
    src: REAL_PHOTOS.ward13Seminar,
    alt: 'Bishnu Prasad Paneru speaking at a Chandragiri Ward 13 seminar on gender violence rescue and livelihood',
    figureNumber: 'Plate 09',
    title: 'Chandragiri Ward-13 Social & Livelihood Seminar',
    eventContext: 'Sponsor: Chandragiri Municipality Ward 13',
    caption:
      'Delivering remarks at Kankali Secondary School during a Ward 13 workshop on gender-based violence rescue, rehabilitation, and livelihood improvement.',
  },
  {
    id: 'gal-kit-handover',
    category: 'welfare',
    categoryLabel: 'Social & Welfare',
    src: REAL_PHOTOS.kitHandover,
    alt: 'Bishnu Prasad Paneru and colleagues handing school bag and uniform kit to a student',
    figureNumber: 'Plate 10',
    title: 'Student Welfare & Supply Handover',
    eventContext: 'Social Responsibility Program · Kankali Hall',
    caption:
      'Handing over school bags and uniform kits directly to students alongside community educators and institutional supporters.',
  },
  {
    id: 'gal-ncc-plantation',
    category: 'welfare',
    categoryLabel: 'Social & Welfare',
    src: REAL_PHOTOS.nccPlantation,
    alt: 'Bishnu Prasad Paneru seated with NCC student cadets holding tree saplings',
    figureNumber: 'Plate 11',
    title: 'NCC Youth Cadets & Tree Plantation Drive',
    eventContext: 'Environmental & Youth Leadership Program',
    caption:
      'With National Cadet Corps student cadets holding saplings to expand green cover around the school hills.',
  },
  {
    id: 'gal-guests-garland',
    category: 'welfare',
    categoryLabel: 'Social & Welfare',
    src: REAL_PHOTOS.guestsGarland,
    alt: 'Bishnu Prasad Paneru seated with garlanded international guests and educational supporters',
    figureNumber: 'Plate 12',
    title: 'Luxembourg & International Education Partners',
    eventContext: 'Nepal–Luxembourg Educational Goodwill Visit',
    caption:
      'Hosting international friends and philanthropic partners supporting Nepali community education.',
  },
  {
    id: 'gal-samman-plaque',
    category: 'recognition',
    categoryLabel: 'Honors & Awards',
    src: REAL_PHOTOS.sammanPlaque,
    alt: 'Bishnu Prasad Paneru honored with a carved Samman Patra plaque and traditional shawl',
    figureNumber: 'Plate 13',
    title: 'Institutional Honor & Samman Patra',
    eventContext: 'Kankali Anniversary Celebration',
    caption:
      'Receiving a carved wooden Samman Patra honor plaque and shawl in recognition of long-standing service to Kankali Secondary School.',
  },
  {
    id: 'gal-pan-award-stage',
    category: 'recognition',
    categoryLabel: 'Honors & Awards',
    src: REAL_PHOTOS.panAwardStage,
    alt: 'Bishnu Prasad Paneru receiving the PAN Best Education Award 2024 on stage on June 8, 2024',
    figureNumber: 'Plate 14',
    title: 'PAN Best Education Award 2024 Ceremony',
    eventContext: 'Principals Association of Nepal · June 8, 2024',
    caption:
      'Receiving the national PAN Best Education Award 2024 on stage in Kathmandu in recognition of long-tenure educational leadership.',
  },
  {
    id: 'gal-pragya-sabha',
    category: 'recognition',
    categoryLabel: 'Honors & Awards',
    src: REAL_PHOTOS.pragyaSabhaPlaque,
    alt: 'Bishnu Prasad Paneru in suit and shawl holding a framed honor plaque outside Pragya Sabha Griha, Nepal Academy',
    figureNumber: 'Plate 15',
    title: 'Honor Presentation at Pragya Sabha Griha',
    eventContext: 'Nepal Academy Hall, Kathmandu',
    caption:
      'Holding a framed civic honor plaque and shawl outside the Pragya Sabha Griha auditorium.',
  },
  {
    id: 'gal-chandragiri-samman',
    category: 'recognition',
    categoryLabel: 'Honors & Awards',
    src: REAL_PHOTOS.chandragiriShaikshikSamman,
    alt: 'Bishnu Prasad Paneru receiving an educational honor plaque alongside Chandragiri municipal leaders',
    figureNumber: 'Plate 16',
    title: 'Chandragiri Educational Honor (शैक्षिक सम्मान)',
    eventContext: 'Chandragiri Municipality Ceremony',
    caption:
      'Felicitated alongside municipal leadership and fellow educators during Chandragiri’s Shaikshik Samman Karyakram.',
  },
];

export const COMMUNITY_PERSPECTIVES: CommunityPerspective[] = [
  {
    id: 'cp-1',
    quote:
      'I joined Kankali Secondary School from a farming family unsure if I could finish Grade 10. Principal Paneru arranged textbook support, mentored my science preparation, and pushed me to sit for university entrance exams. Today I teach mathematics in the valley because he believed public school students belonged everywhere.',
    person: 'Suman K.C.',
    relation: 'Former Student',
    role: 'Secondary Mathematics Teacher & Alumnus',
    wardOrInstitution: 'Kankali Secondary School Class of 2009',
  },
  {
    id: 'cp-2',
    quote:
      'For more than three decades working alongside Principal Paneru, I saw him arrive before the first bell and stay until every parent’s concern was heard. He kept our academic and financial records completely open to the community—never treating a public institution as a personal stage.',
    person: 'Sita Devi Adhikari',
    relation: 'Fellow Teacher',
    role: 'Retired Senior Teacher & Curriculum Coordinator',
    wardOrInstitution: 'Chandragiri Education Forum',
  },
  {
    id: 'cp-3',
    quote:
      'Watching Kankali grow from four students in simple rooms into a 1,000-student campus with 84 rooms, buses, and technical classes has been remarkable for Purano Naikap. He studies every neighborhood problem carefully before proposing a solution.',
    person: 'Ram Krishna Maharjan',
    relation: 'Community Member',
    role: 'Former School Management Parent Representative',
    wardOrInstitution: 'Chandragiri Ward 13',
  },
];

export const CONTACT_CHANNELS = {
  phoneDisplay: '+977-9851036285',
  phoneHref: 'tel:+9779851036285',
  email: 'panerubp2017@gmail.com',
  whatsappHref:
    'https://wa.me/9779851036285?text=Namaste%20Bishnu%20Prasad%20Paneru%20Ji',
  viberHref: 'viber://chat?number=%2B9779851036285',
  officeLocation: 'Chandragiri–13, Purano Naikap, Kathmandu, Nepal',
  officeHours: 'Sunday – Friday, 09:30 AM – 05:00 PM NPT',
  schoolWebsite: 'https://www.kankalischool.edu.np',
  schoolWebsiteLabel: 'www.kankalischool.edu.np',
  socials: [
    { label: 'Facebook Profile', href: 'https://www.facebook.com' },
    { label: 'Kankali Secondary School', href: 'https://www.kankalischool.edu.np' },
  ],
};

export const CHANDRAGIRI_WARDS = Array.from({ length: 15 }, (_, idx) => `Ward ${idx + 1}`);

export const CONSULTATION_TOPICS = [
  'Academic Advisory',
  'School Mentorship',
  'Speaking & Seminars',
  'Community Initiative',
  'General Inquiry',
];
