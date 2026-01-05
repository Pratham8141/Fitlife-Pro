/**
 * Exercise Library Module for FitLife Pro
 * Manages exercise database, search, filtering, and detailed views
 */

const ExerciseLibrary = {
    exercises: [],
    filteredExercises: [],
    currentCategory: 'all',
    currentSearchTerm: '',

    /**
     * Initialize the exercise library
     */
    init() {
        console.log('ExerciseLibrary: Initializing...');
        this.loadExercises();
        this.setupEventListeners();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('exercise-search');
        if (searchInput) {
            searchInput.addEventListener('input', debounce((e) => {
                this.searchExercises(e.target.value);
            }, 300));
        }

        // Category buttons
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterByCategory(e.target.dataset.category);
            });
        });
    },

    /**
     * Load exercises from data file and display
     */
    loadExercises() {
        // Get exercises from the exercises data file
        if (typeof ExercisesData !== 'undefined') {
            this.exercises = ExercisesData.exercises;
        } else {
            // Fallback if data file isn't loaded
            this.exercises = this.getFallbackExercises();
        }
        
        this.filteredExercises = [...this.exercises];
        this.displayExercises();
    },

    /**
     * Get fallback exercises if data file isn't available
     */
    getFallbackExercises() {
        return [
            {
                id: 'push-ups',
                name: 'Push-ups',
                category: 'upper-body',
                difficulty: 'beginner',
                muscleGroups: ['chest', 'shoulders', 'triceps', 'core'],
                equipment: 'none',
                duration: 30,
                calories: 5,
                description: 'Classic upper body exercise that builds chest, shoulder, and arm strength.',
                instructions: [
                    'Start in plank position with hands shoulder-width apart',
                    'Lower your body until chest nearly touches the floor',
                    'Push back up to starting position',
                    'Keep your body in a straight line throughout'
                ],
                modifications: [
                    'Beginner: Perform on knees or against a wall',
                    'Intermediate: Standard push-ups',
                    'Advanced: Diamond push-ups or single-arm variations'
                ],
                benefits: ['Builds upper body strength', 'Improves core stability', 'No equipment needed'],
                tips: [
                    'Keep core engaged throughout',
                    'Don\'t let hips sag or pike up',
                    'Control the movement both up and down',
                    'Breathe out as you push up'
                ],
                videoUrl: '',
                image: 'https://pixabay.com/get/gaffdf170988f99344dbef286fc119b00fd486c997af3efa87e07b8d57473437f645c9c2b98060506b6c7314347de98b08ee2aa65051f7116dbd52073dd8ca31b_1280.jpg'
            }
            // More exercises would be loaded from the data file
        ];
    },

    /**
     * Search exercises by name or muscle group
     * @param {string} searchTerm - Search term
     */
    searchExercises(searchTerm) {
        this.currentSearchTerm = searchTerm.toLowerCase();
        this.applyFilters();
    },

    /**
     * Filter exercises by category
     * @param {string} category - Exercise category
     */
    filterByCategory(category) {
        // Update active button
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-category="${category}"]`).classList.add('active');
        
        this.currentCategory = category;
        this.applyFilters();
    },

    /**
     * Apply current filters and search
     */
    applyFilters() {
        let filtered = [...this.exercises];
        
        // Apply category filter
        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(exercise => exercise.category === this.currentCategory);
        }
        
        // Apply search filter
        if (this.currentSearchTerm) {
            filtered = filtered.filter(exercise => {
                return exercise.name.toLowerCase().includes(this.currentSearchTerm) ||
                       exercise.muscleGroups.some(muscle => muscle.toLowerCase().includes(this.currentSearchTerm)) ||
                       exercise.description.toLowerCase().includes(this.currentSearchTerm);
            });
        }
        
        this.filteredExercises = filtered;
        this.displayExercises();
    },

    /**
     * Display exercises in the grid
     */
    displayExercises() {
        const gridContainer = document.getElementById('exercise-library-grid');
        if (!gridContainer) return;
        
        if (this.filteredExercises.length === 0) {
            gridContainer.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-search fa-3x text-muted mb-3"></i>
                    <h4>No exercises found</h4>
                    <p class="text-muted">Try different search terms or categories.</p>
                    <button class="btn btn-primary" onclick="ExerciseLibrary.clearFilters()">
                        <i class="fas fa-refresh me-2"></i>Clear Filters
                    </button>
                </div>
            `;
            return;
        }
        
        gridContainer.innerHTML = this.filteredExercises.map(exercise => this.createExerciseCard(exercise)).join('');
    },

    /**
     * Create exercise card HTML
     * @param {object} exercise - Exercise object
     * @returns {string} HTML string
     */
    createExerciseCard(exercise) {
        const difficultyColors = {
            beginner: 'success',
            intermediate: 'warning',
            advanced: 'danger'
        };
        
        const categoryIcons = {
            'upper-body': 'fas fa-hand-rock',
            'lower-body': 'fas fa-walking',
            'core': 'fas fa-circle',
            'cardio': 'fas fa-heartbeat',
            'stretching': 'fas fa-leaf'
        };
        
        return `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="exercise-card" data-exercise-id="${exercise.id}">
                    <div class="exercise-card-image">
                        ${exercise.image ? 
                            `<img src="${exercise.image}" alt="${exercise.name}" style="width: 100%; height: 100%; object-fit: cover;">` :
                            `<i class="${categoryIcons[exercise.category] || 'fas fa-dumbbell'}"></i>`
                        }
                        <div class="position-absolute top-0 end-0 m-2">
                            <span class="badge bg-${difficultyColors[exercise.difficulty]}">
                                ${exercise.difficulty}
                            </span>
                        </div>
                    </div>
                    <div class="exercise-card-content">
                        <h5 class="card-title">${exercise.name}</h5>
                        <p class="card-text">${exercise.description}</p>
                        
                        <div class="exercise-stats mb-3">
                            <div class="row g-2">
                                <div class="col-6">
                                    <small class="text-muted">
                                        <i class="fas fa-clock me-1"></i>
                                        ${exercise.duration}s
                                    </small>
                                </div>
                                <div class="col-6">
                                    <small class="text-muted">
                                        <i class="fas fa-fire me-1"></i>
                                        ~${exercise.calories} cal
                                    </small>
                                </div>
                                <div class="col-12">
                                    <small class="text-muted">
                                        <i class="fas fa-tools me-1"></i>
                                        ${exercise.equipment || 'No equipment'}
                                    </small>
                                </div>
                            </div>
                        </div>
                        
                        <div class="exercise-tags">
                            ${exercise.muscleGroups.map(muscle => 
                                `<span class="exercise-tag">${muscle}</span>`
                            ).join('')}
                        </div>
                        
                        <div class="mt-3 d-flex gap-2">
                            <button class="btn btn-outline-primary btn-sm flex-fill" onclick="ExerciseLibrary.showExerciseModal('${exercise.id}')">
                                <i class="fas fa-info me-1"></i>Details
                            </button>
                            <button class="btn btn-primary btn-sm" onclick="ExerciseLibrary.addToCustomWorkout('${exercise.id}')">
                                <i class="fas fa-plus me-1"></i>Add
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Show exercise details in modal
     * @param {string} exerciseId - Exercise ID
     */
    showExerciseModal(exerciseId) {
        const exercise = this.exercises.find(ex => ex.id === exerciseId);
        if (!exercise) return;
        
        const modalLabel = document.getElementById('exerciseModalLabel');
        const modalBody = document.getElementById('exerciseModalBody');
        
        if (!modalLabel || !modalBody) return;
        
        modalLabel.textContent = exercise.name;
        
        modalBody.innerHTML = `
            <div class="row">
                <div class="col-md-6">
                    <div class="exercise-image mb-3">
                        ${exercise.image ? 
                            `<img src="${exercise.image}" alt="${exercise.name}" class="img-fluid rounded">` :
                            `<div class="bg-primary text-white d-flex align-items-center justify-content-center rounded" style="height: 200px;">
                                <i class="fas fa-dumbbell fa-3x"></i>
                            </div>`
                        }
                    </div>
                    
                    <div class="exercise-stats">
                        <h6><i class="fas fa-info-circle me-2"></i>Exercise Stats</h6>
                        <ul class="list-unstyled">
                            <li><strong>Category:</strong> ${exercise.category.replace('-', ' ')}</li>
                            <li><strong>Difficulty:</strong> ${exercise.difficulty}</li>
                            <li><strong>Duration:</strong> ${exercise.duration} seconds</li>
                            <li><strong>Calories:</strong> ~${exercise.calories} per set</li>
                            <li><strong>Equipment:</strong> ${exercise.equipment || 'None required'}</li>
                        </ul>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="exercise-details">
                        <h6><i class="fas fa-bullseye me-2"></i>Target Muscles</h6>
                        <div class="mb-3">
                            ${exercise.muscleGroups.map(muscle => 
                                `<span class="badge bg-primary me-1 mb-1">${muscle}</span>`
                            ).join('')}
                        </div>
                        
                        <h6><i class="fas fa-list-ol me-2"></i>Instructions</h6>
                        <ol class="mb-3">
                            ${exercise.instructions.map(instruction => 
                                `<li>${instruction}</li>`
                            ).join('')}
                        </ol>
                        
                        ${exercise.benefits ? `
                            <h6><i class="fas fa-star me-2"></i>Benefits</h6>
                            <ul class="mb-3">
                                ${exercise.benefits.map(benefit => 
                                    `<li>${benefit}</li>`
                                ).join('')}
                            </ul>
                        ` : ''}
                        
                        ${exercise.tips ? `
                            <h6><i class="fas fa-lightbulb me-2"></i>Pro Tips</h6>
                            <ul class="mb-3">
                                ${exercise.tips.map(tip => 
                                    `<li>${tip}</li>`
                                ).join('')}
                            </ul>
                        ` : ''}
                    </div>
                </div>
            </div>
            
            ${exercise.modifications ? `
                <div class="row mt-3">
                    <div class="col-12">
                        <h6><i class="fas fa-adjust me-2"></i>Modifications</h6>
                        <div class="alert alert-info">
                            ${exercise.modifications.map(mod => `<p class="mb-1">${mod}</p>`).join('')}
                        </div>
                    </div>
                </div>
            ` : ''}
            
            ${exercise.videoUrl ? `
                <div class="row mt-3">
                    <div class="col-12">
                        <h6><i class="fas fa-video me-2"></i>Video Demonstration</h6>
                        <div class="embed-responsive embed-responsive-16by9">
                            <iframe class="embed-responsive-item" src="${exercise.videoUrl}" allowfullscreen></iframe>
                        </div>
                    </div>
                </div>
            ` : ''}
        `;
        
        // Show the modal
        const modal = new bootstrap.Modal(document.getElementById('exerciseModal'));
        modal.show();
    },

    /**
     * Add exercise to custom workout
     * @param {string} exerciseId - Exercise ID
     */
    addToCustomWorkout(exerciseId) {
        const exercise = this.exercises.find(ex => ex.id === exerciseId);
        if (!exercise) return;
        
        // Get existing custom workout or create new one
        let customWorkouts = StorageManager.getItem(StorageManager.KEYS.CUSTOM_WORKOUTS, []);
        
        // Check if there's an active custom workout being built
        let activeWorkout = customWorkouts.find(w => w.id === 'custom-active');
        
        if (!activeWorkout) {
            activeWorkout = {
                id: 'custom-active',
                name: 'My Custom Workout',
                exercises: [],
                created: new Date().toISOString(),
                isActive: true
            };
            customWorkouts.push(activeWorkout);
        }
        
        // Check if exercise is already in the workout
        const existingExercise = activeWorkout.exercises.find(ex => ex.id === exerciseId);
        if (existingExercise) {
            showErrorMessage('Exercise is already in your custom workout.');
            return;
        }
        
        // Add exercise to custom workout
        activeWorkout.exercises.push({
            id: exercise.id,
            name: exercise.name,
            duration: exercise.duration,
            rest: 15, // Default rest period
            category: exercise.category,
            difficulty: exercise.difficulty,
            addedAt: new Date().toISOString()
        });
        
        // Update storage
        StorageManager.setItem(StorageManager.KEYS.CUSTOM_WORKOUTS, customWorkouts);
        
        showSuccessMessage(`${exercise.name} added to your custom workout!`);
        
        // Update custom workout display if visible
        this.updateCustomWorkoutDisplay();
    },

    /**
     * Update custom workout display
     */
    updateCustomWorkoutDisplay() {
        const customWorkouts = StorageManager.getItem(StorageManager.KEYS.CUSTOM_WORKOUTS, []);
        const activeWorkout = customWorkouts.find(w => w.id === 'custom-active');
        
        if (!activeWorkout || activeWorkout.exercises.length === 0) return;
        
        // Create or update custom workout indicator
        let indicator = document.getElementById('custom-workout-indicator');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.id = 'custom-workout-indicator';
            indicator.className = 'alert alert-success position-fixed';
            indicator.style.cssText = `
                bottom: 20px;
                right: 20px;
                z-index: 1050;
                max-width: 300px;
                cursor: pointer;
            `;
            document.body.appendChild(indicator);
            
            indicator.addEventListener('click', () => {
                this.showCustomWorkoutModal();
            });
        }
        
        indicator.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <strong>Custom Workout</strong><br>
                    <small>${activeWorkout.exercises.length} exercises added</small>
                </div>
                <i class="fas fa-eye"></i>
            </div>
        `;
    },

    /**
     * Show custom workout modal
     */
    showCustomWorkoutModal() {
        const customWorkouts = StorageManager.getItem(StorageManager.KEYS.CUSTOM_WORKOUTS, []);
        const activeWorkout = customWorkouts.find(w => w.id === 'custom-active');
        
        if (!activeWorkout) return;
        
        // Create modal if it doesn't exist
        let modal = document.getElementById('customWorkoutModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal fade';
            modal.id = 'customWorkoutModal';
            modal.innerHTML = `
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">My Custom Workout</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="customWorkoutModalBody">
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-danger" onclick="ExerciseLibrary.clearCustomWorkout()">Clear All</button>
                            <button type="button" class="btn btn-success" onclick="ExerciseLibrary.startCustomWorkout()">Start Workout</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
        
        const modalBody = document.getElementById('customWorkoutModalBody');
        const totalDuration = activeWorkout.exercises.reduce((total, ex) => total + ex.duration + ex.rest, 0);
        const totalCalories = activeWorkout.exercises.length * 8; // Estimate
        
        modalBody.innerHTML = `
            <div class="mb-3">
                <div class="row">
                    <div class="col-md-4">
                        <div class="text-center">
                            <h4 class="text-primary">${activeWorkout.exercises.length}</h4>
                            <small class="text-muted">Exercises</small>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="text-center">
                            <h4 class="text-success">${Math.round(totalDuration / 60)}m</h4>
                            <small class="text-muted">Duration</small>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div class="text-center">
                            <h4 class="text-warning">${totalCalories}</h4>
                            <small class="text-muted">Est. Calories</small>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="exercise-list">
                ${activeWorkout.exercises.map((ex, index) => `
                    <div class="d-flex justify-content-between align-items-center p-3 border rounded mb-2">
                        <div>
                            <strong>${ex.name}</strong><br>
                            <small class="text-muted">${ex.duration}s work, ${ex.rest}s rest</small>
                        </div>
                        <button class="btn btn-outline-danger btn-sm" onclick="ExerciseLibrary.removeFromCustomWorkout('${ex.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
        
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    },

    /**
     * Remove exercise from custom workout
     * @param {string} exerciseId - Exercise ID to remove
     */
    removeFromCustomWorkout(exerciseId) {
        const customWorkouts = StorageManager.getItem(StorageManager.KEYS.CUSTOM_WORKOUTS, []);
        const activeWorkout = customWorkouts.find(w => w.id === 'custom-active');
        
        if (!activeWorkout) return;
        
        activeWorkout.exercises = activeWorkout.exercises.filter(ex => ex.id !== exerciseId);
        StorageManager.setItem(StorageManager.KEYS.CUSTOM_WORKOUTS, customWorkouts);
        
        // Refresh modal and indicator
        this.showCustomWorkoutModal();
        this.updateCustomWorkoutDisplay();
        
        showSuccessMessage('Exercise removed from custom workout.');
    },

    /**
     * Clear custom workout
     */
    clearCustomWorkout() {
        if (confirm('Are you sure you want to clear your custom workout?')) {
            const customWorkouts = StorageManager.getItem(StorageManager.KEYS.CUSTOM_WORKOUTS, []);
            const filteredWorkouts = customWorkouts.filter(w => w.id !== 'custom-active');
            StorageManager.setItem(StorageManager.KEYS.CUSTOM_WORKOUTS, filteredWorkouts);
            
            // Remove indicator
            const indicator = document.getElementById('custom-workout-indicator');
            if (indicator) {
                indicator.remove();
            }
            
            // Close modal
            const modal = bootstrap.Modal.getInstance(document.getElementById('customWorkoutModal'));
            if (modal) {
                modal.hide();
            }
            
            showSuccessMessage('Custom workout cleared.');
        }
    },

    /**
     * Start custom workout
     */
    startCustomWorkout() {
        const customWorkouts = StorageManager.getItem(StorageManager.KEYS.CUSTOM_WORKOUTS, []);
        const activeWorkout = customWorkouts.find(w => w.id === 'custom-active');
        
        if (!activeWorkout || activeWorkout.exercises.length === 0) {
            showErrorMessage('No exercises in custom workout.');
            return;
        }
        
        // Convert to workout plan format
        const workoutPlan = {
            id: 'custom-active',
            title: activeWorkout.name,
            duration: Math.round(activeWorkout.exercises.reduce((total, ex) => total + ex.duration + ex.rest, 0) / 60),
            exercises: activeWorkout.exercises.map(ex => ({
                name: ex.name,
                duration: ex.duration,
                rest: ex.rest,
                instructions: `Perform ${ex.name} for ${ex.duration} seconds`
            }))
        };
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('customWorkoutModal'));
        if (modal) {
            modal.hide();
        }
        
        // Start workout using timer
        if (typeof WorkoutTimer !== 'undefined') {
            WorkoutTimer.startCustomWorkout(workoutPlan);
        }
    },

    /**
     * Clear all filters
     */
    clearFilters() {
        this.currentCategory = 'all';
        this.currentSearchTerm = '';
        
        // Reset UI
        document.getElementById('exercise-search').value = '';
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector('[data-category="all"]').classList.add('active');
        
        this.applyFilters();
    },

    /**
     * Get exercise by ID
     * @param {string} exerciseId - Exercise ID
     * @returns {object} Exercise object
     */
    getExerciseById(exerciseId) {
        return this.exercises.find(ex => ex.id === exerciseId);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExerciseLibrary;
}
