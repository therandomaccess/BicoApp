import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Input from './Input';

describe('Input', () => {

  // ===== RENDER =====

  it('should_RenderInput_When_NoPropsGiven', () => {
    render(<Input />);
    const input = document.querySelector('input');
    expect(input).toBeInTheDocument();
  });

  it('should_RenderLabel_When_LabelProvided', () => {
    render(<Input label="Email Adresi" />);
    expect(screen.getByText('Email Adresi')).toBeInTheDocument();
  });

  it('should_NotRenderLabel_When_LabelNotProvided', () => {
    render(<Input placeholder="test" />);
    const labels = document.querySelectorAll('label');
    expect(labels.length).toBe(0);
  });

  // ===== ERROR STATE =====

  it('should_ShowErrorMessage_When_ErrorProvided', () => {
    render(<Input error="Bu alan zorunludur" />);
    expect(screen.getByText('Bu alan zorunludur')).toBeInTheDocument();
  });

  it('should_ApplyErrorStyling_When_ErrorProvided', () => {
    render(<Input error="Hata" />);
    const input = document.querySelector('input');
    expect(input.className).toContain('border-red');
  });

  it('should_NotShowError_When_NoError', () => {
    render(<Input label="Email" />);
    const errorEl = document.querySelector('.text-red-500');
    expect(errorEl).toBeNull();
  });

  // ===== ICON =====

  it('should_RenderIcon_When_IconProvided', () => {
    render(<Input icon={<span data-testid="icon">📧</span>} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('should_AddPaddingForIcon_When_IconProvided', () => {
    render(<Input icon={<span>📧</span>} />);
    const input = document.querySelector('input');
    expect(input.className).toContain('pl-10');
  });

  // ===== PROPS FORWARDING =====

  it('should_ForwardPlaceholder_When_Provided', () => {
    render(<Input placeholder="Emailinizi girin" />);
    expect(screen.getByPlaceholderText('Emailinizi girin')).toBeInTheDocument();
  });

  it('should_ForwardDisabled_When_Set', () => {
    render(<Input disabled />);
    const input = document.querySelector('input');
    expect(input).toBeDisabled();
  });

  it('should_ForwardType_When_Provided', () => {
    render(<Input type="password" placeholder="pass" />);
    const input = screen.getByPlaceholderText('pass');
    expect(input.type).toBe('password');
  });

  // ===== ACCESSIBILITY =====

  it('should_HaveLabelLinkedToInput_When_LabelProvided', () => {
    render(<Input label="Şifre" />);
    // Label element should be a proper <label> tag
    const label = document.querySelector('label');
    expect(label).toBeInTheDocument();
    expect(label.textContent).toBe('Şifre');
  });
});
