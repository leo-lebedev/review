/**
 * Star rating component class
 */
class StarRating {
  /**
   * Initialize star rating
   * @param {HTMLElement} container - Star rating container
   */
  constructor(container) {
    this.container = container;
    this.inputs = container.querySelectorAll('.star-rating__input');
    this.labels = container.querySelectorAll('.star-rating__label');
    this.currentRating = 0;
    
    this.init();
  }

  /**
   * Initialize event listeners
   */
  init() {
    if (!this.container || !this.inputs.length) return;

    // Add event listeners to labels
    this.labels.forEach((label, index) => {
      label.addEventListener('click', () => this.handleClick(index + 1));
      label.addEventListener('mouseenter', () => this.handleMouseEnter(index + 1));
    });

    // Add event listener to container for mouse leave
    this.container.addEventListener('mouseleave', () => this.handleMouseLeave());

    // Add event listeners to inputs for change
    this.inputs.forEach((input) => {
      input.addEventListener('change', (e) => this.handleChange(e));
    });

    // Initialize with default rating if any input is checked
    const checkedInput = this.container.querySelector('.star-rating__input:checked');
    if (checkedInput) {
      this.currentRating = parseInt(checkedInput.value);
      this.updateDisplay();
    }
  }

  /**
   * Handle label click
   * @param {number} rating - Rating value
   */
  handleClick(rating) {
    this.currentRating = rating;
    this.updateDisplay();
    
    // Trigger change event
    const input = this.container.querySelector(`input[value="${rating}"]`);
    if (input) {
      input.checked = true;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  /**
   * Handle mouse enter on label
   * @param {number} rating - Rating value
   */
  handleMouseEnter(rating) {
    this.highlightStars(rating);
  }

  /**
   * Handle mouse leave from container
   */
  handleMouseLeave() {
    this.updateDisplay();
  }

  /**
   * Handle input change
   * @param {Event} event - Change event
   */
  handleChange(event) {
    this.currentRating = parseInt(event.target.value);
    this.updateDisplay();
  }

  /**
   * Update star display based on current rating
   */
  updateDisplay() {
    this.labels.forEach((label, index) => {
      const starIcon = label.querySelector('.star-rating__icon');
      if (starIcon) {
        if (index < this.currentRating) {
          starIcon.style.fill = '#ffd700'; // Active star color
        } else {
          starIcon.style.fill = '#e0e0e0'; // Inactive star color
        }
      }
    });
  }

  /**
   * Highlight stars on hover
   * @param {number} rating - Rating value
   */
  highlightStars(rating) {
    this.labels.forEach((label, index) => {
      const starIcon = label.querySelector('.star-rating__icon');
      if (starIcon) {
        if (index < rating) {
          starIcon.style.fill = '#ffd700'; // Active star color
        } else {
          starIcon.style.fill = '#e0e0e0'; // Inactive star color
        }
      }
    });
  }

  /**
   * Get current rating value
   * @returns {number} - Current rating
   */
  getRating() {
    return this.currentRating;
  }

  /**
   * Set rating value
   * @param {number} rating - Rating value
   */
  setRating(rating) {
    if (rating >= 1 && rating <= 5) {
      this.currentRating = rating;
      const input = this.container.querySelector(`input[value="${rating}"]`);
      if (input) {
        input.checked = true;
      }
      this.updateDisplay();
    }
  }

  /**
   * Reset rating
   */
  reset() {
    this.currentRating = 0;
    this.inputs.forEach(input => input.checked = false);
    this.updateDisplay();
  }

  /**
   * Enable/disable rating
   * @param {boolean} enabled - Enable state
   */
  setEnabled(enabled) {
    this.inputs.forEach(input => {
      input.disabled = !enabled;
    });
    
    if (enabled) {
      this.container.classList.remove('star-rating--disabled');
    } else {
      this.container.classList.add('star-rating--disabled');
    }
  }

  /**
   * Destroy star rating
   */
  destroy() {
    this.labels.forEach((label, index) => {
      label.removeEventListener('click', () => this.handleClick(index + 1));
      label.removeEventListener('mouseenter', () => this.handleMouseEnter(index + 1));
    });

    this.container.removeEventListener('mouseleave', () => this.handleMouseLeave());

    this.inputs.forEach((input) => {
      input.removeEventListener('change', (e) => this.handleChange(e));
    });
  }
}
