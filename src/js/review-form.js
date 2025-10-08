/**
 * Review form component class
 */
class ReviewForm {
  /**
   * Initialize review form
   * @param {HTMLElement} form - Form element
   */
  constructor(form) {
    this.form = form;
    this.container = form.closest('.review-form');
    this.nameInput = form.querySelector('#userName');
    this.emailInput = form.querySelector('#userEmail');
    this.phoneInput = form.querySelector('#userPhone');
    this.ratingInputs = form.querySelectorAll('input[name="rating"]');
    this.commentInput = form.querySelector('#userComment');
    this.filesInput = form.querySelector('#userFiles');
    this.submitBtn = form.querySelector('.review-form__submit');
    
    this.starRating = null;
    this.fileUpload = null;
    this.isSubmitting = false;
    
    this.init();
  }

  /**
   * Initialize form
   */
  init() {
    if (!this.form) return;

    // Initialize phone mask
    if (this.phoneInput) {
      PhoneMask.init(this.phoneInput);
    }

    // Initialize star rating
    const starRatingContainer = this.form.querySelector('#starRating');
    if (starRatingContainer) {
      this.starRating = new StarRating(starRatingContainer);
    }

    // Initialize file upload
    const fileUploadContainer = this.form.querySelector('.file-upload');
    if (fileUploadContainer) {
      this.fileUpload = new FileUpload(fileUploadContainer);
    }

    // Add event listeners
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    this.form.addEventListener('input', (e) => this.handleInput(e));
    this.form.addEventListener('change', (e) => this.handleChange(e));
  }

  /**
   * Handle form submission
   * @param {Event} event - Submit event
   */
  async handleSubmit(event) {
    event.preventDefault();
    
    if (this.isSubmitting) return;

    // Clear previous errors
    Validation.clearFormError(this.form);
    this.clearAllFieldErrors();

    // Validate form
    const isValid = this.validateForm();
    if (!isValid) {
      Validation.showFormError(this.form, 'Пожалуйста, исправьте ошибки в форме');
      return;
    }

    // Start submission
    this.setSubmitting(true);

    try {
      // Simulate form submission (replace with actual API call)
      await this.submitForm();
      
      // Show success message
      this.showSuccessMessage();
      
    } catch (error) {
      console.error('Form submission error:', error);
      Validation.showFormError(this.form, 'Произошла ошибка при отправке формы. Попробуйте еще раз.');
    } finally {
      this.setSubmitting(false);
    }
  }

  /**
   * Handle input events for real-time validation
   * @param {Event} event - Input event
   */
  handleInput(event) {
    const field = event.target;
    
    // Clear field error on input
    Validation.clearFieldError(field);
    
    // Validate specific field types
    if (field === this.emailInput) {
      this.validateEmail();
    } else if (field === this.phoneInput) {
      this.validatePhone();
    } else if (field === this.nameInput) {
      this.validateName();
    } else if (field === this.commentInput) {
      this.validateComment();
    }
  }

  /**
   * Handle change events
   * @param {Event} event - Change event
   */
  handleChange(event) {
    const field = event.target;
    
    if (field.name === 'rating') {
      this.validateRating();
    }
  }

  /**
   * Validate entire form
   * @returns {boolean} - True if valid
   */
  validateForm() {
    let isValid = true;

    // Validate required fields
    if (!this.validateName()) isValid = false;
    if (!this.validateEmail()) isValid = false;
    if (!this.validatePhone()) isValid = false;
    if (!this.validateRating()) isValid = false;
    if (!this.validateComment()) isValid = false;

    // Validate files
    if (this.fileUpload) {
      const fileValidation = this.fileUpload.validate();
      if (!fileValidation.isValid) {
        Validation.showFieldError(this.filesInput, fileValidation.error);
        isValid = false;
      }
    }

    return isValid;
  }

  /**
   * Validate name field
   * @returns {boolean} - True if valid
   */
  validateName() {
    if (!this.nameInput) return true;
    
    const isValid = Validation.validateRequired(this.nameInput.value);
    if (!isValid) {
      Validation.showFieldError(this.nameInput, 'Поле обязательно для заполнения');
    }
    return isValid;
  }

  /**
   * Validate email field
   * @returns {boolean} - True if valid
   */
  validateEmail() {
    if (!this.emailInput) return true;
    
    const isValid = Validation.validateEmail(this.emailInput.value);
    if (!isValid) {
      Validation.showFieldError(this.emailInput, 'Введите корректный email адрес');
    }
    return isValid;
  }

