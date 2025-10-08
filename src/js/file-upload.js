/**
 * File upload component class
 */
class FileUpload {
    /**
     * Initialize file upload
     * @param {HTMLElement} container - File upload container
     */
    constructor(container) {
        this.container = container;
        this.input = container.querySelector('.file-upload__input');
        this.dropzone = container.querySelector('.file-upload__dropzone');
        this.preview = container.querySelector('.file-upload__preview');
        this.files = [];
        this.maxFiles = 5; // Maximum number of files

        this.init();
    }

    /**
     * Initialize event listeners
     */
    init() {
        if (!this.container || !this.input || !this.dropzone) return;

        // File input change event
        this.input.addEventListener('change', (e) => this.handleFileSelect(e));

        // Dropzone events
        this.dropzone.addEventListener('click', () => this.input.click());
        this.dropzone.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.dropzone.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.dropzone.addEventListener('drop', (e) => this.handleDrop(e));

        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            this.dropzone.addEventListener(eventName, this.preventDefaults, false);
            document.body.addEventListener(eventName, this.preventDefaults, false);
        });
    }

    /**
     * Prevent default drag behaviors
     * @param {Event} e - Event
     */
    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    /**
     * Handle file input change
     * @param {Event} event - Change event
     */
    handleFileSelect(event) {
        const files = Array.from(event.target.files);
        this.processFiles(files);
    }

    /**
     * Handle drag over
     * @param {Event} event - Drag over event
     */
    handleDragOver(event) {
        this.dropzone.classList.add('file-upload__dropzone--active');
    }

    /**
     * Handle drag leave
     * @param {Event} event - Drag leave event
     */
    handleDragLeave(event) {
        this.dropzone.classList.remove('file-upload__dropzone--active');
    }

    /**
     * Handle file drop
     * @param {Event} event - Drop event
     */
    handleDrop(event) {
        this.dropzone.classList.remove('file-upload__dropzone--active');

        const files = Array.from(event.dataTransfer.files);
        this.processFiles(files);
    }

    /**
     * Process uploaded files
     * @param {Array} files - Array of files
     */
    processFiles(files) {
        // Clear previous errors
        Validation.clearFieldError(this.input);

        // Validate files
        const validation = Validation.validateFiles(files);
        if (!validation.isValid) {
            Validation.showFieldError(this.input, validation.error);
            return;
        }

        // Check file count limit
        if (this.files.length + files.length > this.maxFiles) {
            Validation.showFieldError(this.input, `Максимальное количество файлов: ${this.maxFiles}`);
            return;
        }

        // Add files to collection
        this.files.push(...files);

        // Update preview
        this.updatePreview();

        // Update input value (for form submission)
        this.updateInputValue();
    }

    /**
     * Update file preview
     */
    updatePreview() {
        if (!this.preview) return;

        this.preview.innerHTML = '';

        this.files.forEach((file, index) => {
            const previewItem = this.createPreviewItem(file, index);
            this.preview.appendChild(previewItem);
        });
    }

    /**
     * Create preview item for file
     * @param {File} file - File object
     * @param {number} index - File index
     * @returns {HTMLElement} - Preview item element
     */
    createPreviewItem(file, index) {
        const previewItem = document.createElement('div');
        previewItem.className = 'file-upload__preview-item';

        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.className = 'file-upload__preview-image';
            img.alt = file.name;

            const reader = new FileReader();
            reader.onload = (e) => {
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);

            previewItem.appendChild(img);
        } else {
            const icon = document.createElement('div');
            icon.className = 'file-upload__preview-icon';
            icon.innerHTML = '📄';
            previewItem.appendChild(icon);
        }

        // Add remove button
        const removeBtn = document.createElement('button');
        removeBtn.className = 'file-upload__preview-remove';
        removeBtn.innerHTML = '×';
        removeBtn.addEventListener('click', () => this.removeFile(index));
        previewItem.appendChild(removeBtn);

        return previewItem;
    }

    /**
     * Remove file from collection
     * @param {number} index - File index
     */
    removeFile(index) {
        this.files.splice(index, 1);
        this.updatePreview();
        this.updateInputValue();
    }

    /**
     * Update input value for form submission
     */
    updateInputValue() {
        // Create new FileList-like object
        const dt = new DataTransfer();
        this.files.forEach(file => dt.items.add(file));
        this.input.files = dt.files;
    }

    /**
     * Get files
     * @returns {Array} - Array of files
     */
    getFiles() {
        return this.files;
    }

    /**
     * Clear all files
     */
    clear() {
        this.files = [];
        this.updatePreview();
        this.updateInputValue();
        this.input.value = '';
    }

    /**
     * Validate current files
     * @returns {Object} - Validation result
     */
    validate() {
        return Validation.validateFiles(this.files);
    }

    /**
     * Set enabled state
     * @param {boolean} enabled - Enabled state
     */
    setEnabled(enabled) {
        this.input.disabled = !enabled;

        if (enabled) {
            this.dropzone.classList.remove('file-upload__dropzone--disabled');
        } else {
            this.dropzone.classList.add('file-upload__dropzone--disabled');
        }
    }

    /**
     * Destroy file upload
     */
    destroy() {
        // Remove event listeners
        this.input.removeEventListener('change', (e) => this.handleFileSelect(e));
        this.dropzone.removeEventListener('click', () => this.input.click());
        this.dropzone.removeEventListener('dragover', (e) => this.handleDragOver(e));
        this.dropzone.removeEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.dropzone.removeEventListener('drop', (e) => this.handleDrop(e));

        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            this.dropzone.removeEventListener(eventName, this.preventDefaults, false);
            document.body.removeEventListener(eventName, this.preventDefaults, false);
        });
    }
}
