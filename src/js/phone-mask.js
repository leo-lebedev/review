/**
 * Phone mask utility class
 */
class PhoneMask {
  /**
   * Apply phone mask to input
   * @param {HTMLInputElement} input - Input element
   */
  static apply(input) {
    if (!input) return;

    // Remove all non-digit characters
    let value = input.value.replace(/\D/g, '');

    // Apply mask
    if (value.length === 0) {
      input.value = '';
    } else if (value.length <= 1) {
      input.value = '+7';
    } else if (value.length <= 4) {
      input.value = `+7 (${value.slice(1)}`;
    } else if (value.length <= 7) {
      input.value = `+7 (${value.slice(1, 4)}) ${value.slice(4)}`;
    } else if (value.length <= 9) {
      input.value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7)}`;
    } else {
      input.value = `+7 (${value.slice(1, 4)}) ${value.slice(4, 7)}-${value.slice(7, 9)}-${value.slice(9, 11)}`;
    }

    // Set cursor position
    this.setCursorPosition(input);
  }

  /**
   * Set cursor position after last digit
   * @param {HTMLInputElement} input - Input element
   */
  static setCursorPosition(input) {
    const value = input.value;
    let cursorPos = value.length;

    // Find last digit position
    for (let i = value.length - 1; i >= 0; i--) {
      if (/\d/.test(value[i])) {
        cursorPos = i + 1;
        break;
      }
    }

    // Set cursor position
    input.setSelectionRange(cursorPos, cursorPos);
  }

  /**
   * Handle input event
   * @param {Event} event - Input event
   */
  static handleInput(event) {
    const input = event.target;
    this.apply(input);
  }

  /**
   * Handle keydown event (prevent deletion of mask characters)
   * @param {Event} event - Keydown event
   */
  static handleKeydown(event) {
    const input = event.target;
    const cursorPos = input.selectionStart;
    const value = input.value;

    // Allow navigation keys
    if ([8, 9, 27, 46, 37, 38, 39, 40].includes(event.keyCode)) {
      return;
    }

    // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
    if ((event.ctrlKey || event.metaKey) && [65, 67, 86, 88].includes(event.keyCode)) {
      return;
    }

    // If trying to type over mask characters, move cursor
    if (cursorPos < value.length && !/\d/.test(value[cursorPos])) {
      event.preventDefault();
      input.setSelectionRange(cursorPos + 1, cursorPos + 1);
    }
  }

  /**
   * Handle paste event
   * @param {Event} event - Paste event
   */
  static handlePaste(event) {
    event.preventDefault();
    const pastedData = (event.clipboardData || window.clipboardData).getData('text');
    const input = event.target;
    
    // Remove all non-digit characters
    const digits = pastedData.replace(/\D/g, '');
    
    // Set value and apply mask
    input.value = digits;
    this.apply(input);
  }

  /**
   * Initialize phone mask for input
   * @param {HTMLInputElement} input - Input element
   */
  static init(input) {
    if (!input) return;

    // Add event listeners
    input.addEventListener('input', this.handleInput.bind(this));
    input.addEventListener('keydown', this.handleKeydown.bind(this));
    input.addEventListener('paste', this.handlePaste.bind(this));

    // Apply initial mask if value exists
    if (input.value) {
      this.apply(input);
    }
  }

  /**
   * Destroy phone mask for input
   * @param {HTMLInputElement} input - Input element
   */
  static destroy(input) {
    if (!input) return;

    // Remove event listeners
    input.removeEventListener('input', this.handleInput.bind(this));
    input.removeEventListener('keydown', this.handleKeydown.bind(this));
    input.removeEventListener('paste', this.handlePaste.bind(this));
  }
}
