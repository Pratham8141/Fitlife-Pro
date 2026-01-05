/**
 * Workout Timer Module for FitLife Pro
 * Handles workout timing, rest periods, and workout session management
 */

const WorkoutTimer = {
    isActive: false,
    isPaused: false,
    currentWorkout: null,
    currentExerciseIndex: 0,
    timeRemaining: 0,
    isResting: false,
    timerInterval: null,
    audioContext: null,
    
    // Timer display elements
    timerContainer: null,
    timeDisplay: null,
    timerType: null,
    exerciseName: null,
    progressBar: null,
    exerciseCounter: null,

    /**
     * Initialize the workout timer
     */
    init() {
        console.log('WorkoutTimer: Initializing...');
        this.setupTimerElements();
        this.setupEventListeners();
        this.initializeAudio();
    },

    /**
     * Setup timer DOM elements
     */
    setupTimerElements() {
        this.timerContainer = document.getElementById('workout-timer');
        this.timeDisplay = document.getElementById('time-remaining');
        this.timerType = document.getElementById('timer-type');
        this.exerciseName = document.getElementById('current-exercise-name');
        this.progressBar = document.getElementById('exercise-progress-bar');
        this.exerciseCounter = document.getElementById('current-exercise-index');
        
        const totalExercises = document.getElementById('total-exercises');
        if (totalExercises) {
            this.totalExercisesDisplay = totalExercises;
        }
    },

    /**
     * Setup event listeners for timer controls
     */
    setupEventListeners() {
        const pauseBtn = document.getElementById('pause-btn');
        const resumeBtn = document.getElementById('resume-btn');
        const nextBtn = document.getElementById('next-exercise-btn');
        const stopBtn = document.getElementById('stop-workout-btn');
        
        if (pauseBtn) {
            pauseBtn.addEventListener('click', () => this.pauseWorkout());
        }
        
        if (resumeBtn) {
            resumeBtn.addEventListener('click', () => this.resumeWorkout());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextExercise());
        }
        
        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stopWorkout());
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (this.isActive && e.code === 'Space') {
                e.preventDefault();
                this.isPaused ? this.resumeWorkout() : this.pauseWorkout();
            } else if (this.isActive && e.code === 'ArrowRight') {
                e.preventDefault();
                this.nextExercise();
            } else if (this.isActive && e.code === 'Escape') {
                e.preventDefault();
                this.stopWorkout();
            }
        });
    },

    /**
     * Initialize audio context for sound notifications
     */
    initializeAudio() {
        try {
            // Create audio context for beep sounds
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (error) {
            console.log('WorkoutTimer: Audio context not available');
        }
    },

    /**
     * Start a workout session
     * @param {string} workoutId - ID of the workout to start
     */
    startWorkout(workoutId) {
        // Get workout plan
        if (typeof WorkoutPlans !== 'undefined') {
            this.currentWorkout = WorkoutPlans.getWorkoutById(workoutId);
        }
        
        if (!this.currentWorkout) {
            showErrorMessage('Workout not found.');
            return;
        }
        
        this.initializeWorkout();
        this.showTimerInterface();
        this.startCurrentExercise();
        
        // Log workout start
        this.logWorkoutStart();
        
        showSuccessMessage(`Starting ${this.currentWorkout.title}!`);
    },

    /**
     * Start a custom workout
     * @param {object} workoutPlan - Custom workout plan
     */
    startCustomWorkout(workoutPlan) {
        this.currentWorkout = workoutPlan;
        this.initializeWorkout();
        this.showTimerInterface();
        this.startCurrentExercise();
        
        showSuccessMessage(`Starting ${workoutPlan.title}!`);
    },

    /**
     * Initialize workout session
     */
    initializeWorkout() {
        this.isActive = true;
        this.isPaused = false;
        this.currentExerciseIndex = 0;
        this.isResting = false;
        
        // Prevent screen lock during workout
        this.requestWakeLock();
        
        // Update global app state
        if (typeof FitLifeApp !== 'undefined') {
            FitLifeApp.workoutInProgress = true;
        }
    },

    /**
     * Show timer interface
     */
    showTimerInterface() {
        if (this.timerContainer) {
            this.timerContainer.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
        
        // Update exercise counter
        if (this.exerciseCounter && this.totalExercisesDisplay) {
            this.totalExercisesDisplay.textContent = this.currentWorkout.exercises.length;
        }
    },

    /**
     * Hide timer interface
     */
    hideTimerInterface() {
        if (this.timerContainer) {
            this.timerContainer.style.display = 'none';
            document.body.style.overflow = ''; // Restore scrolling
        }
    },

    /**
     * Start the current exercise
     */
    startCurrentExercise() {
        const exercise = this.currentWorkout.exercises[this.currentExerciseIndex];
        if (!exercise) {
            this.completeWorkout();
            return;
        }
        
        this.isResting = false;
        this.timeRemaining = exercise.duration;
        
        // Update display
        this.updateTimerDisplay();
        this.updateExerciseInfo(exercise);
        this.updateProgress();
        
        // Start countdown
        this.startTimer();
        
        // Provide voice guidance if available
        this.announceExercise(exercise);
    },

    /**
     * Start rest period
     */
    startRestPeriod() {
        const exercise = this.currentWorkout.exercises[this.currentExerciseIndex];
        const restTime = exercise.rest || 15; // Default 15 seconds rest
        
        this.isResting = true;
        this.timeRemaining = restTime;
        
        // Update display
        this.updateTimerDisplay();
        this.updateExerciseInfo(null, true);
        
        // Start countdown
        this.startTimer();
        
        // Play rest sound
        this.playSound('rest');
    },

    /**
     * Start the timer countdown
     */
    startTimer() {
        this.clearTimer();
        
        this.timerInterval = setInterval(() => {
            if (!this.isPaused) {
                this.timeRemaining--;
                this.updateTimerDisplay();
                this.updateProgress();
                
                // Sound notifications
                if (this.timeRemaining <= 3 && this.timeRemaining > 0) {
                    this.playSound('beep');
                }
                
                if (this.timeRemaining <= 0) {
                    this.onTimerComplete();
                }
            }
        }, 1000);
    },

    /**
     * Clear the timer interval
     */
    clearTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    },

    /**
     * Handle timer completion
     */
    onTimerComplete() {
        this.clearTimer();
        this.playSound('complete');
        
        if (this.isResting) {
            // Rest completed, move to next exercise
            this.currentExerciseIndex++;
            this.startCurrentExercise();
        } else {
            // Exercise completed, start rest period
            const exercise = this.currentWorkout.exercises[this.currentExerciseIndex];
            if (exercise.rest && exercise.rest > 0) {
                this.startRestPeriod();
            } else {
                // No rest period, move to next exercise
                this.currentExerciseIndex++;
                this.startCurrentExercise();
            }
        }
    },

    /**
     * Update timer display
     */
    updateTimerDisplay() {
        if (this.timeDisplay) {
            const minutes = Math.floor(this.timeRemaining / 60);
            const seconds = this.timeRemaining % 60;
            this.timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
        
        if (this.timerType) {
            this.timerType.textContent = this.isResting ? 'REST' : 'EXERCISE';
            this.timerType.className = this.isResting ? 'timer-type text-warning' : 'timer-type text-primary';
        }
    },

    /**
     * Update exercise information display
     * @param {object} exercise - Current exercise
     * @param {boolean} isRest - Whether it's a rest period
     */
    updateExerciseInfo(exercise, isRest = false) {
        if (this.exerciseName) {
            if (isRest) {
                this.exerciseName.textContent = 'Rest Time';
            } else if (exercise) {
                this.exerciseName.textContent = exercise.name;
            }
        }
        
        if (this.exerciseCounter) {
            this.exerciseCounter.textContent = this.currentExerciseIndex + 1;
        }
    },

    /**
     * Update progress bar
     */
    updateProgress() {
        if (this.progressBar) {
            const exercise = this.currentWorkout.exercises[this.currentExerciseIndex];
            if (exercise) {
                const totalTime = this.isResting ? (exercise.rest || 15) : exercise.duration;
                const elapsed = totalTime - this.timeRemaining;
                const progress = (elapsed / totalTime) * 100;
                this.progressBar.style.width = `${Math.max(0, Math.min(100, progress))}%`;
            }
        }
    },

    /**
     * Pause the workout
     */
    pauseWorkout() {
        if (!this.isActive || this.isPaused) return;
        
        this.isPaused = true;
        
        // Update UI
        const pauseBtn = document.getElementById('pause-btn');
        const resumeBtn = document.getElementById('resume-btn');
        
        if (pauseBtn) pauseBtn.style.display = 'none';
        if (resumeBtn) resumeBtn.style.display = 'inline-block';
        
        console.log('WorkoutTimer: Workout paused');
    },

    /**
     * Resume the workout
     */
    resumeWorkout() {
        if (!this.isActive || !this.isPaused) return;
        
        this.isPaused = false;
        
        // Update UI
        const pauseBtn = document.getElementById('pause-btn');
        const resumeBtn = document.getElementById('resume-btn');
        
        if (pauseBtn) pauseBtn.style.display = 'inline-block';
        if (resumeBtn) resumeBtn.style.display = 'none';
        
        console.log('WorkoutTimer: Workout resumed');
    },

    /**
     * Skip to next exercise
     */
    nextExercise() {
        if (!this.isActive) return;
        
        this.clearTimer();
        
        if (this.isResting) {
            // Skip rest, go to next exercise
            this.currentExerciseIndex++;
            this.startCurrentExercise();
        } else {
            // Skip exercise, go to rest or next exercise
            const exercise = this.currentWorkout.exercises[this.currentExerciseIndex];
            if (exercise.rest && exercise.rest > 0) {
                this.startRestPeriod();
            } else {
                this.currentExerciseIndex++;
                this.startCurrentExercise();
            }
        }
    },

    /**
     * Stop the workout
     */
    stopWorkout() {
        if (!this.isActive) return;
        
        if (confirm('Are you sure you want to stop the workout?')) {
            this.clearTimer();
            this.isActive = false;
            this.isPaused = false;
            
            // Log workout completion
            this.logWorkoutStop();
            
            // Hide timer interface
            this.hideTimerInterface();
            
            // Release wake lock
            this.releaseWakeLock();
            
            // Update global app state
            if (typeof FitLifeApp !== 'undefined') {
                FitLifeApp.workoutInProgress = false;
            }
            
            // Reset UI
            this.resetTimerUI();
            
            showSuccessMessage('Workout stopped. Great effort!');
        }
    },

    /**
     * Complete the workout
     */
    completeWorkout() {
        this.clearTimer();
        this.isActive = false;
        this.isPaused = false;
        
        // Log workout completion
        this.logWorkoutCompletion();
        
        // Hide timer interface
        this.hideTimerInterface();
        
        // Release wake lock
        this.releaseWakeLock();
        
        // Update global app state
        if (typeof FitLifeApp !== 'undefined') {
            FitLifeApp.workoutInProgress = false;
        }
        
        // Show completion message
        this.showCompletionMessage();
        
        // Reset UI
        this.resetTimerUI();
    },

    /**
     * Show workout completion message
     */
    showCompletionMessage() {
        const completionModal = document.createElement('div');
        completionModal.className = 'modal fade show';
        completionModal.style.display = 'block';
        completionModal.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content text-center">
                    <div class="modal-body p-5">
                        <i class="fas fa-trophy fa-4x text-warning mb-3"></i>
                        <h3>Workout Complete!</h3>
                        <p class="lead">Congratulations on completing <strong>${this.currentWorkout.title}</strong>!</p>
                        <div class="row g-3 mt-3">
                            <div class="col-4">
                                <div class="text-primary">
                                    <i class="fas fa-clock fa-2x"></i>
                                    <div class="mt-2">
                                        <strong>${this.currentWorkout.duration} min</strong><br>
                                        <small>Duration</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="text-success">
                                    <i class="fas fa-fire fa-2x"></i>
                                    <div class="mt-2">
                                        <strong>~${this.currentWorkout.calories || this.estimateCalories()} cal</strong><br>
                                        <small>Burned</small>
                                    </div>
                                </div>
                            </div>
                            <div class="col-4">
                                <div class="text-info">
                                    <i class="fas fa-check fa-2x"></i>
                                    <div class="mt-2">
                                        <strong>${this.currentWorkout.exercises.length}</strong><br>
                                        <small>Exercises</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="mt-4">
                            <button class="btn btn-primary me-2" onclick="this.closest('.modal').remove(); showSection('progress')">
                                View Progress
                            </button>
                            <button class="btn btn-outline-primary" onclick="this.closest('.modal').remove()">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(completionModal);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (completionModal.parentNode) {
                completionModal.parentNode.removeChild(completionModal);
            }
        }, 10000);
    },

    /**
     * Reset timer UI elements
     */
    resetTimerUI() {
        const pauseBtn = document.getElementById('pause-btn');
        const resumeBtn = document.getElementById('resume-btn');
        
        if (pauseBtn) pauseBtn.style.display = 'inline-block';
        if (resumeBtn) resumeBtn.style.display = 'none';
        
        if (this.progressBar) {
            this.progressBar.style.width = '0%';
        }
    },

    /**
     * Log workout start
     */
    logWorkoutStart() {
        const workoutLog = {
            id: Date.now(),
            workoutId: this.currentWorkout.id,
            workoutName: this.currentWorkout.title,
            startTime: new Date().toISOString(),
            status: 'started',
            exercises: this.currentWorkout.exercises.length
        };
        
        StorageManager.addToArray(StorageManager.KEYS.WORKOUT_HISTORY, workoutLog, 50);
    },

    /**
     * Log workout completion
     */
    logWorkoutCompletion() {
        const completionLog = {
            id: Date.now(),
            workoutId: this.currentWorkout.id,
            workoutName: this.currentWorkout.title,
            startTime: new Date().toISOString(),
            endTime: new Date().toISOString(),
            duration: this.currentWorkout.duration,
            exercisesCompleted: this.currentWorkout.exercises.length,
            caloriesBurned: this.currentWorkout.calories || this.estimateCalories(),
            status: 'completed'
        };
        
        StorageManager.addToArray(StorageManager.KEYS.WORKOUT_HISTORY, completionLog, 50);
        
        // Update progress tracker
        if (typeof ProgressTracker !== 'undefined') {
            ProgressTracker.addWorkoutEntry(completionLog);
        }
    },

    /**
     * Log workout stop (incomplete)
     */
    logWorkoutStop() {
        const stopLog = {
            id: Date.now(),
            workoutId: this.currentWorkout.id,
            workoutName: this.currentWorkout.title,
            startTime: new Date().toISOString(),
            endTime: new Date().toISOString(),
            exercisesCompleted: this.currentExerciseIndex,
            totalExercises: this.currentWorkout.exercises.length,
            status: 'stopped'
        };
        
        StorageManager.addToArray(StorageManager.KEYS.WORKOUT_HISTORY, stopLog, 50);
    },

    /**
     * Estimate calories burned for workout
     * @returns {number} Estimated calories
     */
    estimateCalories() {
        // Basic estimation: 8 calories per minute of exercise
        return Math.round(this.currentWorkout.duration * 8);
    },

    /**
     * Play sound notification
     * @param {string} type - Sound type ('beep', 'rest', 'complete')
     */
    playSound(type) {
        if (!this.audioContext) return;
        
        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            switch (type) {
                case 'beep':
                    oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
                    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                    oscillator.start();
                    oscillator.stop(this.audioContext.currentTime + 0.1);
                    break;
                case 'rest':
                    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
                    gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                    oscillator.start();
                    oscillator.stop(this.audioContext.currentTime + 0.3);
                    break;
                case 'complete':
                    // Play ascending notes
                    [523, 659, 784].forEach((freq, index) => {
                        const osc = this.audioContext.createOscillator();
                        const gain = this.audioContext.createGain();
                        osc.connect(gain);
                        gain.connect(this.audioContext.destination);
                        osc.frequency.setValueAtTime(freq, this.audioContext.currentTime + index * 0.2);
                        gain.gain.setValueAtTime(0.1, this.audioContext.currentTime + index * 0.2);
                        osc.start(this.audioContext.currentTime + index * 0.2);
                        osc.stop(this.audioContext.currentTime + index * 0.2 + 0.3);
                    });
                    break;
            }
        } catch (error) {
            console.log('WorkoutTimer: Audio playback failed');
        }
    },

    /**
     * Announce exercise using speech synthesis
     * @param {object} exercise - Exercise object
     */
    announceExercise(exercise) {
        if ('speechSynthesis' in window) {
            try {
                const utterance = new SpeechSynthesisUtterance(`Next exercise: ${exercise.name}`);
                utterance.rate = 0.8;
                utterance.volume = 0.5;
                speechSynthesis.speak(utterance);
            } catch (error) {
                console.log('WorkoutTimer: Speech synthesis failed');
            }
        }
    },

    /**
     * Request wake lock to prevent screen from turning off
     */
    async requestWakeLock() {
        try {
            if ('wakeLock' in navigator) {
                this.wakeLock = await navigator.wakeLock.request('screen');
                console.log('WorkoutTimer: Wake lock acquired');
            }
        } catch (error) {
            console.log('WorkoutTimer: Wake lock failed');
        }
    },

    /**
     * Release wake lock
     */
    releaseWakeLock() {
        if (this.wakeLock) {
            try {
                this.wakeLock.release();
                this.wakeLock = null;
                console.log('WorkoutTimer: Wake lock released');
            } catch (error) {
                console.log('WorkoutTimer: Wake lock release failed');
            }
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WorkoutTimer;
}
