/**
 * BMI Calculator Module for FitLife Pro
 * Handles BMI calculations, health assessments, and personalized recommendations
 */

const BMICalculator = {
    currentBMI: null,
    userProfile: null,

    /**
     * Initialize the BMI calculator
     */
    init() {
        console.log('BMICalculator: Initializing...');
        this.setupEventListeners();
        this.loadExistingData();
    },

    /**
     * Setup event listeners for BMI form
     */
    setupEventListeners() {
        const bmiForm = document.getElementById('bmi-form');
        if (bmiForm) {
            bmiForm.addEventListener('submit', this.handleBMISubmission.bind(this));
        }

        // Real-time BMI calculation on input change
        const heightInput = document.getElementById('height');
        const weightInput = document.getElementById('weight');
        
        if (heightInput && weightInput) {
            heightInput.addEventListener('input', this.calculateRealTimeBMI.bind(this));
            weightInput.addEventListener('input', this.calculateRealTimeBMI.bind(this));
        }
    },

    /**
     * Load existing BMI data if available
     */
    loadExistingData() {
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        if (userData.bmi) {
            this.currentBMI = userData.bmi;
            this.userProfile = userData.profile;
            this.displayBMIResults(userData.bmi, userData.profile);
            this.populateForm(userData.profile);
        }
    },

    /**
     * Populate form with existing data
     * @param {object} profile - User profile data
     */
    populateForm(profile) {
        if (!profile) return;

        const fields = ['age', 'gender', 'height', 'weight'];
        fields.forEach(field => {
            const input = document.getElementById(field);
            if (input && profile[field]) {
                input.value = profile[field];
            }
        });
    },

    /**
     * Handle BMI form submission
     * @param {Event} event - Form submit event
     */
    handleBMISubmission(event) {
        event.preventDefault();
        
        try {
            const formData = this.getFormData();
            const validationResult = this.validateFormData(formData);
            
            if (!validationResult.isValid) {
                showErrorMessage(validationResult.message);
                return;
            }

            const bmi = this.calculateBMI(formData.weight, formData.height);
            const bmiCategory = this.getBMICategory(bmi);
            
            // Store user data
            this.saveUserData(formData, bmi, bmiCategory);
            
            // Display results
            this.displayBMIResults(bmi, formData);
            
            // Update global app state
            if (typeof FitLifeApp !== 'undefined') {
                FitLifeApp.userData.bmi = bmi;
                FitLifeApp.userData.profile = formData;
            }

            showSuccessMessage('BMI calculated successfully! Scroll down to see your results and recommendations.');
            
        } catch (error) {
            console.error('BMICalculator: Error calculating BMI:', error);
            showErrorMessage('Failed to calculate BMI. Please check your inputs and try again.');
        }
    },

    /**
     * Get form data
     * @returns {object} Form data object
     */
    getFormData() {
        return {
            age: parseInt(document.getElementById('age').value),
            gender: document.getElementById('gender').value,
            height: parseFloat(document.getElementById('height').value),
            weight: parseFloat(document.getElementById('weight').value)
        };
    },

    /**
     * Validate form data
     * @param {object} data - Form data to validate
     * @returns {object} Validation result
     */
    validateFormData(data) {
        if (!data.age || data.age < 13 || data.age > 120) {
            return { isValid: false, message: 'Please enter a valid age between 13 and 120 years.' };
        }

        if (!data.gender) {
            return { isValid: false, message: 'Please select your gender.' };
        }

        if (!data.height || data.height < 100 || data.height > 250) {
            return { isValid: false, message: 'Please enter a valid height between 100 and 250 cm.' };
        }

        if (!data.weight || data.weight < 30 || data.weight > 300) {
            return { isValid: false, message: 'Please enter a valid weight between 30 and 300 kg.' };
        }

        return { isValid: true };
    },

    /**
     * Calculate BMI
     * @param {number} weight - Weight in kg
     * @param {number} height - Height in cm
     * @returns {number} BMI value
     */
    calculateBMI(weight, height) {
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        return Math.round(bmi * 10) / 10; // Round to 1 decimal place
    },

    /**
     * Calculate real-time BMI as user types
     */
    calculateRealTimeBMI() {
        const height = parseFloat(document.getElementById('height').value);
        const weight = parseFloat(document.getElementById('weight').value);
        
        if (height && weight && height >= 100 && weight >= 30) {
            const bmi = this.calculateBMI(weight, height);
            const category = this.getBMICategory(bmi);
            
            // Show a preview in the form
            this.showBMIPreview(bmi, category);
        }
    },

    /**
     * Show BMI preview while typing
     * @param {number} bmi - BMI value
     * @param {object} category - BMI category info
     */
    showBMIPreview(bmi, category) {
        let previewElement = document.getElementById('bmi-preview');
        if (!previewElement) {
            previewElement = document.createElement('div');
            previewElement.id = 'bmi-preview';
            previewElement.className = 'mt-2 text-muted small';
            
            const weightInput = document.getElementById('weight');
            weightInput.parentNode.appendChild(previewElement);
        }
        
        previewElement.innerHTML = `
            <i class="fas fa-calculator me-1"></i>
            Preview: BMI ${bmi} (${category.category})
        `;
        previewElement.style.color = category.color;
    },

    /**
     * Get BMI category information
     * @param {number} bmi - BMI value
     * @returns {object} Category information
     */
    getBMICategory(bmi) {
        if (bmi < 18.5) {
            return {
                category: 'Underweight',
                class: 'bmi-underweight',
                color: '#74b9ff',
                healthRisk: 'Low',
                description: 'Below normal weight range',
                recommendations: [
                    'Focus on strength training and muscle building exercises',
                    'Increase caloric intake with nutrient-dense foods',
                    'Consult with a healthcare provider for personalized advice',
                    'Include protein-rich foods in every meal'
                ]
            };
        } else if (bmi < 25) {
            return {
                category: 'Normal weight',
                class: 'bmi-normal',
                color: '#00b894',
                healthRisk: 'Minimal',
                description: 'Healthy weight range',
                recommendations: [
                    'Maintain current weight with balanced diet and regular exercise',
                    'Focus on overall fitness and strength building',
                    'Include variety in your workout routine',
                    'Continue healthy eating habits'
                ]
            };
        } else if (bmi < 30) {
            return {
                category: 'Overweight',
                class: 'bmi-overweight',
                color: '#fdcb6e',
                healthRisk: 'Moderate',
                description: 'Above normal weight range',
                recommendations: [
                    'Focus on cardio exercises and calorie-burning activities',
                    'Create a moderate caloric deficit through diet and exercise',
                    'Include strength training to preserve muscle mass',
                    'Consider consulting with a nutritionist'
                ]
            };
        } else {
            return {
                category: 'Obese',
                class: 'bmi-obese',
                color: '#e17055',
                healthRisk: 'High',
                description: 'Significantly above normal weight range',
                recommendations: [
                    'Consult with healthcare providers before starting exercise program',
                    'Start with low-impact activities like walking and swimming',
                    'Focus on sustainable lifestyle changes',
                    'Consider professional guidance for diet and exercise planning'
                ]
            };
        }
    },

    /**
     * Save user data to storage
     * @param {object} profile - User profile data
     * @param {number} bmi - BMI value
     * @param {object} category - BMI category
     */
    saveUserData(profile, bmi, category) {
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        
        userData.profile = profile;
        userData.bmi = bmi;
        userData.bmiCategory = category;
        userData.lastUpdated = new Date().toISOString();
        
        // Calculate additional health metrics
        userData.healthMetrics = this.calculateHealthMetrics(profile, bmi);
        
        StorageManager.setItem(StorageManager.KEYS.USER_DATA, userData);
        
        this.currentBMI = bmi;
        this.userProfile = profile;
    },

    /**
     * Calculate additional health metrics
     * @param {object} profile - User profile
     * @param {number} bmi - BMI value
     * @returns {object} Health metrics
     */
    calculateHealthMetrics(profile, bmi) {
        const metrics = {};
        
        // Calculate ideal weight range
        const heightInMeters = profile.height / 100;
        metrics.idealWeightMin = Math.round(18.5 * heightInMeters * heightInMeters * 10) / 10;
        metrics.idealWeightMax = Math.round(24.9 * heightInMeters * heightInMeters * 10) / 10;
        
        // Calculate BMR (Basal Metabolic Rate) using Mifflin-St Jeor Equation
        if (profile.gender === 'male') {
            metrics.bmr = Math.round(10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5);
        } else {
            metrics.bmr = Math.round(10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161);
        }
        
        // Calculate daily calorie needs for different activity levels
        metrics.calorieNeeds = {
            sedentary: Math.round(metrics.bmr * 1.2),
            lightlyActive: Math.round(metrics.bmr * 1.375),
            moderatelyActive: Math.round(metrics.bmr * 1.55),
            veryActive: Math.round(metrics.bmr * 1.725),
            extremelyActive: Math.round(metrics.bmr * 1.9)
        };
        
        // Calculate body fat percentage estimate (Deurenberg formula)
        metrics.estimatedBodyFat = Math.round((1.20 * bmi + 0.23 * profile.age - 10.8 * (profile.gender === 'male' ? 1 : 0) - 5.4) * 10) / 10;
        
        return metrics;
    },

    /**
     * Display BMI results
     * @param {number} bmi - BMI value
     * @param {object} profile - User profile
     */
    displayBMIResults(bmi, profile) {
        const resultsContainer = document.getElementById('bmi-results');
        const bmiValue = document.getElementById('bmi-value');
        const bmiCategory = document.getElementById('bmi-category');
        const bmiRecommendations = document.getElementById('bmi-recommendations');
        
        if (!resultsContainer || !bmiValue || !bmiCategory || !bmiRecommendations) {
            console.error('BMICalculator: Results elements not found');
            return;
        }
        
        const category = this.getBMICategory(bmi);
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        const healthMetrics = userData.healthMetrics || {};
        
        // Display BMI value
        bmiValue.innerHTML = `
            <div class="d-flex align-items-center mb-2">
                <span class="display-6 fw-bold me-3" style="color: ${category.color}">${bmi}</span>
                <div>
                    <div class="fw-bold">${category.category}</div>
                    <small class="text-muted">${category.description}</small>
                </div>
            </div>
        `;
        
        // Display BMI category with health risk
        bmiCategory.innerHTML = `
            <div class="row g-3 mt-2">
                <div class="col-md-6">
                    <div class="health-metric">
                        <i class="fas fa-heartbeat text-danger me-2"></i>
                        <strong>Health Risk:</strong> <span style="color: ${category.color}">${category.healthRisk}</span>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="health-metric">
                        <i class="fas fa-weight text-primary me-2"></i>
                        <strong>Ideal Weight:</strong> ${healthMetrics.idealWeightMin || '—'}–${healthMetrics.idealWeightMax || '—'} kg
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="health-metric">
                        <i class="fas fa-fire text-warning me-2"></i>
                        <strong>BMR:</strong> ${healthMetrics.bmr || '—'} calories/day
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="health-metric">
                        <i class="fas fa-percentage text-info me-2"></i>
                        <strong>Est. Body Fat:</strong> ${healthMetrics.estimatedBodyFat || '—'}%
                    </div>
                </div>
            </div>
        `;
        
        // Display recommendations
        bmiRecommendations.innerHTML = `
            <div class="mt-3">
                <h6><i class="fas fa-lightbulb me-2"></i>Personalized Recommendations:</h6>
                <ul class="list-unstyled">
                    ${category.recommendations.map(rec => `
                        <li class="mb-2">
                            <i class="fas fa-check text-success me-2"></i>
                            ${rec}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            ${healthMetrics.calorieNeeds ? `
                <div class="mt-3">
                    <h6><i class="fas fa-utensils me-2"></i>Daily Calorie Needs:</h6>
                    <div class="row g-2">
                        <div class="col-6">
                            <small class="text-muted">Sedentary:</small><br>
                            <strong>${healthMetrics.calorieNeeds.sedentary}</strong> cal
                        </div>
                        <div class="col-6">
                            <small class="text-muted">Lightly Active:</small><br>
                            <strong>${healthMetrics.calorieNeeds.lightlyActive}</strong> cal
                        </div>
                        <div class="col-6">
                            <small class="text-muted">Moderately Active:</small><br>
                            <strong>${healthMetrics.calorieNeeds.moderatelyActive}</strong> cal
                        </div>
                        <div class="col-6">
                            <small class="text-muted">Very Active:</small><br>
                            <strong>${healthMetrics.calorieNeeds.veryActive}</strong> cal
                        </div>
                    </div>
                </div>
            ` : ''}
        `;
        
        // Show results container
        resultsContainer.style.display = 'block';
        resultsContainer.className = `mt-4 alert ${category.class}`;
        
        // Scroll to results
        setTimeout(() => {
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    },

    /**
     * Get workout recommendations based on BMI
     * @param {number} bmi - BMI value
     * @returns {object} Workout recommendations
     */
    getWorkoutRecommendations(bmi) {
        const category = this.getBMICategory(bmi);
        
        const recommendations = {
            underweight: {
                focus: 'Strength and Muscle Building',
                workoutTypes: ['strength', 'resistance'],
                intensity: 'moderate',
                frequency: '3-4 times per week',
                duration: '45-60 minutes',
                exercises: ['compound_movements', 'progressive_overload']
            },
            normal: {
                focus: 'Overall Fitness Maintenance',
                workoutTypes: ['cardio', 'strength', 'flexibility'],
                intensity: 'moderate-high',
                frequency: '4-5 times per week',
                duration: '30-45 minutes',
                exercises: ['variety_training', 'functional_movements']
            },
            overweight: {
                focus: 'Fat Loss and Cardiovascular Health',
                workoutTypes: ['cardio', 'hiit', 'strength'],
                intensity: 'moderate',
                frequency: '5-6 times per week',
                duration: '30-45 minutes',
                exercises: ['fat_burning', 'metabolic_training']
            },
            obese: {
                focus: 'Low-Impact Conditioning',
                workoutTypes: ['low_impact_cardio', 'water_exercises', 'flexibility'],
                intensity: 'low-moderate',
                frequency: '3-4 times per week',
                duration: '20-30 minutes',
                exercises: ['walking', 'swimming', 'chair_exercises']
            }
        };
        
        if (bmi < 18.5) return recommendations.underweight;
        if (bmi < 25) return recommendations.normal;
        if (bmi < 30) return recommendations.overweight;
        return recommendations.obese;
    },

    /**
     * Get nutrition recommendations based on BMI
     * @param {number} bmi - BMI value
     * @param {object} healthMetrics - User health metrics
     * @returns {object} Nutrition recommendations
     */
    getNutritionRecommendations(bmi, healthMetrics) {
        const category = this.getBMICategory(bmi);
        
        const baseRecommendations = {
            protein: Math.round(healthMetrics.bmr * 0.3 / 4), // 30% of BMR from protein
            carbs: Math.round(healthMetrics.bmr * 0.4 / 4), // 40% of BMR from carbs
            fat: Math.round(healthMetrics.bmr * 0.3 / 9), // 30% of BMR from fat
            water: Math.round((healthMetrics.bmr / 100) * 8) // Rough water estimate
        };
        
        if (bmi < 18.5) {
            return {
                ...baseRecommendations,
                calories: healthMetrics.calorieNeeds.moderatelyActive + 300,
                focus: 'Caloric surplus with nutrient-dense foods',
                tips: [
                    'Eat frequent small meals',
                    'Include healthy fats like nuts and avocados',
                    'Focus on protein with every meal',
                    'Consider protein smoothies between meals'
                ]
            };
        } else if (bmi < 25) {
            return {
                ...baseRecommendations,
                calories: healthMetrics.calorieNeeds.moderatelyActive,
                focus: 'Balanced nutrition for maintenance',
                tips: [
                    'Maintain current eating patterns',
                    'Focus on whole foods',
                    'Stay hydrated',
                    'Include variety in your diet'
                ]
            };
        } else {
            const deficit = bmi < 30 ? 500 : 750; // Moderate vs aggressive deficit
            return {
                ...baseRecommendations,
                calories: healthMetrics.calorieNeeds.lightlyActive - deficit,
                focus: 'Caloric deficit for sustainable weight loss',
                tips: [
                    'Create moderate caloric deficit',
                    'Prioritize protein to preserve muscle',
                    'Include high-fiber foods for satiety',
                    'Limit processed foods and added sugars'
                ]
            };
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BMICalculator;
}
