/**
 * Main JavaScript file for FitLife Pro
 * Handles navigation, initialization, and global functionality
 */

// Global application state
const FitLifeApp = {
    currentSection: 'home',
    userData: {},
    workoutInProgress: false,
    initialized: false
};

/**
 * Initialize the application
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('FitLife Pro - Initializing application...');
    
    // Initialize all components
    initializeApp();
    
    // Load user data if available
    loadUserData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Show initial section
    showSection('home');
    
    console.log('FitLife Pro - Application initialized successfully');
});

/**
 * Initialize the application components
 */
function initializeApp() {
    try {
        // Initialize storage manager
        if (typeof StorageManager !== 'undefined') {
            StorageManager.init();
        }
        
        // Initialize BMI calculator
        if (typeof BMICalculator !== 'undefined') {
            BMICalculator.init();
        }
        
        // Initialize workout plans
        if (typeof WorkoutPlans !== 'undefined') {
            WorkoutPlans.init();
        }
        
        // Initialize exercise library
        if (typeof ExerciseLibrary !== 'undefined') {
            ExerciseLibrary.init();
        }
        
        // Initialize workout timer
        if (typeof WorkoutTimer !== 'undefined') {
            WorkoutTimer.init();
        }
        
        // Initialize progress tracker
        if (typeof ProgressTracker !== 'undefined') {
            ProgressTracker.init();
        }
        
        // Initialize meal planner
        if (typeof MealPlanner !== 'undefined') {
            MealPlanner.init();
        }
        
        // Initialize social features
        if (typeof SocialFeatures !== 'undefined') {
            SocialFeatures.init();
        }
        
        FitLifeApp.initialized = true;
        
    } catch (error) {
        console.error('Error initializing application:', error);
        showErrorMessage('Failed to initialize application. Please refresh the page.');
    }
}

/**
 * Load user data from storage
 */
function loadUserData() {
    try {
        const userData = StorageManager.getItem('userData');
        if (userData) {
            FitLifeApp.userData = userData;
            console.log('User data loaded:', userData);
        }
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

/**
 * Set up global event listeners
 */
function setupEventListeners() {
    // Navigation collapse for mobile
    document.addEventListener('click', function(e) {
        const navbarCollapse = document.querySelector('.navbar-collapse.show');
        if (navbarCollapse && !e.target.closest('.navbar')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: true
            });
        }
    });
    
    // Global error handling
    window.addEventListener('error', function(e) {
        console.error('Global error:', e.error);
        showErrorMessage('An unexpected error occurred. Please try again.');
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', function(e) {
        if (e.state && e.state.section) {
            showSection(e.state.section, false);
        }
    });
    
    // Handle form submissions
    document.addEventListener('submit', function(e) {
        // Prevent default form submission for most forms
        if (e.target.classList.contains('ajax-form') || 
            e.target.id === 'bmi-form' || 
            e.target.id === 'progress-form' ||
            e.target.id === 'share-workout-form') {
            e.preventDefault();
        }
    });
    
    // Handle button clicks
    document.addEventListener('click', function(e) {
        // Handle filter buttons
        if (e.target.classList.contains('filter-btn')) {
            handleFilterClick(e.target);
        }
        
        // Handle category buttons
        if (e.target.classList.contains('category-btn')) {
            handleCategoryClick(e.target);
        }
        
        // Handle exercise type cards
        if (e.target.closest('.exercise-type-card')) {
            handleExerciseTypeClick(e.target.closest('.exercise-type-card'));
        }
        
        // Handle workout plan cards
        if (e.target.closest('.workout-plan-card')) {
            handleWorkoutPlanClick(e.target.closest('.workout-plan-card'));
        }
        
        // Handle exercise cards
        if (e.target.closest('.exercise-card')) {
            handleExerciseCardClick(e.target.closest('.exercise-card'));
        }
    });
}

/**
 * Show a specific section of the application
 * @param {string} sectionId - The ID of the section to show
 * @param {boolean} pushState - Whether to push state to browser history
 */
function showSection(sectionId, pushState = true) {
    try {
        // Hide all sections
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        // Show the target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            FitLifeApp.currentSection = sectionId;
            
            // Update navigation active state
            updateNavigation(sectionId);
            
            // Push state to browser history
            if (pushState) {
                history.pushState({section: sectionId}, '', `#${sectionId}`);
            }
            
            // Load section-specific content
            loadSectionContent(sectionId);
            
            // Scroll to top
            window.scrollTo(0, 0);
            
        } else {
            throw new Error(`Section with ID '${sectionId}' not found`);
        }
        
    } catch (error) {
        console.error('Error showing section:', error);
        showErrorMessage(`Failed to load ${sectionId} section.`);
    }
}

