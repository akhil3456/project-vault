/* ============================================
   ProjectVault - Student Project Repository
   Main JavaScript File
   ============================================ */

// ============================================
// Theme Management (Dark/Light Mode Toggle)
// ============================================

/**
 * Initialize theme toggle functionality
 * Loads saved theme preference from LocalStorage and sets up toggle button
 */
function initializeTheme() {
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    
    // Get saved theme or default to light
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // Update icon based on current theme
    if (savedTheme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
    
    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Update theme
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            
            // Update icon
            themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        });
    }
}

// ============================================
// Navigation Menu Toggle (Mobile)
// ============================================

/**
 * Initialize mobile navigation menu toggle
 */
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const isExpanded = navMenu.classList.contains('active');
            navToggle.setAttribute('aria-expanded', isExpanded);
        });
    
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

// ============================================
// LocalStorage Operations for Projects
// ============================================

/**
 * Get all projects from LocalStorage
 * @returns {Array} Array of project objects
 */
function getAllProjects() {
    const projects = localStorage.getItem('projects');
    return projects ? JSON.parse(projects) : [];
}

/**
 * Initialize demo project if no projects exist
 * Adds a sample project for demonstration purposes
 */
function initializeDemoProject() {
    const projects = getAllProjects();
    
    // Only add demo project if no projects exist
    if (projects.length === 0) {
        const demoProject = {
            id: 'project_demo_001',
            studentName: 'Alex Johnson',
            projectTitle: 'Task Manager Web App',
            department: 'Computer Science, 3rd Year',
            technologies: 'HTML, CSS, JavaScript, LocalStorage',
            description: 'A fully functional task management web application that helps users organize their daily tasks. Features include adding new tasks, marking tasks as complete, deleting tasks, and filtering tasks by status. The app uses LocalStorage to persist data across browser sessions. Built with vanilla JavaScript to demonstrate core web development skills including DOM manipulation, event handling, and data persistence.',
            link: 'https://github.com/alexjohnson/task-manager',
            dateSubmitted: new Date().toISOString()
        };
        
        projects.push(demoProject);
        localStorage.setItem('projects', JSON.stringify(projects));
    }
}

/**
 * Save a project to LocalStorage
 * @param {Object} project - Project object to save
 * @returns {string} Generated project ID
 */
function saveProject(project) {
    const projects = getAllProjects();
    const projectId = 'project_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    
    const newProject = {
        id: projectId,
        studentName: project.studentName.trim(),
        projectTitle: project.projectTitle.trim(),
        department: project.department.trim(),
        technologies: project.technologies.trim(),
        description: project.description.trim(),
        link: project.link ? project.link.trim() : '',
        dateSubmitted: new Date().toISOString()
    };
    
    projects.push(newProject);
    localStorage.setItem('projects', JSON.stringify(projects));
    
    return projectId;
}

/**
 * Get a project by ID
 * @param {string} projectId - ID of the project to retrieve
 * @returns {Object|null} Project object or null if not found
 */
function getProjectById(projectId) {
    const projects = getAllProjects();
    return projects.find(project => project.id === projectId) || null;
}

/**
 * Delete a project from LocalStorage
 * @param {string} projectId - ID of the project to delete
 * @returns {boolean} True if deleted, false if not found
 */
function deleteProject(projectId) {
    const projects = getAllProjects();
    const filteredProjects = projects.filter(project => project.id !== projectId);
    
    if (filteredProjects.length < projects.length) {
        localStorage.setItem('projects', JSON.stringify(filteredProjects));
        return true;
    }
    return false;
}

// ============================================
// Project Card Display Functions
// ============================================

/**
 * Create a project card element
 * @param {Object} project - Project object
 * @returns {HTMLElement} Project card element
 */
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.setAttribute('data-project-id', project.id);
    
    // Parse technologies (comma-separated string)
    const technologies = project.technologies.split(',').map(tech => tech.trim()).filter(tech => tech);
    const techTags = technologies.map(tech => 
        `<span class="tech-tag">${escapeHtml(tech)}</span>`
    ).join('');
    
    // Truncate description for card view
    const shortDescription = project.description.length > 150 
        ? project.description.substring(0, 150) + '...' 
        : project.description;
    
    card.innerHTML = `
        <div class="project-card-header">
            <h3 class="project-title">${escapeHtml(project.projectTitle)}</h3>
            <p class="project-student">By ${escapeHtml(project.studentName)}</p>
            <p class="project-student">${escapeHtml(project.department)}</p>
        </div>
        <div class="project-tech">
            ${techTags}
        </div>
        <p class="project-description">${escapeHtml(shortDescription)}</p>
        <div class="project-actions">
            <a href="details.html?id=${project.id}" class="btn-view">View Details</a>
        </div>
    `;
    
    return card;
}

