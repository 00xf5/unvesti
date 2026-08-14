import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_STUDENT_USER, FACULTY_DATA } from '../data/mockUniversityData';

export type UserRole = 'student' | 'faculty' | 'guest';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty';
  avatar: string;
  titleOrMajor: string;
  departmentOrYear: string;
  rawStudentData?: typeof MOCK_STUDENT_USER;
  rawFacultyData?: typeof FACULTY_DATA[0];
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  loginAsStudent: () => void;
  loginAsFaculty: () => void;
  loginWithCredentials: (username: string, role: 'student' | 'faculty') => Promise<void>;
  logout: () => void;
  isSSOModalOpen: boolean;
  openSSOModal: (intendedPortal?: 'student' | 'faculty') => void;
  closeSSOModal: () => void;
  intendedPortal: 'student' | 'faculty' | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start with null to allow user to experience the full SSO login screen, or restore from localStorage
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('crestview_sso_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return null;
  });

  const [isSSOModalOpen, setIsSSOModalOpen] = useState(false);
  const [intendedPortal, setIntendedPortal] = useState<'student' | 'faculty' | null>(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('crestview_sso_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('crestview_sso_user');
    }
  }, [user]);

  const loginAsStudent = () => {
    const studentUser: AuthUser = {
      id: MOCK_STUDENT_USER.id,
      name: MOCK_STUDENT_USER.name,
      email: MOCK_STUDENT_USER.email,
      role: 'student',
      avatar: MOCK_STUDENT_USER.avatar,
      titleOrMajor: `${MOCK_STUDENT_USER.major} (${MOCK_STUDENT_USER.year})`,
      departmentOrYear: 'School of Engineering & Applied Sciences',
      rawStudentData: MOCK_STUDENT_USER,
    };
    setUser(studentUser);
    setIsSSOModalOpen(false);
  };

  const loginAsFaculty = () => {
    const facultyMember = FACULTY_DATA[1]; // Prof. David Chen
    const facultyUser: AuthUser = {
      id: 'FAC-2018-9902',
      name: facultyMember.name,
      email: facultyMember.email,
      role: 'faculty',
      avatar: facultyMember.image,
      titleOrMajor: facultyMember.title,
      departmentOrYear: facultyMember.department,
      rawFacultyData: facultyMember,
    };
    setUser(facultyUser);
    setIsSSOModalOpen(false);
  };

  const loginWithCredentials = async (username: string, role: 'student' | 'faculty') => {
    if (role === 'student') {
      loginAsStudent();
    } else {
      loginAsFaculty();
    }
  };

  const logout = () => {
    setUser(null);
  };

  const openSSOModal = (portal?: 'student' | 'faculty') => {
    setIntendedPortal(portal || null);
    setIsSSOModalOpen(true);
  };

  const closeSSOModal = () => {
    setIsSSOModalOpen(false);
    setIntendedPortal(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loginAsStudent,
        loginAsFaculty,
        loginWithCredentials,
        logout,
        isSSOModalOpen,
        openSSOModal,
        closeSSOModal,
        intendedPortal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
