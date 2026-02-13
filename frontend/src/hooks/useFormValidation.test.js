import { renderHook, act } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useFormValidation } from '../hooks/useFormValidation';

describe('useFormValidation', () => {
  const initialValues = {
    email: '',
    password: ''
  };

  const validationRules = {
    email: {
      required: true,
      email: true,
      label: 'E-posta'
    },
    password: {
      required: true,
      minLength: 6,
      label: 'Şifre'
    }
  };

  it('should initialize with default values', () => {
    const { result } = renderHook(() => useFormValidation(initialValues, validationRules));
    
    expect(result.current.values).toEqual(initialValues);
    expect(result.current.errors).toEqual({});
    expect(result.current.isValid).toBe(true);
  });

  it('should update values on change', () => {
    const { result } = renderHook(() => useFormValidation(initialValues, validationRules));
    
    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'test@test.com' }
      });
    });

    expect(result.current.values.email).toBe('test@test.com');
  });

  it('should validate required fields', () => {
    const { result } = renderHook(() => useFormValidation(initialValues, validationRules));
    
    act(() => {
      const isValid = result.current.validateForm();
      expect(isValid).toBe(false);
    });

    expect(result.current.errors.email).toContain('alanı zorunludur');
    expect(result.current.errors.password).toContain('alanı zorunludur');
  });

  it('should validate email format', () => {
    const { result } = renderHook(() => useFormValidation(initialValues, validationRules));
    
    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'invalid-email' }
      });
    });

    act(() => {
      result.current.handleBlur({
        target: { name: 'email', value: 'invalid-email' }
      });
    });

    expect(result.current.errors.email).toBe('Geçerli bir e-posta adresi giriniz');
  });

  it('should validate min length', () => {
    const { result } = renderHook(() => useFormValidation(initialValues, validationRules));
    
    act(() => {
      result.current.handleChange({
        target: { name: 'password', value: '123' }
      });
    });

    act(() => {
      result.current.handleBlur({
        target: { name: 'password', value: '123' }
      });
    });

    expect(result.current.errors.password).toContain('en az 6 karakter');
  });

  it('should clear error when input becomes valid', () => {
    const { result } = renderHook(() => useFormValidation(initialValues, validationRules));
    
    // Önce hatalı yap
    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'invalid' }
      });
      result.current.handleBlur({
        target: { name: 'email', value: 'invalid' }
      });
    });
    
    expect(result.current.errors.email).toBeDefined();

    // Sonra düzelt (touched olduğu için anlık validate etmeli)
    act(() => {
      result.current.handleChange({
        target: { name: 'email', value: 'valid@test.com' }
      });
    });

    expect(result.current.errors.email).toBeUndefined();
  });
});
