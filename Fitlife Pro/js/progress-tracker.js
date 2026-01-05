/**
 * Progress Tracker Module for FitLife Pro
 * Handles progress monitoring, analytics, achievements, and data visualization
 */

const ProgressTracker = {
    progressData: {
        workouts: [],
        weight: [],
        measurements: [],
        achievements: [],
        dailyLogs: []
    },
    charts: {
        workout: null,
        weight: null,
        nutrition: null
    },

    /**
     * Initialize the progress tracker
     */
    init() {
        console.log('ProgressTracker: Initializing...');
        this.loadProgressData();
        this.setupEventListeners();
        this.initializeAchievements();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Progress form submission
        const progressForm = document.getElementById('progress-form');
        if (progressForm) {
            progressForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.logProgress();
            });
        }

        // Energy level slider
        const energySlider = document.getElementById('energy-level');
        if (energySlider) {
            energySlider.addEventListener('input', (e) => {
                this.updateEnergyDisplay(e.target.value);
            });
        }
    },

    /**
     * Load progress data from storage
     */
    loadProgressData() {
        const storedData = StorageManager.getItem(StorageManager.KEYS.PROGRESS_DATA, {});
        this.progressData = {
            workouts: storedData.workouts || [],
            weight: storedData.weight || [],
            measurements: storedData.measurements || [],
            achievements: storedData.achievements || [],
            dailyLogs: storedData.dailyLogs || []
        };

        // Also load workout history
        const workoutHistory = StorageManager.getItem(StorageManager.KEYS.WORKOUT_HISTORY, []);
        this.progressData.workouts = [...this.progressData.workouts, ...workoutHistory];

        // Display data if we're on the progress section
        if (document.getElementById('progress')) {
            this.displayProgressData();
        }
    },

    /**
     * Display all progress data
     */
    displayProgressData() {
        this.displayWeeklyStats();
        this.displayAchievements();
        this.initializeCharts();
        this.displayProgressPhotos();
    },

    /**
     * Display weekly statistics
     */
    displayWeeklyStats() {
        const statsContainer = document.getElementById('weekly-stats');
        if (!statsContainer) return;

        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);

        // Filter workouts from last week
        const recentWorkouts = this.progressData.workouts.filter(workout => {
            return workout.startTime && new Date(workout.startTime) > weekAgo;
        });

        // Calculate statistics
        const completedWorkouts = recentWorkouts.filter(w => w.status === 'completed').length;
        const totalMinutes = recentWorkouts.reduce((total, w) => total + (w.duration || 0), 0);
        const totalCalories = recentWorkouts.reduce((total, w) => total + (w.caloriesBurned || 0), 0);
        const averageEnergy = this.calculateAverageEnergy();

        statsContainer.innerHTML = `
            <div class="stat-card mb-3">
                <i class="fas fa-check-circle text-success"></i>
                <div class="stat-number">${completedWorkouts}</div>
                <div class="stat-label">Workouts Completed</div>
            </div>
            
            <div class="stat-card mb-3">
                <i class="fas fa-clock text-primary"></i>
                <div class="stat-number">${totalMinutes}</div>
                <div class="stat-label">Minutes Exercised</div>
            </div>
            
            <div class="stat-card mb-3">
                <i class="fas fa-fire text-warning"></i>
                <div class="stat-number">${totalCalories}</div>
                <div class="stat-label">Calories Burned</div>
            </div>
            
            <div class="stat-card mb-3">
                <i class="fas fa-battery-three-quarters text-info"></i>
                <div class="stat-number">${averageEnergy}/10</div>
                <div class="stat-label">Avg Energy Level</div>
            </div>
            
            <div class="progress-summary mt-3">
                <h6>This Week's Progress</h6>
                <div class="progress mb-2">
                    <div class="progress-bar bg-success" style="width: ${Math.min(100, (completedWorkouts / 5) * 100)}%"></div>
                </div>
                <small class="text-muted">Goal: 5 workouts per week</small>
            </div>
        `;
    },

    /**
     * Calculate average energy level from daily logs
     */
    calculateAverageEnergy() {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);

        const recentLogs = this.progressData.dailyLogs.filter(log => 
            new Date(log.date) > weekAgo && log.energyLevel
        );

        if (recentLogs.length === 0) return 0;

        const totalEnergy = recentLogs.reduce((total, log) => total + log.energyLevel, 0);
        return Math.round(totalEnergy / recentLogs.length);
    },

    /**
     * Display achievement badges
     */
    displayAchievements() {
        const badgesContainer = document.getElementById('achievement-badges');
        if (!badgesContainer) return;

        const achievements = this.getAllAchievements();
        const earnedAchievements = this.progressData.achievements;

        badgesContainer.innerHTML = achievements.map(achievement => {
            const isEarned = earnedAchievements.some(earned => earned.id === achievement.id);
            return `
                <div class="achievement-badge ${isEarned ? '' : 'achievement-locked'}" 
                     title="${achievement.description}">
                    <i class="${achievement.icon}"></i>
                    ${achievement.name}
                </div>
            `;
        }).join('');
    },

    /**
     * Get all available achievements
     */
    getAllAchievements() {
        return [
            {
                id: 'first-workout',
                name: 'First Steps',
                description: 'Complete your first workout',
                icon: 'fas fa-baby',
                condition: (data) => data.workouts.filter(w => w.status === 'completed').length >= 1
            },
            {
                id: 'week-warrior',
                name: 'Week Warrior',
                description: 'Complete 5 workouts in one week',
                icon: 'fas fa-calendar-week',
                condition: (data) => this.checkWeeklyWorkouts(data.workouts, 5)
            },
            {
                id: 'consistency-king',
                name: 'Consistency King',
                description: 'Work out for 7 consecutive days',
                icon: 'fas fa-crown',
                condition: (data) => this.checkConsecutiveDays(data.workouts, 7)
            },
            {
                id: 'calorie-crusher',
                name: 'Calorie Crusher',
                description: 'Burn 1000 calories in total',
                icon: 'fas fa-fire',
                condition: (data) => {
                    const totalCalories = data.workouts.reduce((total, w) => total + (w.caloriesBurned || 0), 0);
                    return totalCalories >= 1000;
                }
            },
            {
                id: 'time-master',
                name: 'Time Master',
                description: 'Exercise for 10 hours total',
                icon: 'fas fa-stopwatch',
                condition: (data) => {
                    const totalMinutes = data.workouts.reduce((total, w) => total + (w.duration || 0), 0);
                    return totalMinutes >= 600; // 10 hours
                }
            },
            {
                id: 'early-bird',
                name: 'Early Bird',
                description: 'Complete 5 morning workouts (before 9 AM)',
                icon: 'fas fa-sun',
                condition: (data) => {
                    const morningWorkouts = data.workouts.filter(w => {
                        if (!w.startTime) return false;
                        const hour = new Date(w.startTime).getHours();
                        return hour < 9 && w.status === 'completed';
                    });
                    return morningWorkouts.length >= 5;
                }
            },
            {
                id: 'variety-seeker',
                name: 'Variety Seeker',
                description: 'Try 10 different workout types',
                icon: 'fas fa-random',
                condition: (data) => {
                    const uniqueWorkouts = new Set(data.workouts.map(w => w.workoutId));
                    return uniqueWorkouts.size >= 10;
                }
            },
            {
                id: 'progress-tracker',
                name: 'Progress Tracker',
                description: 'Log your progress 10 times',
                icon: 'fas fa-chart-line',
                condition: (data) => data.dailyLogs.length >= 10
            }
        ];
    },

    /**
     * Check if user completed required workouts in a week
     */
    checkWeeklyWorkouts(workouts, required) {
        const now = new Date();
        const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);

        const weekWorkouts = workouts.filter(w => {
            if (!w.startTime || w.status !== 'completed') return false;
            const workoutDate = new Date(w.startTime);
            return workoutDate >= weekStart && workoutDate < weekEnd;
        });

        return weekWorkouts.length >= required;
    },

    /**
     * Check consecutive workout days
     */
    checkConsecutiveDays(workouts, required) {
        const completedWorkouts = workouts.filter(w => w.status === 'completed');
        if (completedWorkouts.length < required) return false;

        // Group workouts by date
        const workoutDates = {};
        completedWorkouts.forEach(workout => {
            if (workout.startTime) {
                const date = new Date(workout.startTime).toDateString();
                workoutDates[date] = true;
            }
        });

        // Check for consecutive dates
        const dates = Object.keys(workoutDates).sort();
        let consecutive = 1;
        let maxConsecutive = 1;

        for (let i = 1; i < dates.length; i++) {
            const currentDate = new Date(dates[i]);
            const previousDate = new Date(dates[i - 1]);
            const dayDifference = (currentDate - previousDate) / (1000 * 60 * 60 * 24);

            if (dayDifference === 1) {
                consecutive++;
                maxConsecutive = Math.max(maxConsecutive, consecutive);
            } else {
                consecutive = 1;
            }
        }

        return maxConsecutive >= required;
    },

    /**
     * Initialize charts
     */
    initializeCharts() {
        this.initializeWorkoutChart();
        this.initializeWeightChart();
    },

    /**
     * Initialize workout progress chart
     */
    initializeWorkoutChart() {
        const canvas = document.getElementById('workout-progress-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Prepare data for last 30 days
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const dailyData = {};
        const labels = [];

        // Initialize data structure for last 30 days
        for (let i = 29; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
            dailyData[dateString] = { workouts: 0, calories: 0, minutes: 0 };
        }

        // Populate with actual workout data
        this.progressData.workouts.forEach(workout => {
            if (!workout.startTime) return;
            
            const workoutDate = new Date(workout.startTime);
            if (workoutDate < thirtyDaysAgo) return;
            
            const dateString = workoutDate.toISOString().split('T')[0];
            if (dailyData[dateString]) {
                if (workout.status === 'completed') {
                    dailyData[dateString].workouts++;
                    dailyData[dateString].calories += workout.caloriesBurned || 0;
                    dailyData[dateString].minutes += workout.duration || 0;
                }
            }
        });

        // Prepare chart data
        const workoutCounts = Object.values(dailyData).map(day => day.workouts);
        const calorieData = Object.values(dailyData).map(day => day.calories);

        // Destroy existing chart if it exists
        if (this.charts.workout) {
            this.charts.workout.destroy();
        }

        this.charts.workout = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Workouts Completed',
                        data: workoutCounts,
                        borderColor: '#007bff',
                        backgroundColor: 'rgba(0, 123, 255, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Calories Burned',
                        data: calorieData,
                        borderColor: '#ffc107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Workout Progress (Last 30 Days)'
                    },
                    legend: {
                        display: true
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Workouts'
                        },
                        beginAtZero: true
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Calories'
                        },
                        beginAtZero: true,
                        grid: {
                            drawOnChartArea: false,
                        }
                    }
                }
            }
        });
    },

    /**
     * Initialize weight progress chart
     */
    initializeWeightChart() {
        const canvas = document.getElementById('weight-progress-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        
        // Get weight data
        const weightData = this.progressData.weight.sort((a, b) => new Date(a.date) - new Date(b.date));
        
        if (weightData.length === 0) {
            // Show empty state
            ctx.font = '16px Arial';
            ctx.fillStyle = '#6c757d';
            ctx.textAlign = 'center';
            ctx.fillText('No weight data available', canvas.width / 2, canvas.height / 2);
            ctx.fillText('Log your weight to see progress!', canvas.width / 2, canvas.height / 2 + 30);
            return;
        }

        const labels = weightData.map(entry => 
            new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        );
        const weights = weightData.map(entry => entry.weight);

        // Destroy existing chart if it exists
        if (this.charts.weight) {
            this.charts.weight.destroy();
        }

        this.charts.weight = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Weight (kg)',
                    data: weights,
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Weight Progress'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Weight (kg)'
                        }
                    }
                }
            }
        });
    },

    /**
     * Log daily progress
     */
    logProgress() {
        try {
            const weight = parseFloat(document.getElementById('current-weight').value);
            const energyLevel = parseInt(document.getElementById('energy-level').value);
            const mood = document.getElementById('mood').value;

            if (!weight || weight <= 0) {
                showErrorMessage('Please enter a valid weight.');
                return;
            }

            const progressEntry = {
                id: Date.now(),
                date: new Date().toISOString(),
                weight: weight,
                energyLevel: energyLevel,
                mood: mood
            };

            // Add to daily logs
            this.progressData.dailyLogs.push(progressEntry);

            // Add to weight tracking if different from last entry
            const lastWeight = this.progressData.weight[this.progressData.weight.length - 1];
            if (!lastWeight || Math.abs(lastWeight.weight - weight) >= 0.1) {
                this.progressData.weight.push({
                    id: Date.now(),
                    date: new Date().toISOString(),
                    weight: weight
                });
            }

            // Save to storage
            this.saveProgressData();

            // Update displays
            this.displayWeeklyStats();
            this.initializeWeightChart();
            this.checkAndAwardAchievements();

            // Clear form
            document.getElementById('progress-form').reset();
            document.getElementById('energy-level').value = 5;
            this.updateEnergyDisplay(5);

            showSuccessMessage('Progress logged successfully!');

        } catch (error) {
            console.error('ProgressTracker: Error logging progress:', error);
            showErrorMessage('Failed to log progress. Please try again.');
        }
    },

    /**
     * Update energy level display
     */
    updateEnergyDisplay(value) {
        // Find or create energy display
        let display = document.getElementById('energy-display');
        if (!display) {
            display = document.createElement('div');
            display.id = 'energy-display';
            display.className = 'text-center mt-2';
            const slider = document.getElementById('energy-level');
            if (slider) {
                slider.parentNode.appendChild(display);
            }
        }
        
        const energyLabels = {
            1: 'Very Low 😴',
            2: 'Low 😔',
            3: 'Below Average 😐',
            4: 'Fair 🙂',
            5: 'Average 😊',
            6: 'Good 😄',
            7: 'Very Good 😊',
            8: 'High 🤗',
            9: 'Very High 🚀',
            10: 'Excellent 💪'
        };
        
        display.innerHTML = `<strong>${energyLabels[value] || 'Average'}</strong>`;
    },

    /**
     * Add workout entry from timer
     */
    addWorkoutEntry(workoutData) {
        this.progressData.workouts.push(workoutData);
        this.saveProgressData();
        this.checkAndAwardAchievements();
    },

    /**
     * Check and award new achievements
     */
    checkAndAwardAchievements() {
        const allAchievements = this.getAllAchievements();
        const currentAchievements = this.progressData.achievements.map(a => a.id);
        
        allAchievements.forEach(achievement => {
            if (!currentAchievements.includes(achievement.id)) {
                if (achievement.condition(this.progressData)) {
                    this.awardAchievement(achievement);
                }
            }
        });
    },

    /**
     * Award achievement
     */
    awardAchievement(achievement) {
        const achievementEntry = {
            id: achievement.id,
            name: achievement.name,
            description: achievement.description,
            icon: achievement.icon,
            dateEarned: new Date().toISOString()
        };

        this.progressData.achievements.push(achievementEntry);
        this.saveProgressData();

        // Show achievement notification
        this.showAchievementNotification(achievement);
        
        // Refresh achievement display
        this.displayAchievements();
    },

    /**
     * Show achievement notification
     */
    showAchievementNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-popup">
                <div class="text-center">
                    <i class="${achievement.icon} fa-3x text-warning mb-3"></i>
                    <h4>Achievement Unlocked!</h4>
                    <h5>${achievement.name}</h5>
                    <p class="text-muted">${achievement.description}</p>
                </div>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            z-index: 1060;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.5s ease-in;
        `;
        
        const popup = notification.querySelector('.achievement-popup');
        popup.style.cssText = `
            background: white;
            padding: 3rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            animation: bounceIn 0.6s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 4 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'fadeOut 0.5s ease-out';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 500);
            }
        }, 4000);
        
        // Click to dismiss
        notification.addEventListener('click', () => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        });
    },

    /**
     * Initialize achievements system
     */
    initializeAchievements() {
        // Check for achievements on init
        this.checkAndAwardAchievements();
    },

    /**
     * Display progress photos
     */
    displayProgressPhotos() {
        const gallery = document.getElementById('progress-photos-gallery');
        if (!gallery) return;

        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        const progressPhotos = userData.progressPhotos || [];

        if (progressPhotos.length === 0) {
            gallery.innerHTML = `
                <div class="text-center text-muted py-3">
                    <i class="fas fa-camera fa-2x mb-2"></i>
                    <p>No progress photos yet.<br>Upload your first photo to track visual progress!</p>
                </div>
            `;
            return;
        }

        // Sort photos by date (newest first)
        const sortedPhotos = progressPhotos.sort((a, b) => new Date(b.date) - new Date(a.date));

        gallery.innerHTML = `
            <div class="row g-2">
                ${sortedPhotos.map(photo => `
                    <div class="col-6 col-md-4">
                        <div class="progress-photo-item">
                            <img src="${photo.dataUrl}" alt="Progress photo" 
                                 class="img-fluid rounded" style="width: 100%; height: 150px; object-fit: cover;">
                            <div class="photo-date">
                                <small class="text-muted">
                                    ${new Date(photo.date).toLocaleDateString()}
                                </small>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    /**
     * Save progress data to storage
     */
    saveProgressData() {
        StorageManager.setItem(StorageManager.KEYS.PROGRESS_DATA, this.progressData);
    },

    /**
     * Export progress data
     */
    exportProgressData() {
        const dataToExport = {
            progressData: this.progressData,
            exportDate: new Date().toISOString(),
            version: '1.0'
        };

        const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
            type: 'application/json'
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `fitlife-progress-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        showSuccessMessage('Progress data exported successfully!');
    },

    /**
     * Generate progress report
     */
    generateProgressReport() {
        const report = {
            generatedDate: new Date().toISOString(),
            totalWorkouts: this.progressData.workouts.filter(w => w.status === 'completed').length,
            totalMinutes: this.progressData.workouts.reduce((total, w) => total + (w.duration || 0), 0),
            totalCalories: this.progressData.workouts.reduce((total, w) => total + (w.caloriesBurned || 0), 0),
            achievementsCount: this.progressData.achievements.length,
            weightProgress: this.getWeightProgress(),
            consistencyScore: this.calculateConsistencyScore(),
            favoriteWorkout: this.getFavoriteWorkout(),
            recommendations: this.generateRecommendations()
        };

        return report;
    },

    /**
     * Get weight progress summary
     */
    getWeightProgress() {
        if (this.progressData.weight.length < 2) {
            return { status: 'insufficient_data' };
        }

        const sortedWeights = this.progressData.weight.sort((a, b) => new Date(a.date) - new Date(b.date));
        const firstWeight = sortedWeights[0].weight;
        const lastWeight = sortedWeights[sortedWeights.length - 1].weight;
        const difference = lastWeight - firstWeight;

        return {
            startWeight: firstWeight,
            currentWeight: lastWeight,
            change: difference,
            trend: difference < -0.5 ? 'losing' : difference > 0.5 ? 'gaining' : 'stable'
        };
    },

    /**
     * Calculate consistency score
     */
    calculateConsistencyScore() {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const recentWorkouts = this.progressData.workouts.filter(workout => {
            return workout.startTime && 
                   new Date(workout.startTime) > thirtyDaysAgo && 
                   workout.status === 'completed';
        });

        const workoutDays = new Set();
        recentWorkouts.forEach(workout => {
            workoutDays.add(new Date(workout.startTime).toDateString());
        });

        // Score based on workout days out of 30 possible days
        const score = Math.min(100, Math.round((workoutDays.size / 30) * 100));
        return {
            score: score,
            rating: score >= 80 ? 'excellent' : score >= 60 ? 'good' : score >= 40 ? 'fair' : 'needs_improvement'
        };
    },

    /**
     * Get favorite workout type
     */
    getFavoriteWorkout() {
        const workoutCounts = {};
        this.progressData.workouts.forEach(workout => {
            if (workout.status === 'completed' && workout.workoutName) {
                workoutCounts[workout.workoutName] = (workoutCounts[workout.workoutName] || 0) + 1;
            }
        });

        const sortedWorkouts = Object.entries(workoutCounts).sort(([,a], [,b]) => b - a);
        return sortedWorkouts.length > 0 ? {
            name: sortedWorkouts[0][0],
            count: sortedWorkouts[0][1]
        } : null;
    },

    /**
     * Generate personalized recommendations
     */
    generateRecommendations() {
        const recommendations = [];
        const recentWorkouts = this.progressData.workouts.filter(w => {
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return w.startTime && new Date(w.startTime) > weekAgo;
        });

        // Workout frequency recommendation
        if (recentWorkouts.length < 3) {
            recommendations.push({
                type: 'frequency',
                message: 'Try to exercise at least 3 times per week for better results.',
                priority: 'high'
            });
        }

        // Consistency recommendation
        const consistencyScore = this.calculateConsistencyScore();
        if (consistencyScore.score < 50) {
            recommendations.push({
                type: 'consistency',
                message: 'Focus on building a consistent routine. Even short 5-minute workouts count!',
                priority: 'high'
            });
        }

        // Variety recommendation
        const uniqueWorkouts = new Set(recentWorkouts.map(w => w.workoutId));
        if (uniqueWorkouts.size <= 2) {
            recommendations.push({
                type: 'variety',
                message: 'Try different workout types to challenge your body in new ways.',
                priority: 'medium'
            });
        }

        // Progress logging recommendation
        if (this.progressData.dailyLogs.length < 5) {
            recommendations.push({
                type: 'tracking',
                message: 'Regular progress logging helps you stay motivated and see your improvements.',
                priority: 'medium'
            });
        }

        return recommendations;
    }
};

// Add CSS animations for achievement notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes bounceIn {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ProgressTracker;
}
