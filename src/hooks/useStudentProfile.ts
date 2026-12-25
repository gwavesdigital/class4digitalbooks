import {useCallback, useEffect, useState} from 'react';

export type StudentGender = 'boy' | 'girl' | 'other' | '';
export type FavouriteSubjectId = 'telugu' | 'english' | 'maths' | 'evs' | '';

export interface StudentProfile {
  name: string;
  photoDataUrl: string;
  gender: StudentGender;
  dob: string;
  motherName: string;
  fatherName: string;
  address: string;
  favouriteSubject: FavouriteSubjectId;
  favouriteTeacher: string;
  favouriteColor: string;
  favouriteGame: string;
  favouriteFruit: string;
  bestFriend: string;
  dream: string;
}

export const EMPTY_STUDENT_PROFILE: StudentProfile = {
  name: '',
  photoDataUrl: '',
  gender: '',
  dob: '',
  motherName: '',
  fatherName: '',
  address: '',
  favouriteSubject: '',
  favouriteTeacher: '',
  favouriteColor: '',
  favouriteGame: '',
  favouriteFruit: '',
  bestFriend: '',
  dream: '',
};

const PROFILE_KEY = 'dmb_class4_v1_profile';

function loadProfile(): StudentProfile {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return EMPTY_STUDENT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<StudentProfile>;
    return {...EMPTY_STUDENT_PROFILE, ...parsed};
  } catch {
    return EMPTY_STUDENT_PROFILE;
  }
}

export function useStudentProfile() {
  const [profile, setProfile] = useState<StudentProfile>(() =>
    typeof window !== 'undefined' ? loadProfile() : EMPTY_STUDENT_PROFILE,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [profile]);

  const updateProfile = useCallback((next: StudentProfile) => {
    setProfile(next);
  }, []);

  const updatePhoto = useCallback((photoDataUrl: string) => {
    setProfile((prev) => ({...prev, photoDataUrl}));
  }, []);

  return {
    profile,
    updateProfile,
    updatePhoto,
  };
}
