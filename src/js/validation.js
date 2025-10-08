/**
 * Validation utility class for form validation
 */
class Validation {
  /**
   * Email validation regex
   */
  static emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  /**
   * Phone validation regex (Russian format)
   * Matches: +7 (XXX) XXX-XX-XX
   */
  static phoneRegex = /^\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}$/;

  /**
   * Allowed file types
   */
  static allowedFileTypes = ['image/jpeg', 'image/png', 'image/jpg'];

  /**
   * Maximum file size in bytes (10MB)
   */
  static maxFileSize = 10 * 1024 * 1024;

  /**
   * Validate email address
   * @param {string} email - Email to validate
   * @returns {boolean} - True if valid
   */
  static validateEmail(email) {
    if (!email || email.trim() === '') {
      return true; // Email is optional
    }
    return this.emailRegex.test(email.trim());
  }

  /**
   * Validate phone number
   * @param {string} phone - Phone to validate
   * @returns {boolean} - True if valid
   */
  static validatePhone(phone) {
    if (!phone || phone.trim() === '') {
      return true; // Phone is optional
    }
    return this.phoneRegex.test(phone.trim());
  }

  /**
   * Validate required field
   * @param {string} value - Value to validate
   * @returns {boolean} - True if valid
   */
  static validateRequired(value) {
    return value && value.trim() !== '';
  }

  /**
   * Validate file
   * @param {File} file - File to validate
   * @returns {Object} - Validation result with isValid and error message
   */
  static validateFile(file) {
    if (!file) {
      return { isValid: true, error: '' }; // File is optional
    }

    // Check file type
    if (!this.allowedFileTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Разрешенные форматы: JPEG, PNG'
      };
    }

    // Check file size
    if (file.size > this.maxFileSize) {
      return {
        isValid: false,
        error: 'Максимальный размер файла: 10 МБ'
      };
    }

    return { isValid: true, error: '' };
  }

  /**
   * Validate multiple files
   * @param {FileList} files - Files to validate
   * @returns {Object} - Validation result with isValid and error message
   */
  static validateFiles(files) {
    if (!files || files.length === 0) {
      return { isValid: true, error: '' }; // Files are optional
    }

    for (let i = 0; i < files.length; i++) {
      const fileValidation = this.validateFile(files[i]);
      if (!fileValidation.isValid) {
        return fileValidation;
      }
    }

    return { isValid: true, error: '' };
  }

  /**
   * Validate star rating
   * @param {string} rating - Rating value
   * @returns {boolean} - True if valid
   */
  static validateRating(rating) {
    return rating && !isNaN(rating) && parseInt(rating) >= 1 && parseInt(rating) <= 5;
  }

  /**
   * Show field error
   * @param {HTMLElement} field - Field element
   * @param {string} message - Error message
   */
  static showFieldError(field, message) {
    const fieldGroup = field.closest('.input-group, .textarea-group, .file-upload');
    if (!fieldGroup) return;

    const errorElement = fieldGroup.querySelector('.input-group__error, .textarea-group__error, .file-upload__error');
    
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
    }

    field.classList.add('input--error', 'textarea--error');
    fieldGroup.classList.add('file-upload--error');
  }

  /**
   * Clear field error
   * @param {HTMLElement} field - Field element
   */
  static clearFieldError(field) {
    const fieldGroup = field.closest('.input-group, .textarea-group, .file-upload');
    if (!fieldGroup) return;

    const errorElement = fieldGroup.querySelector('.input-group__error, .textarea-group__error, .file-upload__error');
    
    if (errorElement) {
      errorElement.style.display = 'none';
    }

    field.classList.remove('input--error', 'textarea--error');
    fieldGroup.classList.remove('file-upload--error');
  }

  /**
   * Show form error
   * @param {HTMLElement} form - Form element
   * @param {string} message - Error message
   */
  static showFormError(form, message) {
    const errorElement = form.querySelector('.review-form__error');
    if (errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
    }
    form.classList.add('review-form--error');
  }

  /**
   * Clear form error
   * @param {HTMLElement} form - Form element
   */
  static clearFormError(form) {
    const errorElement = form.querySelector('.review-form__error');
    if (errorElement) {
      errorElement.style.display = 'none';
    }
    form.classList.remove('review-form--error');
  }
}
