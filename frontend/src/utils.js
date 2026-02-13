import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Backend API hata yanıtlarını kullanıcı dostu mesajlara dönüştürür.
 * Validation hatalarında field-specific mesajları birleştirir.
 * @param {Error} error - Axios error object
 * @param {string} fallback - Varsayılan hata mesajı
 * @returns {string} Kullanıcıya gösterilecek hata mesajı
 */
export function parseApiError(error, fallback = 'Bir hata oluştu') {
  const response = error.response?.data;
  
  if (!response) {
    return fallback;
  }

  // Eğer validation hataları varsa, bunları listele
  if (response.errors && Object.keys(response.errors).length > 0) {
    const errorMessages = Object.values(response.errors);
    return errorMessages.join(', ');
  }

  // Sadece message varsa onu döndür
  if (response.message) {
    return response.message;
  }

  return fallback;
}
