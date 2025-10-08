/**
 * Main application entry point
 */

// All components are included via script tags in HTML

/**
 * Application class
 */
class App {
  /**
   * Initialize application
   */
  constructor() {
    this.reviewForm = null;
    this.init();
  }

  /**
   * Initialize application components
   */
  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.initComponents());
    } else {
      this.initComponents();
    }
  }

  /**
   * Initialize all components
   */
  initComponents() {
    try {
      // Initialize review form
      const reviewFormElement = document.getElementById('reviewForm');
      if (reviewFormElement) {
        this.reviewForm = new ReviewForm(reviewFormElement);
        console.log('Review form initialized');
      }

      // Initialize any additional components here
      this.initStarRatings();
      this.initFileUploads();
      this.initPhoneMasks();

      console.log('Application initialized successfully');

    } catch (error) {
      console.error('Error initializing application:', error);
    }
  }

  /**
   * Initialize standalone star ratings
   */
  initStarRatings() {
    const starRatingContainers = document.querySelectorAll('.star-rating:not(#starRating)');
    starRatingContainers.forEach(container => {
      if (!container.hasAttribute('data-initialized')) {
        new StarRating(container);
        container.setAttribute('data-initialized', 'true');
      }
    });
  }

  /**
   * Initialize standalone file uploads
   */
  initFileUploads() {
    const fileUploadContainers = document.querySelectorAll('.file-upload:not([data-initialized])');
    fileUploadContainers.forEach(container => {
      new FileUpload(container);
      container.setAttribute('data-initialized', 'true');
    });
  }

  /**
   * Initialize standalone phone masks
   */
  initPhoneMasks() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]:not([data-initialized])');
    phoneInputs.forEach(input => {
      PhoneMask.init(input);
      input.setAttribute('data-initialized', 'true');
    });
  }

  /**
   * Get review form instance
   * @returns {ReviewForm|null} - Review form instance
   */
  getReviewForm() {
    return this.reviewForm;
  }

  /**
   * Reset application
   */
  reset() {
    if (this.reviewForm) {
      this.reviewForm.reset();
    }
  }

  /**
   * Destroy application
   */
  destroy() {
    if (this.reviewForm) {
      this.reviewForm.destroy();
    }
  }
}

// Initialize application
const app = new App();

// Make app globally available for debugging
window.app = app;

// Make App globally available
window.App = App;
