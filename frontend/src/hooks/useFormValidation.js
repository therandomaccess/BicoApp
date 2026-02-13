import { useState, useCallback, useRef } from 'react';

/**
 * Form validation hook
 * Şık ve standart form doğrulama için
 */
export const useFormValidation = (initialValues, validationRules) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  // Ref ile güncel values'a her zaman erişim sağla (stale closure fix)
  const valuesRef = useRef(values);
  valuesRef.current = values;

  // Field değerini güncelle
  const setValue = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
    // Eğer field daha önce touch edilmişse, yeniden validate et
    if (touched[name]) {
      validateField(name, value);
    }
  }, [touched]);

  // onChange handler
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    setValue(name, newValue);
  }, [setValue]);

  // Field'a blur olduğunda
  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  }, []);

  // Tek field validate et
  const validateField = useCallback((name, value) => {
    const rules = validationRules[name];
    if (!rules) return true;

    let error = null;

    // Required kontrolü
    if (rules.required && (!value || value.toString().trim() === '')) {
      error = rules.requiredMessage || `${rules.label || name} alanı zorunludur`;
    }
    // Min length kontrolü
    else if (rules.minLength && value && value.length < rules.minLength) {
      error = rules.minLengthMessage || `${rules.label || name} en az ${rules.minLength} karakter olmalıdır`;
    }
    // Max length kontrolü
    else if (rules.maxLength && value && value.length > rules.maxLength) {
      error = rules.maxLengthMessage || `${rules.label || name} en fazla ${rules.maxLength} karakter olabilir`;
    }
    // Email kontrolü
    else if (rules.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = rules.emailMessage || 'Geçerli bir e-posta adresi giriniz';
    }
    // Telefon kontrolü (Türkiye formatı)
    else if (rules.phone && value && !/^05\d{9}$/.test(value)) {
      error = rules.phoneMessage || 'Telefon numarası 05 ile başlamalı ve 11 haneli olmalıdır';
    }
    // Pattern kontrolü
    else if (rules.pattern && value && !rules.pattern.test(value)) {
      error = rules.patternMessage || 'Geçersiz format';
    }
    // Min value kontrolü
    else if (rules.min !== undefined && value && Number(value) < rules.min) {
      error = rules.minMessage || `Değer en az ${rules.min} olmalıdır`;
    }
    // Custom validate fonksiyonu
    else if (rules.validate && value) {
      error = rules.validate(value, valuesRef.current);
    }

    setErrors(prev => {
      if (error) {
        return { ...prev, [name]: error };
      } else {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      }
    });

    return !error;
  }, [validationRules]);

  // Tüm formu validate et
  const validateForm = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(validationRules).forEach(name => {
      const value = values[name];
      const rules = validationRules[name];

      // Required kontrolü
      if (rules.required && (!value || value.toString().trim() === '')) {
        newErrors[name] = rules.requiredMessage || `${rules.label || name} alanı zorunludur`;
        isValid = false;
      }
      // Min length kontrolü
      else if (rules.minLength && value && value.length < rules.minLength) {
        newErrors[name] = rules.minLengthMessage || `${rules.label || name} en az ${rules.minLength} karakter olmalıdır`;
        isValid = false;
      }
      // Email kontrolü
      else if (rules.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        newErrors[name] = rules.emailMessage || 'Geçerli bir e-posta adresi giriniz';
        isValid = false;
      }
      // Telefon kontrolü
      else if (rules.phone && value && !/^05\d{9}$/.test(value)) {
        newErrors[name] = rules.phoneMessage || 'Telefon numarası 05 ile başlamalı ve 11 haneli olmalıdır';
        isValid = false;
      }
      // Pattern kontrolü
      else if (rules.pattern && value && !rules.pattern.test(value)) {
        newErrors[name] = rules.patternMessage || 'Geçersiz format';
        isValid = false;
      }
      // Min value kontrolü
      else if (rules.min !== undefined && value && Number(value) < rules.min) {
        newErrors[name] = rules.minMessage || `Değer en az ${rules.min} olmalıdır`;
        isValid = false;
      }
      // Custom validate fonksiyonu
      else if (rules.validate && value) {
        const error = rules.validate(value, values);
        if (error) {
          newErrors[name] = error;
          isValid = false;
        }
      }
    });

    // Tüm field'ları touched olarak işaretle
    const allTouched = {};
    Object.keys(validationRules).forEach(name => {
      allTouched[name] = true;
    });
    setTouched(allTouched);
    setErrors(newErrors);

    return isValid;
  }, [validationRules, values]);

  // Form reset
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  // Belirli bir field'ın error'ını al (sadece touched ise göster)
  const getFieldError = useCallback((name) => {
    return touched[name] ? errors[name] : undefined;
  }, [errors, touched]);

  return {
    values,
    errors,
    touched,
    setValues,
    setValue,
    handleChange,
    handleBlur,
    validateField,
    validateForm,
    resetForm,
    getFieldError,
    isValid: Object.keys(errors).length === 0,
  };
};

export default useFormValidation;
