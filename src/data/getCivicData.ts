import type { Language } from '../context/LanguageContext';
import {
  ACADEMIC_QUALIFICATIONS,
  ACHIEVEMENT_RECORDS,
  CAREER_MILESTONES,
  COMMUNITY_PERSPECTIVES,
  CONTACT_CHANNELS,
  CV_PROFILE,
  EXPERIENCE_ROLES,
  GALLERY_PHOTOS,
  KEY_METRICS,
  LEGACY_ERAS,
  MEDALS_AND_AWARDS,
  TRAININGS_ATTENDED,
  WELFARE_INITIATIVES,
} from './civicProfile';
import {
  ACADEMIC_QUALIFICATIONS_NE,
  ACHIEVEMENT_RECORDS_NE,
  CAREER_MILESTONES_NE,
  COMMUNITY_PERSPECTIVES_NE,
  CONTACT_CHANNELS_NE,
  CV_PROFILE_NE,
  EXPERIENCE_ROLES_NE,
  GALLERY_PHOTOS_NE,
  KEY_METRICS_NE,
  LEGACY_ERAS_NE,
  MEDALS_AND_AWARDS_NE,
  RELATION_LABELS_NE,
  TOPIC_LABELS_NE,
  TRAININGS_ATTENDED_NE,
  WARD_LABELS_NE,
  WELFARE_INITIATIVES_NE,
} from './civicProfile.ne';

export function getCivicData(lang: Language) {
  if (lang === 'ne') {
    return {
      cvProfile: CV_PROFILE_NE,
      academicQualifications: ACADEMIC_QUALIFICATIONS_NE,
      trainingsAttended: TRAININGS_ATTENDED_NE,
      experienceRoles: EXPERIENCE_ROLES_NE,
      medalsAndAwards: MEDALS_AND_AWARDS_NE,
      achievementRecords: ACHIEVEMENT_RECORDS_NE,
      legacyEras: LEGACY_ERAS_NE,
      careerMilestones: CAREER_MILESTONES_NE,
      welfareInitiatives: WELFARE_INITIATIVES_NE,
      galleryPhotos: GALLERY_PHOTOS_NE,
      communityPerspectives: COMMUNITY_PERSPECTIVES_NE,
      contactChannels: CONTACT_CHANNELS_NE,
      keyMetrics: KEY_METRICS_NE,
      formatWard: (ward: string) => WARD_LABELS_NE[ward] ?? ward,
      formatTopic: (topic: string) => TOPIC_LABELS_NE[topic] ?? topic,
      formatRelation: (rel: 'Former Student' | 'Fellow Teacher' | 'Community Member') =>
        RELATION_LABELS_NE[rel] ?? rel,
    };
  }

  return {
    cvProfile: CV_PROFILE,
    academicQualifications: ACADEMIC_QUALIFICATIONS,
    trainingsAttended: TRAININGS_ATTENDED,
    experienceRoles: EXPERIENCE_ROLES,
    medalsAndAwards: MEDALS_AND_AWARDS,
    achievementRecords: ACHIEVEMENT_RECORDS,
    legacyEras: LEGACY_ERAS,
    careerMilestones: CAREER_MILESTONES,
    welfareInitiatives: WELFARE_INITIATIVES,
    galleryPhotos: GALLERY_PHOTOS,
    communityPerspectives: COMMUNITY_PERSPECTIVES,
    contactChannels: CONTACT_CHANNELS,
    keyMetrics: KEY_METRICS,
    formatWard: (ward: string) => ward,
    formatTopic: (topic: string) => topic,
    formatRelation: (rel: 'Former Student' | 'Fellow Teacher' | 'Community Member') => rel,
  };
}