  /**
   * Validate phone field
   * @returns {boolean} - True if valid
   */
  validatePhone() {
    if (!this.phoneInput) return true;
    
    const isValid = Validation.validatePhone(this.phoneInput.value);
    if (!isValid) {
      Validation.showFieldError(this.phoneInput, 'Введите корректный номер телефона');
    }
    return isValid;
  }

  /**
   * Validate rating field
   * @returns {boolean} - True if valid
   */
  validateRating() {
    const checkedRating = this.form.querySelector('input[name="rating"]:checked');
    const isValid = checkedRating && Validation.validateRating(checkedRating.value);
    
    if (!isValid) {
      const ratingContainer = this.form.querySelector('.review-form__rating');
      if (ratingContainer) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'input-group__error';
        errorDiv.textContent = 'Выберите оценку';
        errorDiv.style.display = 'block';
        errorDiv.style.marginTop = '8px';
        
        // Remove existing error
        const existingError = ratingContainer.querySelector('.input-group__error');
        if (existingError) {
          existingError.remove();
        }
        
        ratingContainer.appendChild(errorDiv);
      }
    } else {
      const existingError = this.form.querySelector('.review-form__rating .input-group__error');
      if (existingError) {
        existingError.remove();
      }
    }
    
    return isValid;
  }

  /**
   * Validate comment field
   * @returns {boolean} - True if valid
   */
  validateComment() {
    if (!this.commentInput) return true;
    
    const isValid = Validation.validateRequired(this.commentInput.value);
    if (!isValid) {
      Validation.showFieldError(this.commentInput, 'Поле обязательно для заполнения');
    }
    return isValid;
  }

  /**
   * Clear all field errors
   */
  clearAllFieldErrors() {
    const fields = [
      this.nameInput,
      this.emailInput,
      this.phoneInput,
      this.commentInput,
      this.filesInput
    ];

    fields.forEach(field => {
      if (field) {
        Validation.clearFieldError(field);
      }
    });

    // Clear rating error
    const ratingError = this.form.querySelector('.review-form__rating .input-group__error');
    if (ratingError) {
      ratingError.remove();
    }
  }

  /**
   * Set submitting state
   * @param {boolean} submitting - Submitting state
   */
  setSubmitting(submitting) {
    this.isSubmitting = submitting;
    
    if (submitting) {
      if (this.container) {
        this.container.classList.add('review-form--loading');
      }
      this.submitBtn.disabled = true;
    } else {
      if (this.container) {
        this.container.classList.remove('review-form--loading');
      }
      this.submitBtn.disabled = false;
    }
  }

  /**
   * Submit form data
   * @returns {Promise} - Submission promise
   */
  async submitForm() {
    const formData = new FormData();
    
    // Add form fields
    formData.append('name', this.nameInput.value.trim());
    formData.append('email', this.emailInput.value.trim());
    formData.append('phone', this.phoneInput.value.trim());
    
    const checkedRating = this.form.querySelector('input[name="rating"]:checked');
    if (checkedRating) {
      formData.append('rating', checkedRating.value);
    }
    
    formData.append('comment', this.commentInput.value.trim());
    
    // Add files
    if (this.fileUpload && this.fileUpload.getFiles().length > 0) {
      this.fileUpload.getFiles().forEach(file => {
        formData.append('files[]', file);
      });
    }

    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure
        if (Math.random() > 0.1) { // 90% success rate
          resolve({ success: true, message: 'Отзыв успешно отправлен' });
        } else {
          reject(new Error('Server error'));
        }
      }, 2000);
    });
  }

  /**
   * Show success message
   */
  showSuccessMessage() {
    if (this.container) {
      this.container.classList.add('review-form--success');
      
      // Scroll to success message
      const successMessage = this.container.querySelector('.review-form__success');
      if (successMessage) {
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  /**
   * Reset form
   */
  reset() {
    this.form.reset();
    this.clearAllFieldErrors();
    Validation.clearFormError(this.form);
    
    if (this.container) {
      this.container.classList.remove('review-form--success', 'review-form--loading', 'review-form--error');
    }
    
    if (this.starRating) {
      this.starRating.reset();
    }
    
    if (this.fileUpload) {
      this.fileUpload.clear();
    }
    
    this.setSubmitting(false);
  }

  /**
   * Destroy form
   */
  destroy() {
    if (this.phoneInput) {
      PhoneMask.destroy(this.phoneInput);
    }
    
    if (this.starRating) {
      this.starRating.destroy();
    }
    
    if (this.fileUpload) {
      this.fileUpload.destroy();
    }
    
    this.form.removeEventListener('submit', (e) => this.handleSubmit(e));
    this.form.removeEventListener('input', (e) => this.handleInput(e));
    this.form.removeEventListener('change', (e) => this.handleChange(e));
  }
}