/**
 * Update navigation active state
 * @param {string} sectionId - The active section ID
 */
function updateNavigation(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

/**
 * Load content for a specific section
 * @param {string} sectionId - The section ID
 */
function loadSectionContent(sectionId) {
    switch (sectionId) {
        case 'workouts':
            if (typeof WorkoutPlans !== 'undefined') {
                WorkoutPlans.loadWorkoutPlans();
            }
            break;
        case 'exercises':
            if (typeof ExerciseLibrary !== 'undefined') {
                ExerciseLibrary.loadExercises();
            }
            break;
        case 'meals':
            if (typeof MealPlanner !== 'undefined') {
                MealPlanner.loadMealPlan();
            }
            break;
        case 'progress':
            if (typeof ProgressTracker !== 'undefined') {
                ProgressTracker.loadProgressData();
            }
            break;
        case 'social':
            if (typeof SocialFeatures !== 'undefined') {
                SocialFeatures.loadCommunityFeed();
            }
            break;
    }
}

/**
 * Handle filter button clicks
 * @param {Element} button - The clicked filter button
 */
function handleFilterClick(button) {
    // Remove active class from all filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Apply filter based on current section
    const filter = button.dataset.filter;
    if (FitLifeApp.currentSection === 'workouts') {
        WorkoutPlans.filterWorkouts(filter);
    }
}

/**
 * Handle category button clicks
 * @param {Element} button - The clicked category button
 */
function handleCategoryClick(button) {
    // Remove active class from all category buttons
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // Apply category filter
    const category = button.dataset.category;
    if (FitLifeApp.currentSection === 'exercises') {
        ExerciseLibrary.filterByCategory(category);
    }
}

/**
 * Handle exercise type card clicks
 * @param {Element} card - The clicked exercise type card
 */
function handleExerciseTypeClick(card) {
    card.classList.toggle('selected');
    
    // Update user preferences
    const selectedTypes = document.querySelectorAll('.exercise-type-card.selected');
    const preferences = Array.from(selectedTypes).map(card => card.dataset.type);
    
    // Store preferences
    if (FitLifeApp.userData.preferences) {
        FitLifeApp.userData.preferences.exerciseTypes = preferences;
    } else {
        FitLifeApp.userData.preferences = { exerciseTypes: preferences };
    }
    
    StorageManager.setItem('userData', FitLifeApp.userData);
}

/**
 * Handle workout plan card clicks
 * @param {Element} card - The clicked workout plan card
 */
function handleWorkoutPlanClick(card) {
    const workoutId = card.dataset.workoutId;
    if (workoutId) {
        startWorkout(workoutId);
    }
}

/**
 * Handle exercise card clicks
 * @param {Element} card - The clicked exercise card
 */
function handleExerciseCardClick(card) {
    const exerciseId = card.dataset.exerciseId;
    if (exerciseId) {
        showExerciseDetails(exerciseId);
    }
}

/**
 * Start a workout
 * @param {string} workoutId - The workout ID to start
 */
function startWorkout(workoutId) {
    if (typeof WorkoutTimer !== 'undefined') {
        WorkoutTimer.startWorkout(workoutId);
    } else {
        showErrorMessage('Workout timer is not available.');
    }
}

/**
 * Show exercise details in modal
 * @param {string} exerciseId - The exercise ID
 */
function showExerciseDetails(exerciseId) {
    if (typeof ExerciseLibrary !== 'undefined') {
        ExerciseLibrary.showExerciseModal(exerciseId);
    }
}

/**
 * Generate personalized plan based on assessment
 */
function generatePersonalizedPlan() {
    try {
        // Check if BMI calculation has been completed
        if (!FitLifeApp.userData.bmi) {
            showErrorMessage('Please complete your BMI assessment first.');
            return;
        }
        
        // Get selected goals
        const selectedGoals = [];
        const goalCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
        goalCheckboxes.forEach(checkbox => {
            selectedGoals.push(checkbox.value);
        });
        
        if (selectedGoals.length === 0) {
            showErrorMessage('Please select at least one fitness goal.');
            return;
        }
        
        // Get selected exercise types
        const selectedExerciseTypes = [];
        const selectedCards = document.querySelectorAll('.exercise-type-card.selected');
        selectedCards.forEach(card => {
            selectedExerciseTypes.push(card.dataset.type);
        });
        
        if (selectedExerciseTypes.length === 0) {
            showErrorMessage('Please select at least one exercise type preference.');
            return;
        }
        
        // Update user data
        FitLifeApp.userData.goals = selectedGoals;
        FitLifeApp.userData.preferences = {
            exerciseTypes: selectedExerciseTypes
        };
        
        // Save to storage
        StorageManager.setItem('userData', FitLifeApp.userData);
        
        // Generate and show personalized recommendations
        if (typeof WorkoutPlans !== 'undefined') {
            WorkoutPlans.generatePersonalizedPlans(FitLifeApp.userData);
        }
        
        // Show success message and navigate to workouts
        showSuccessMessage('Your personalized fitness plan has been generated!');
        setTimeout(() => {
            showSection('workouts');
        }, 2000);
        
    } catch (error) {
        console.error('Error generating personalized plan:', error);
        showErrorMessage('Failed to generate personalized plan. Please try again.');
    }
}

/**
 * Search exercises
 */
function searchExercises() {
    const searchTerm = document.getElementById('exercise-search').value;
    if (typeof ExerciseLibrary !== 'undefined') {
        ExerciseLibrary.searchExercises(searchTerm);
    }
}

/**
 * Add exercise to workout
 */
function addToWorkout() {
    // Implementation depends on the current exercise being viewed
    showSuccessMessage('Exercise added to your custom workout!');
}

/**
 * Upload progress photo
 */
function uploadProgressPhoto() {
    const fileInput = document.getElementById('progress-photo');
    const file = fileInput.files[0];
    
    if (file) {
        // In a real application, you would upload this to a server
        // For now, we'll simulate the upload and store a reference
        const reader = new FileReader();
        reader.onload = function(e) {
            const photoData = {
                id: Date.now(),
                date: new Date().toISOString(),
                dataUrl: e.target.result,
                size: file.size,
                type: file.type
            };
            
            // Store in user progress photos
            if (!FitLifeApp.userData.progressPhotos) {
                FitLifeApp.userData.progressPhotos = [];
            }
            FitLifeApp.userData.progressPhotos.push(photoData);
            
            // Update storage
            StorageManager.setItem('userData', FitLifeApp.userData);
            
            // Refresh progress photos display
            if (typeof ProgressTracker !== 'undefined') {
                ProgressTracker.displayProgressPhotos();
            }
            
            showSuccessMessage('Progress photo uploaded successfully!');
            fileInput.value = ''; // Clear the input
        };
        reader.readAsDataURL(file);
    } else {
        showErrorMessage('Please select a photo to upload.');
    }
}

/**
 * Show error message
 * @param {string} message - The error message to display
 */
function showErrorMessage(message) {
    showNotification(message, 'error');
}

/**
 * Show success message
 * @param {string} message - The success message to display
 */
function showSuccessMessage(message) {
    showNotification(message, 'success');
}

/**
 * Show notification
 * @param {string} message - The message to display
 * @param {string} type - The type of notification ('success', 'error', 'info')
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show notification`;
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add custom styles for positioning
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 1060;
        max-width: 300px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 5000);
}

/**
 * Format time duration
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

/**
 * Format date for display
 * @param {Date|string} date - The date to format
 * @returns {string} Formatted date string
 */
function formatDate(date) {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * Calculate BMI
 * @param {number} weight - Weight in kg
 * @param {number} height - Height in cm
 * @returns {number} BMI value
 */
function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    return weight / (heightInMeters * heightInMeters);
}

/**
 * Get BMI category
 * @param {number} bmi - BMI value
 * @returns {object} BMI category information
 */
function getBMICategory(bmi) {
    if (bmi < 18.5) {
        return {
            category: 'Underweight',
            class: 'bmi-underweight',
            description: 'Below normal weight',
            color: '#74b9ff'
        };
    } else if (bmi < 25) {
        return {
            category: 'Normal weight',
            class: 'bmi-normal', 
            description: 'Healthy weight range',
            color: '#00b894'
        };
    } else if (bmi < 30) {
        return {
            category: 'Overweight',
            class: 'bmi-overweight',
            description: 'Above normal weight',
            color: '#fdcb6e'
        };
    } else {
        return {
            category: 'Obese',
            class: 'bmi-obese',
            description: 'Significantly above normal weight',
            color: '#e17055'
        };
    }
}

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Limit in milliseconds
 * @returns {Function} Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        FitLifeApp,
        showSection,
        showErrorMessage,
        showSuccessMessage,
        formatTime,
        formatDate,
        calculateBMI,
        getBMICategory,
        debounce,
        throttle
    };
}