/**
 * Display all projects in a container
 * @param {HTMLElement} container - Container element to display projects in
 * @param {Array} projects - Array of projects to display (optional, defaults to all)
 */
function displayProjects(container, projects = null) {
    if (!container) return;
    
    const projectsToDisplay = projects || getAllProjects();
    
    // Clear container
    container.innerHTML = '';
    
    if (projectsToDisplay.length === 0) {
        container.innerHTML = `
            <div class="no-projects-message">
                <div class="empty-state">
                    <div class="empty-icon">📁</div>
                    <h3>No Projects Found</h3>
                    <p>Be the first to showcase your project!</p>
                    <a href="submit.html" class="btn btn-primary">Submit Project</a>
                </div>
            </div>
        `;
        return;
    }
    
    // Display projects
    projectsToDisplay.forEach(project => {
        const card = createProjectCard(project);
        container.appendChild(card);
    });
}

/**
 * Display all projects on gallery page
 */
function displayAllProjects() {
    const container = document.getElementById('projectsGrid');
    const projects = getAllProjects();
    
    displayProjects(container, projects);
    
    // Update project count
    const countElement = document.getElementById('projectCount');
    if (countElement) {
        countElement.textContent = projects.length;
    }
}

/**
 * Display recent projects on home page (limit to 6)
 */
function displayRecentProjects() {
    const container = document.getElementById('recentProjects');
    if (!container) return;
    
    const allProjects = getAllProjects();
    const recentProjects = allProjects.slice(-6).reverse(); // Get last 6, newest first
    
    displayProjects(container, recentProjects);
}

// ============================================
// Project Details Page
// ============================================

/**
 * Load and display project details
 */
function loadProjectDetails() {
    const container = document.getElementById('projectDetails');
    if (!container) return;
    
    // Get project ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = urlParams.get('id');
    
    if (!projectId) {
        container.innerHTML = `
            <div class="error-message">
                <h2>Project Not Found</h2>
                <p>No project ID provided. Please select a project from the gallery.</p>
                <a href="gallery.html" class="btn btn-primary">Back to Gallery</a>
            </div>
        `;
        return;
    }
    
    const project = getProjectById(projectId);
    
    if (!project) {
        container.innerHTML = `
            <div class="error-message">
                <h2>Project Not Found</h2>
                <p>The project you're looking for doesn't exist or has been removed.</p>
                <a href="gallery.html" class="btn btn-primary">Back to Gallery</a>
            </div>
        `;
        return;
    }
    
    // Parse technologies
    const technologies = project.technologies.split(',').map(tech => tech.trim()).filter(tech => tech);
    const techTags = technologies.map(tech => 
        `<span class="tech-tag">${escapeHtml(tech)}</span>`
    ).join('');
    
    // Format date
    const date = new Date(project.dateSubmitted);
    const formattedDate = date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    container.innerHTML = `
        <div class="detail-header">
            <h1 class="detail-title">${escapeHtml(project.projectTitle)}</h1>
            <div class="detail-meta">
                <span><strong>Student:</strong> ${escapeHtml(project.studentName)}</span>
                <span><strong>Department:</strong> ${escapeHtml(project.department)}</span>
                <span><strong>Submitted:</strong> ${formattedDate}</span>
            </div>
        </div>
        
        <div class="detail-section">
            <h3>Technologies Used</h3>
            <div class="detail-tech-list">
                ${techTags}
            </div>
        </div>
        
        <div class="detail-section">
            <h3>Project Description</h3>
            <p class="detail-description">${escapeHtml(project.description).replace(/\n/g, '<br>')}</p>
        </div>
        
        ${project.link ? `
        <div class="detail-section">
            <h3>Project Links</h3>
            <a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="detail-link">
                ${project.link.includes('github.com') ? 'View on GitHub' : 'View Demo'}
            </a>
        </div>
        ` : ''}
    `;
}

// ============================================
// Project Submission Form
// ============================================

/**
 * Validate project form
 * @param {Object} formData - Form data object
 * @returns {Object} Validation result with isValid and errors
 */
