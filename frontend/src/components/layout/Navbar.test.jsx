import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Navbar';

// Mock dependencies
const mockLogout = vi.fn();
let mockUser = null;

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: mockUser,
    logout: mockLogout,
    loading: false,
  }),
}));

vi.mock('../../context/ThemeContext', () => ({
  useTheme: () => ({
    theme: 'light',
    toggleTheme: vi.fn(),
  }),
}));

vi.mock('../../context/NotificationContext', () => ({
  useNotifications: () => ({
    notifications: [],
    unreadCount: 0,
    markAsRead: vi.fn(),
    markAllAsRead: vi.fn(),
    simulateNotification: vi.fn(),
  }),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => {
      const translations = {
        'navbar.home': 'Ana Sayfa',
        'navbar.jobs': 'İlanlar',
        'navbar.about': 'Hakkımızda',
        'navbar.contact': 'İletişim',
        'navbar.login': 'Giriş Yap',
        'navbar.register': 'Kayıt Ol',
        'navbar.dashboard': 'Panel',
        'navbar.profile': 'Profil',
        'navbar.logout': 'Çıkış',
        'navbar.myAccount': 'Hesabım',
        'navbar.profileSettings': 'Profil Ayarları',
        'navbar.postJob': 'İlan Ver',
        'navbar.findJob': 'İş Bul',
        'navbar.theme': 'Tema',
        'navbar.language': 'Dil',
        'navbar.notifications': 'Bildirimler',
      };
      return translations[key] || key;
    },
    i18n: { language: 'tr', changeLanguage: vi.fn() },
  }),
}));

const renderNavbar = () => {
  return render(
    <BrowserRouter>
      <Navbar />
    </BrowserRouter>
  );
};

describe('Navbar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUser = null;
  });

  // ===== UNAUTHENTICATED =====

  it('should_ShowLoginAndRegisterLinks_When_NotAuthenticated', () => {
    renderNavbar();

    expect(screen.getAllByText('Giriş Yap').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Kayıt Ol').length).toBeGreaterThan(0);
  });

  it('should_ShowPublicNavLinks_When_NotAuthenticated', () => {
    renderNavbar();

    expect(screen.getAllByText('Ana Sayfa').length).toBeGreaterThan(0);
    expect(screen.getAllByText('İlanlar').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Hakkımızda').length).toBeGreaterThan(0);
  });

  // ===== AUTHENTICATED =====

  it('should_ShowUserAvatar_When_Authenticated', () => {
    mockUser = {
      id: 1,
      fullName: 'Ahmet Yılmaz',
      email: 'ahmet@test.com',
      role: 'MUSTAHSIL',
    };
    renderNavbar();

    // Navbar renders user avatar with first 2 chars of name
    expect(screen.getByText('Ah')).toBeInTheDocument();
  });

  it('should_HideLoginLink_When_Authenticated', () => {
    mockUser = {
      id: 1,
      fullName: 'Ahmet Yılmaz',
      email: 'ahmet@test.com',
      role: 'MUSTAHSIL',
    };
    renderNavbar();

    expect(screen.queryByText('Giriş Yap')).not.toBeInTheDocument();
  });

  it('should_ShowPostJobButton_When_MustahsilUser', () => {
    mockUser = {
      id: 1,
      fullName: 'Üretici Ahmet',
      email: 'uretici@test.com',
      role: 'MUSTAHSIL',
    };
    renderNavbar();

    expect(screen.getByText(/İlan Ver/)).toBeInTheDocument();
  });

  it('should_ShowFindJobButton_When_IsciUser', () => {
    mockUser = {
      id: 2,
      fullName: 'İşçi Mehmet',
      email: 'isci@test.com',
      role: 'ISCI',
    };
    renderNavbar();

    expect(screen.getByText(/İş Bul/)).toBeInTheDocument();
  });

  // ===== BRANDING =====

  it('should_RenderBrandLogo_When_PageLoads', () => {
    renderNavbar();

    // Brand rendered as "Bico" + "App" in separate spans
    expect(screen.getByText('Bico', { exact: false })).toBeInTheDocument();
    expect(screen.getByText('App', { exact: false })).toBeInTheDocument();
  });

  // ===== ACCESSIBILITY =====

  it('should_HaveNavigationElement_When_Rendered', () => {
    renderNavbar();

    const nav = document.querySelector('nav');
    expect(nav).toBeInTheDocument();
  });
});
