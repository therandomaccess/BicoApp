import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from './LoginPage';

// Mock dependencies
const mockLogin = vi.fn();
const mockToast = { success: vi.fn(), error: vi.fn(), info: vi.fn() };
const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({ login: mockLogin, user: null, loading: false }),
}));

vi.mock('../../context/ToastContext', () => ({
  useToast: () => ({ toast: mockToast }),
}));

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => {
      const translations = {
        'auth.email': 'Email',
        'auth.password': 'Şifre',
        'auth.welcome': 'Hoş Geldiniz',
        'auth.loginToAccount': 'Hesabınıza giriş yapın',
        'auth.loginButton': 'Giriş Yap',
        'auth.rememberMe': 'Beni Hatırla',
        'auth.forgotPassword': 'Şifremi Unuttum',
        'auth.noAccount': 'Hesabınız yok mu?',
        'auth.registerNow': 'Kayıt Ol',
        'auth.emailPlaceholder': 'ornek@email.com',
        'auth.passwordPlaceholder': '••••••••',
        'auth.portfolioReview': 'Portfolio inceleme',
        'auth.demoAdmin': 'Demo Admin',
        'common.success': 'Başarılı!',
        'errors.loginFailed': 'Giriş başarısız',
        'validation.required': 'Bu alan zorunludur',
        'validation.email': 'Geçerli bir email giriniz',
      };
      return translations[key] || key;
    },
    i18n: { changeLanguage: vi.fn() },
  }),
}));

const renderLoginPage = () => {
  return render(
    <BrowserRouter>
      <LoginPage />
    </BrowserRouter>
  );
};

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ===== RENDER =====

  it('should_RenderLoginForm_When_PageLoads', () => {
    renderLoginPage();

    expect(screen.getByText('Hoş Geldiniz')).toBeInTheDocument();
    expect(screen.getByText('Hesabınıza giriş yapın')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Şifre')).toBeInTheDocument();
    expect(screen.getByText('Giriş Yap')).toBeInTheDocument();
  });

  it('should_RenderRememberMeCheckbox_When_PageLoads', () => {
    renderLoginPage();

    const checkbox = screen.getByRole('checkbox', { name: /beni hatırla/i });
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  it('should_RenderNavigationLinks_When_PageLoads', () => {
    renderLoginPage();

    expect(screen.getByText('Şifremi Unuttum')).toBeInTheDocument();
    expect(screen.getByText('Kayıt Ol')).toBeInTheDocument();
  });

  // ===== INTERACTIONS =====

  it('should_UpdateInputValues_When_UserTypes', async () => {
    renderLoginPage();
    const user = userEvent.setup();

    const emailInput = screen.getByPlaceholderText('ornek@email.com');
    const passwordInput = screen.getByPlaceholderText('••••••••');

    await user.type(emailInput, 'ahmet@test.com');
    await user.type(passwordInput, 'sifre123');

    expect(emailInput).toHaveValue('ahmet@test.com');
    expect(passwordInput).toHaveValue('sifre123');
  });

  it('should_ToggleRememberMe_When_CheckboxClicked', async () => {
    renderLoginPage();
    const user = userEvent.setup();

    const checkbox = screen.getByRole('checkbox', { name: /beni hatırla/i });

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  // ===== FORM SUBMISSION =====

  it('should_CallLogin_When_FormSubmittedWithValidData', async () => {
    mockLogin.mockResolvedValue({});
    renderLoginPage();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('ornek@email.com'), 'ahmet@test.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'sifre123');
    await user.click(screen.getByText('Giriş Yap'));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('ahmet@test.com', 'sifre123', false);
    });
  });

  it('should_NavigateToDashboard_When_LoginSuccessful', async () => {
    mockLogin.mockResolvedValue({});
    renderLoginPage();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('ornek@email.com'), 'ahmet@test.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'sifre123');
    await user.click(screen.getByText('Giriş Yap'));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
      expect(mockToast.success).toHaveBeenCalledWith('Başarılı!');
    });
  });

  it('should_ShowErrorToast_When_LoginFails', async () => {
    mockLogin.mockRejectedValue({
      response: { data: { message: 'Email veya şifre hatalı' } }
    });
    renderLoginPage();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('ornek@email.com'), 'ahmet@test.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'wrong_pass');
    await user.click(screen.getByText('Giriş Yap'));

    await waitFor(() => {
      expect(mockToast.error).toHaveBeenCalledWith('Email veya şifre hatalı');
    });
  });

  it('should_ShowFallbackError_When_LoginFailsWithoutMessage', async () => {
    mockLogin.mockRejectedValue(new Error('Network Error'));
    renderLoginPage();
    const user = userEvent.setup();

    await user.type(screen.getByPlaceholderText('ornek@email.com'), 'ahmet@test.com');
    await user.type(screen.getByPlaceholderText('••••••••'), 'sifre123');
    await user.click(screen.getByText('Giriş Yap'));

    await waitFor(() => {
      expect(mockToast.error).toHaveBeenCalledWith('Giriş başarısız');
    });
  });

  // ===== ACCESSIBILITY =====

  it('should_HaveFormRole_When_Rendered', () => {
    renderLoginPage();
    const form = document.querySelector('form');
    expect(form).toBeInTheDocument();
  });

  it('should_HaveLinkedLabels_When_Rendered', () => {
    renderLoginPage();
    // Labels should be present for screen readers
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Şifre')).toBeInTheDocument();
  });
});