function validateProjectForm(formData) {
    const errors = {};
    let isValid = true;
    
    // Validate student name
    if (!formData.studentName || formData.studentName.trim().length < 2) {
        errors.studentName = 'Please enter a valid student name (at least 2 characters)';
        isValid = false;
    }
    
    // Validate project title
    if (!formData.projectTitle || formData.projectTitle.trim().length < 3) {
        errors.projectTitle = 'Please enter a valid project title (at least 3 characters)';
        isValid = false;
    }
    
    // Validate department
    if (!formData.department || formData.department.trim().length < 2) {
        errors.department = 'Please enter your department/year';
        isValid = false;
    }
    
    // Validate technologies
    if (!formData.technologies || formData.technologies.trim().length < 2) {
        errors.technologies = 'Please enter at least one technology';
        isValid = false;
    }
    
    // Validate description
    if (!formData.description || formData.description.trim().length < 20) {
        errors.description = 'Please provide a detailed description (at least 20 characters)';
        isValid = false;
    }
    
    // Validate link (optional, but if provided, must be valid URL)
    if (formData.link && formData.link.trim()) {
        try {
            new URL(formData.link);
        } catch (e) {
            errors.link = 'Please enter a valid URL (e.g., https://github.com/username/project)';
            isValid = false;
        }
    }
    
    return { isValid, errors };
}

/**
 * Display form errors
 * @param {Object} errors - Object containing error messages
 */
function displayFormErrors(errors) {
    // Clear all previous errors
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    // Display new errors
    Object.keys(errors).forEach(fieldName => {
        const errorElement = document.getElementById(fieldName + 'Error');
        if (errorElement) {
            errorElement.textContent = errors[fieldName];
        }
    });
}

/**
 * Initialize project submission form
 */
function initializeProjectForm() {
    const form = document.getElementById('projectForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            studentName: document.getElementById('studentName').value,
            projectTitle: document.getElementById('projectTitle').value,
            department: document.getElementById('department').value,
            technologies: document.getElementById('technologies').value,
            description: document.getElementById('description').value,
            link: document.getElementById('link').value
        };
        
        // Validate form
        const validation = validateProjectForm(formData);
        
        if (!validation.isValid) {
            displayFormErrors(validation.errors);
            return;
        }
        
        // Clear errors
        displayFormErrors({});
        
        // Save project
        const projectId = saveProject(formData);
        
        // Show success message
        const successMessage = document.getElementById('successMessage');
        const formContainer = form.closest('.form-container');
        
        if (successMessage) {
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        // Reset form
        form.reset();
    });
    
    // Real-time validation on input
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            const fieldName = input.name;
            const formData = {
                [fieldName]: input.value
            };
            
            // Create full form data for validation
            const fullFormData = {
                studentName: document.getElementById('studentName').value,
                projectTitle: document.getElementById('projectTitle').value,
                department: document.getElementById('department').value,
                technologies: document.getElementById('technologies').value,
                description: document.getElementById('description').value,
                link: document.getElementById('link').value
            };
            
            const validation = validateProjectForm(fullFormData);
            if (validation.errors[fieldName]) {
                const errorElement = document.getElementById(fieldName + 'Error');
                if (errorElement) {
                    errorElement.textContent = validation.errors[fieldName];
                }
            } else {
                const errorElement = document.getElementById(fieldName + 'Error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            }
        });
    });
}

// ============================================
// Contact Form
// ============================================

/**
 * Validate contact form
 * @param {Object} formData - Form data object
 * @returns {Object} Validation result with isValid and errors
 */
function validateContactForm(formData) {
    const errors = {};
    let isValid = true;
    
    // Validate name
    if (!formData.contactName || formData.contactName.trim().length < 2) {
        errors.contactName = 'Please enter your name (at least 2 characters)';
        isValid = false;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.contactEmail || !emailRegex.test(formData.contactEmail)) {
        errors.contactEmail = 'Please enter a valid email address';
        isValid = false;
    }
    
    // Validate subject
    if (!formData.contactSubject || formData.contactSubject.trim().length < 3) {
        errors.contactSubject = 'Please enter a subject (at least 3 characters)';
        isValid = false;
    }
    
    // Validate message
    if (!formData.contactMessage || formData.contactMessage.trim().length < 10) {
        errors.contactMessage = 'Please enter a message (at least 10 characters)';
        isValid = false;
    }
    
    return { isValid, errors };
}

