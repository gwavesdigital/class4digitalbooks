/**
 * Easy-to-edit School & Social Media Configuration.
 *
 * Update your school name, headmaster details, main app share link,
 * or social media links here — changes apply automatically across
 * the Home screen, Student ID Card, Share Card, and Splash Screen.
 *
 * Leave any social link as '' (empty string) to keep its button muted/disabled.
 */
export const SCHOOL_CONFIG = {
  /** School display name shown across the app and ID card */
  schoolName: 'MPMPS School, Dagguluru',

  /** Headmaster credit shown on the Home screen */
  headmasterTitle: 'ప్రధానోపాధ్యాయులు',
  headmasterName: 'శ్రీ వేగేశ్న శ్రీనివాస రాజు',
  headmasterSubtitle: 'వారి మార్గదర్శకంలో',

  /** Main public app link used by "Share App with Friend" in the Profile tab (replace once Class 4 is deployed) */
  appShareUrl: 'https://gieducation.github.io/class4digitalbook/',

  /** School social media links (shown in the Home screen ribbon) */
  social: {
    whatsapp: 'https://api.whatsapp.com/send/?phone=919666766688',
    youtube: 'https://youtube.com/@srinivasarajuvegesna-i1k?si=tZVzZlPjnANCrjFt',
    website: 'https://daggulurumppschoolno1.pages.dev/',
    instagram: '',
    facebook: '',
  },
} as const;
