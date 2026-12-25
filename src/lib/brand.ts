import {SCHOOL_CONFIG} from '../config/schoolConfig';
import {assetUrl} from './assetUrl';

export const BRAND = {
  appName: 'డిజిటల్ మన బడి',
  appSubtitle: '4వ తరగతి',
  appNameEn: 'Digital Mana Badi',
  tagline: 'నేర్చుకుందాం… ఆడుకుందాం… ఎదుగుదాం!',
  schoolName: SCHOOL_CONFIG.schoolName,
  headmasterTitle: SCHOOL_CONFIG.headmasterTitle,
  headmasterName: SCHOOL_CONFIG.headmasterName,
  headmasterSubtitle: SCHOOL_CONFIG.headmasterSubtitle,
  whatsappNumber: '918985361991',
  whatsappUrl: 'https://wa.me/918985361991',
  appShareUrl: SCHOOL_CONFIG.appShareUrl,
  logoImg: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-22_at_9.08.56_PM_c3979da4.jpeg'),
  schoolImg: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-22_at_9.06.45_PM__2__0ccbd480.jpeg'),
  headmasterImg: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-22_at_9.06.45_PM__1__b7dc8bb6.jpeg'),
  suriImg: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-22_at_9.09.55_PM_d137e06a.jpeg'),
  subbuImg: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-22_at_9.10.13_PM_bf195398.jpeg'),
  suriSubbuImg: assetUrl('/assets/aistudio/WhatsApp_Image_2026-12-22_at_9.06.45_PM_90436b40.jpeg'),
  social: SCHOOL_CONFIG.social,
} as const;