/**
 * Initialize contact form
 */
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            contactName: document.getElementById('contactName').value,
            contactEmail: document.getElementById('contactEmail').value,
            contactSubject: document.getElementById('contactSubject').value,
            contactMessage: document.getElementById('contactMessage').value
        };
        
        // Validate form
        const validation = validateContactForm(formData);
        
        if (!validation.isValid) {
            displayFormErrors(validation.errors);
            return;
        }
        
        // Clear errors
        displayFormErrors({});
        
        // Note: In a real application, this would send data to a server
        // For this demo, we'll just show a success message
        console.log('Contact form submitted:', formData);
        
        // Show success message
        const successMessage = document.getElementById('contactSuccessMessage');
        
        if (successMessage) {
            form.style.display = 'none';
            successMessage.style.display = 'block';
            
            // Scroll to success message
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        // Reset form
        form.reset();
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            const fieldName = input.name;
            const formData = {
                contactName: document.getElementById('contactName').value,
                contactEmail: document.getElementById('contactEmail').value,
                contactSubject: document.getElementById('contactSubject').value,
                contactMessage: document.getElementById('contactMessage').value
            };
            
            const validation = validateContactForm(formData);
            if (validation.errors[fieldName]) {
                const errorElement = document.getElementById(fieldName + 'Error');
                if (errorElement) {
                    errorElement.textContent = validation.errors[fieldName];
                }
            } else {
                const errorElement = document.getElementById(fieldName + 'Error');
                if (errorElement) {
                    errorElement.textContent = '';
                }
            }
        });
    });
}

// ============================================
// Search and Filter Functionality
// ============================================

/**
 * Search and filter projects
 * @param {string} searchQuery - Search query string
 * @param {string} filterTech - Technology filter
 * @returns {Array} Filtered projects
 */
function searchAndFilterProjects(searchQuery, filterTech) {
    const allProjects = getAllProjects();
    
    let filtered = allProjects;
    
    // Apply technology filter
    if (filterTech) {
        filtered = filtered.filter(project => {
            // Split technologies by comma and check for exact match
            const technologies = project.technologies
                .split(',')
                .map(tech => tech.trim().toLowerCase());
            const filterTechLower = filterTech.toLowerCase().trim();
            // Check for exact match in the technologies array
            return technologies.includes(filterTechLower);
        });
    }
    
    // Apply search query
    if (searchQuery && searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(project => {
            const title = project.projectTitle.toLowerCase();
            const student = project.studentName.toLowerCase();
            const department = project.department.toLowerCase();
            const tech = project.technologies.toLowerCase();
            const description = project.description.toLowerCase();
            
            return title.includes(query) || 
                   student.includes(query) || 
                   department.includes(query) || 
                   tech.includes(query) ||
                   description.includes(query);
        });
    }
    
    return filtered;
}

/**
 * Initialize search and filter functionality
 */
function initializeSearchAndFilter() {
    const searchInput = document.getElementById('searchInput');
    const filterSelect = document.getElementById('filterSelect');
    const clearFiltersBtn = document.getElementById('clearFilters');
    const resultsContainer = document.getElementById('searchResults');
    const resultsCount = document.getElementById('resultsCount');
    const noResultsMessage = document.querySelector('.no-results-message');
    
    if (!searchInput || !filterSelect || !resultsContainer) return;
    
    /**
     * Perform search and update results
     */
    function performSearch() {
        const searchQuery = searchInput.value;
        const filterTech = filterSelect.value;
        
        const results = searchAndFilterProjects(searchQuery, filterTech);
        
        // Update results count
        if (resultsCount) {
            resultsCount.textContent = results.length;
        }
        
        // Display results
        if (results.length === 0) {
            resultsContainer.innerHTML = '';
            if (noResultsMessage) {
                noResultsMessage.style.display = 'block';
                resultsContainer.appendChild(noResultsMessage);
            }
        } else {
            if (noResultsMessage) {
                noResultsMessage.style.display = 'none';
            }
            displayProjects(resultsContainer, results);
        }
    }
    
    // Search on input
    searchInput.addEventListener('input', performSearch);
    
    // Filter on change
    filterSelect.addEventListener('change', performSearch);
    
    // Clear filters
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function() {
            searchInput.value = '';
            filterSelect.value = '';
            performSearch();
        });
    }
    
    // Initial search
    performSearch();
}

// ============================================
// Utility Functions
// ============================================

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// Initialize Everything on Page Load
// ============================================

/**
 * Initialize all functionality when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    // Initialize demo project if none exist
    initializeDemoProject();
    
    // Initialize theme
    initializeTheme();
    
    // Initialize navigation
    initializeNavigation();
    
    // Display recent projects on home page
    if (document.getElementById('recentProjects')) {
        displayRecentProjects();
    }
});

