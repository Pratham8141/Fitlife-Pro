/**
 * Meal Planner Module for FitLife Pro
 * Handles meal planning, nutrition tracking, and dietary recommendations
 */

const MealPlanner = {
    mealPlans: [],
    nutritionGoals: {},
    dailyNutrition: {},
    quickRecipes: [],
    currentWeekPlan: {},

    /**
     * Initialize the meal planner
     */
    init() {
        console.log('MealPlanner: Initializing...');
        this.loadMealData();
        this.calculateNutritionGoals();
        this.setupEventListeners();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Meal plan navigation could go here
        // For now, we'll handle meal planning display updates
    },

    /**
     * Load meal data and plans
     */
    loadMealData() {
        // Load meal plans from data file
        if (typeof MealPlansData !== 'undefined') {
            this.mealPlans = MealPlansData.mealPlans;
            this.quickRecipes = MealPlansData.quickRecipes;
        } else {
            this.loadFallbackMealData();
        }

        // Load user's stored meal plans
        const storedPlans = StorageManager.getItem(StorageManager.KEYS.MEAL_PLANS, {});
        if (storedPlans.currentWeekPlan) {
            this.currentWeekPlan = storedPlans.currentWeekPlan;
        }
    },

    /**
     * Load fallback meal data if external file isn't available
     */
    loadFallbackMealData() {
        this.quickRecipes = [
            {
                id: 'protein-smoothie',
                name: 'Protein Power Smoothie',
                prepTime: 5,
                calories: 280,
                protein: 25,
                carbs: 30,
                fat: 8,
                ingredients: ['1 banana', '1 scoop protein powder', '1 cup almond milk', '1 tbsp peanut butter', 'Ice cubes'],
                instructions: ['Blend all ingredients until smooth', 'Add ice for desired consistency', 'Serve immediately'],
                tags: ['post-workout', 'breakfast', 'high-protein']
            },
            {
                id: 'avocado-toast',
                name: 'Avocado Toast Supreme',
                prepTime: 10,
                calories: 320,
                protein: 12,
                carbs: 35,
                fat: 18,
                ingredients: ['2 slices whole grain bread', '1 ripe avocado', '2 eggs', '1 tomato', 'Salt, pepper, lime'],
                instructions: ['Toast bread slices', 'Mash avocado with lime and seasoning', 'Fry or poach eggs', 'Assemble and add tomato slices'],
                tags: ['breakfast', 'healthy-fats', 'fiber-rich']
            },
            {
                id: 'quinoa-bowl',
                name: 'Mediterranean Quinoa Bowl',
                prepTime: 15,
                calories: 410,
                protein: 18,
                carbs: 55,
                fat: 14,
                ingredients: ['1 cup cooked quinoa', '1/2 cucumber', '1/4 cup olives', '1/4 cup feta', 'Cherry tomatoes', 'Olive oil'],
                instructions: ['Cook quinoa according to package directions', 'Chop vegetables', 'Combine all ingredients', 'Drizzle with olive oil and lemon'],
                tags: ['lunch', 'vegetarian', 'complete-protein']
            },
            {
                id: 'chicken-stir-fry',
                name: 'Quick Chicken Stir-Fry',
                prepTime: 20,
                calories: 350,
                protein: 30,
                carbs: 25,
                fat: 12,
                ingredients: ['6 oz chicken breast', '2 cups mixed vegetables', '2 tbsp soy sauce', '1 tsp sesame oil', '1 clove garlic'],
                instructions: ['Cut chicken into strips', 'Heat oil in pan', 'Cook chicken until done', 'Add vegetables and sauce', 'Stir-fry until tender'],
                tags: ['dinner', 'high-protein', 'low-carb']
            }
        ];

        this.mealPlans = this.generateBasicMealPlans();
    },

    /**
     * Generate basic meal plans
     */
    generateBasicMealPlans() {
        return {
            'weight-loss': {
                name: 'Weight Loss Plan',
                description: 'Balanced meals with moderate calorie deficit',
                dailyCalories: 1500,
                macros: { protein: 30, carbs: 40, fat: 30 },
                meals: {
                    breakfast: { calories: 350, recipes: ['protein-smoothie', 'avocado-toast'] },
                    lunch: { calories: 400, recipes: ['quinoa-bowl'] },
                    dinner: { calories: 450, recipes: ['chicken-stir-fry'] },
                    snacks: { calories: 300, recipes: [] }
                }
            },
            'muscle-gain': {
                name: 'Muscle Gain Plan',
                description: 'Higher protein and calorie intake for muscle building',
                dailyCalories: 2200,
                macros: { protein: 35, carbs: 45, fat: 20 },
                meals: {
                    breakfast: { calories: 550, recipes: ['protein-smoothie'] },
                    lunch: { calories: 600, recipes: ['quinoa-bowl'] },
                    dinner: { calories: 650, recipes: ['chicken-stir-fry'] },
                    snacks: { calories: 400, recipes: [] }
                }
            },
            'maintenance': {
                name: 'Healthy Maintenance',
                description: 'Balanced nutrition for maintaining current weight',
                dailyCalories: 1800,
                macros: { protein: 25, carbs: 50, fat: 25 },
                meals: {
                    breakfast: { calories: 400, recipes: ['avocado-toast'] },
                    lunch: { calories: 500, recipes: ['quinoa-bowl'] },
                    dinner: { calories: 550, recipes: ['chicken-stir-fry'] },
                    snacks: { calories: 350, recipes: [] }
                }
            }
        };
    },

    /**
     * Calculate nutrition goals based on user data
     */
    calculateNutritionGoals() {
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        
        if (!userData.healthMetrics || !userData.bmi) {
            this.setDefaultNutritionGoals();
            return;
        }

        const { healthMetrics, goals, bmi } = userData;
        let targetCalories = healthMetrics.calorieNeeds.moderatelyActive;
        
        // Adjust calories based on goals
        if (goals && goals.includes('weight-loss')) {
            targetCalories -= 500; // Moderate deficit
        } else if (goals && goals.includes('muscle-gain')) {
            targetCalories += 300; // Moderate surplus
        }

        // Adjust based on BMI category
        const bmiCategory = this.getBMICategory(bmi);
        if (bmiCategory === 'underweight') {
            targetCalories += 200;
        } else if (bmiCategory === 'obese') {
            targetCalories -= 300;
        }

        this.nutritionGoals = {
            calories: Math.max(1200, Math.min(3000, targetCalories)), // Safety bounds
            protein: Math.round(targetCalories * 0.25 / 4), // 25% of calories from protein
            carbs: Math.round(targetCalories * 0.45 / 4), // 45% of calories from carbs  
            fat: Math.round(targetCalories * 0.30 / 9), // 30% of calories from fat
            fiber: Math.max(25, Math.round(targetCalories / 1000 * 14)), // 14g per 1000 calories
            water: Math.round(targetCalories / 100 * 8) // Rough water estimate in cups
        };
    },

    /**
     * Set default nutrition goals
     */
    setDefaultNutritionGoals() {
        this.nutritionGoals = {
            calories: 1800,
            protein: 112, // 25% of 1800 calories
            carbs: 203, // 45% of 1800 calories
            fat: 60, // 30% of 1800 calories
            fiber: 25,
            water: 8
        };
    },

    /**
     * Get BMI category
     */
    getBMICategory(bmi) {
        if (bmi < 18.5) return 'underweight';
        if (bmi < 25) return 'normal';
        if (bmi < 30) return 'overweight';
        return 'obese';
    },

    /**
     * Load and display meal plan
     */
    loadMealPlan() {
        this.displayDailyMealPlan();
        this.displayNutritionProgress();
        this.displayQuickRecipes();
        this.generateMealCalendar();
    },

    /**
     * Display today's meal plan
     */
    displayDailyMealPlan() {
        const container = document.getElementById('daily-meal-plan');
        if (!container) return;

        const today = new Date().toDateString();
        const todaysPlan = this.currentWeekPlan[today] || this.generateDailyMealPlan();

        container.innerHTML = `
            <div class="row g-3">
                <div class="col-md-6">
                    <div class="meal-card">
                        <div class="meal-time">
                            <i class="fas fa-sun text-warning me-2"></i>Breakfast
                        </div>
                        <h6>${todaysPlan.breakfast.name}</h6>
                        <p class="text-muted mb-2">${todaysPlan.breakfast.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary me-1">${todaysPlan.breakfast.calories} cal</span>
                            <span class="badge bg-info me-1">${todaysPlan.breakfast.protein}g protein</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="meal-card">
                        <div class="meal-time">
                            <i class="fas fa-sun text-info me-2"></i>Lunch
                        </div>
                        <h6>${todaysPlan.lunch.name}</h6>
                        <p class="text-muted mb-2">${todaysPlan.lunch.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary me-1">${todaysPlan.lunch.calories} cal</span>
                            <span class="badge bg-info me-1">${todaysPlan.lunch.protein}g protein</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="meal-card">
                        <div class="meal-time">
                            <i class="fas fa-moon text-primary me-2"></i>Dinner
                        </div>
                        <h6>${todaysPlan.dinner.name}</h6>
                        <p class="text-muted mb-2">${todaysPlan.dinner.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary me-1">${todaysPlan.dinner.calories} cal</span>
                            <span class="badge bg-info me-1">${todaysPlan.dinner.protein}g protein</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="meal-card">
                        <div class="meal-time">
                            <i class="fas fa-cookie-bite text-success me-2"></i>Snacks
                        </div>
                        <h6>${todaysPlan.snacks.name}</h6>
                        <p class="text-muted mb-2">${todaysPlan.snacks.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary me-1">${todaysPlan.snacks.calories} cal</span>
                            <span class="badge bg-info me-1">${todaysPlan.snacks.protein}g protein</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="daily-totals mt-4">
                <div class="alert alert-info">
                    <h6><i class="fas fa-calculator me-2"></i>Daily Totals</h6>
                    <div class="row g-2">
                        <div class="col-3">
                            <strong>${todaysPlan.totals.calories}</strong><br>
                            <small>Calories</small>
                        </div>
                        <div class="col-3">
                            <strong>${todaysPlan.totals.protein}g</strong><br>
                            <small>Protein</small>
                        </div>
                        <div class="col-3">
                            <strong>${todaysPlan.totals.carbs}g</strong><br>
                            <small>Carbs</small>
                        </div>
                        <div class="col-3">
                            <strong>${todaysPlan.totals.fat}g</strong><br>
                            <small>Fat</small>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Generate a daily meal plan
     */
    generateDailyMealPlan() {
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        let planType = 'maintenance'; // default
        
        // Determine plan type based on user goals
        if (userData.goals) {
            if (userData.goals.includes('weight-loss')) {
                planType = 'weight-loss';
            } else if (userData.goals.includes('muscle-gain')) {
                planType = 'muscle-gain';
            }
        }

        const basePlan = this.mealPlans[planType] || this.mealPlans['maintenance'];
        
        return {
            breakfast: {
                name: 'Protein Power Start',
                description: 'High-protein breakfast to fuel your morning',
                calories: Math.round(basePlan.dailyCalories * 0.25),
                protein: Math.round(this.nutritionGoals.protein * 0.3),
                carbs: Math.round(this.nutritionGoals.carbs * 0.3),
                fat: Math.round(this.nutritionGoals.fat * 0.25)
            },
            lunch: {
                name: 'Balanced Midday Meal',
                description: 'Nutrient-dense lunch for sustained energy',
                calories: Math.round(basePlan.dailyCalories * 0.35),
                protein: Math.round(this.nutritionGoals.protein * 0.35),
                carbs: Math.round(this.nutritionGoals.carbs * 0.4),
                fat: Math.round(this.nutritionGoals.fat * 0.35)
            },
            dinner: {
                name: 'Evening Nourishment',
                description: 'Satisfying dinner with quality nutrients',
                calories: Math.round(basePlan.dailyCalories * 0.3),
                protein: Math.round(this.nutritionGoals.protein * 0.3),
                carbs: Math.round(this.nutritionGoals.carbs * 0.25),
                fat: Math.round(this.nutritionGoals.fat * 0.3)
            },
            snacks: {
                name: 'Smart Snacking',
                description: 'Healthy snacks to bridge meal gaps',
                calories: Math.round(basePlan.dailyCalories * 0.1),
                protein: Math.round(this.nutritionGoals.protein * 0.05),
                carbs: Math.round(this.nutritionGoals.carbs * 0.05),
                fat: Math.round(this.nutritionGoals.fat * 0.1)
            },
            totals: {
                calories: basePlan.dailyCalories,
                protein: this.nutritionGoals.protein,
                carbs: this.nutritionGoals.carbs,
                fat: this.nutritionGoals.fat
            }
        };
    },

    /**
     * Display nutrition progress tracking
     */
    displayNutritionProgress() {
        const container = document.getElementById('nutrition-progress');
        if (!container) return;

        // Simulate current day's consumption (in a real app, this would be user-logged data)
        const currentIntake = this.getTodaysIntake();
        
        container.innerHTML = `
            <div class="nutrition-item">
                <div class="d-flex justify-content-between">
                    <span><i class="fas fa-fire text-danger me-2"></i>Calories</span>
                    <span><strong>${currentIntake.calories}</strong> / ${this.nutritionGoals.calories}</span>
                </div>
                <div class="nutrition-progress-bar">
                    <div class="nutrition-progress-fill" 
                         style="width: ${Math.min(100, (currentIntake.calories / this.nutritionGoals.calories) * 100)}%; background-color: #dc3545;"></div>
                </div>
            </div>
            
            <div class="nutrition-item">
                <div class="d-flex justify-content-between">
                    <span><i class="fas fa-drumstick-bite text-primary me-2"></i>Protein</span>
                    <span><strong>${currentIntake.protein}g</strong> / ${this.nutritionGoals.protein}g</span>
                </div>
                <div class="nutrition-progress-bar">
                    <div class="nutrition-progress-fill protein-progress" 
                         style="width: ${Math.min(100, (currentIntake.protein / this.nutritionGoals.protein) * 100)}%;"></div>
                </div>
            </div>
            
            <div class="nutrition-item">
                <div class="d-flex justify-content-between">
                    <span><i class="fas fa-bread-slice text-warning me-2"></i>Carbs</span>
                    <span><strong>${currentIntake.carbs}g</strong> / ${this.nutritionGoals.carbs}g</span>
                </div>
                <div class="nutrition-progress-bar">
                    <div class="nutrition-progress-fill carbs-progress" 
                         style="width: ${Math.min(100, (currentIntake.carbs / this.nutritionGoals.carbs) * 100)}%;"></div>
                </div>
            </div>
            
            <div class="nutrition-item">
                <div class="d-flex justify-content-between">
                    <span><i class="fas fa-seedling text-success me-2"></i>Fat</span>
                    <span><strong>${currentIntake.fat}g</strong> / ${this.nutritionGoals.fat}g</span>
                </div>
                <div class="nutrition-progress-bar">
                    <div class="nutrition-progress-fill fat-progress" 
                         style="width: ${Math.min(100, (currentIntake.fat / this.nutritionGoals.fat) * 100)}%;"></div>
                </div>
            </div>
            
            <div class="nutrition-item">
                <div class="d-flex justify-content-between">
                    <span><i class="fas fa-tint text-info me-2"></i>Water</span>
                    <span><strong>${currentIntake.water}</strong> / ${this.nutritionGoals.water} cups</span>
                </div>
                <div class="nutrition-progress-bar">
                    <div class="nutrition-progress-fill" 
                         style="width: ${Math.min(100, (currentIntake.water / this.nutritionGoals.water) * 100)}%; background-color: #17a2b8;"></div>
                </div>
            </div>
            
            <div class="mt-3">
                <small class="text-muted">
                    <i class="fas fa-info-circle me-1"></i>
                    Track your meals and water intake for more accurate progress monitoring.
                </small>
            </div>
        `;
    },

    /**
     * Get today's simulated intake (in real app, this would come from user logging)
     */
    getTodaysIntake() {
        // Simulate partial day consumption
        const completionRate = 0.6; // 60% of daily goals consumed
        
        return {
            calories: Math.round(this.nutritionGoals.calories * completionRate),
            protein: Math.round(this.nutritionGoals.protein * completionRate),
            carbs: Math.round(this.nutritionGoals.carbs * completionRate),
            fat: Math.round(this.nutritionGoals.fat * completionRate),
            water: Math.round(this.nutritionGoals.water * 0.5) // Usually behind on water
        };
    },

    /**
     * Display quick healthy recipes
     */
    displayQuickRecipes() {
        const container = document.getElementById('quick-recipes');
        if (!container) return;

        // Show first 3 recipes
        const recipesToShow = this.quickRecipes.slice(0, 3);
        
        container.innerHTML = recipesToShow.map(recipe => `
            <div class="recipe-card mb-3" onclick="MealPlanner.showRecipeModal('${recipe.id}')">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h6 class="mb-1">${recipe.name}</h6>
                        <small class="text-muted">
                            <i class="fas fa-clock me-1"></i>${recipe.prepTime} min
                        </small>
                    </div>
                    <div class="text-end">
                        <small class="fw-bold text-primary">${recipe.calories} cal</small>
                    </div>
                </div>
                <div class="recipe-tags mt-2">
                    ${recipe.tags.map(tag => `<span class="badge bg-light text-dark me-1">${tag}</span>`).join('')}
                </div>
            </div>
        `).join('') + `
            <div class="text-center mt-3">
                <button class="btn btn-outline-primary btn-sm" onclick="MealPlanner.showAllRecipes()">
                    <i class="fas fa-list me-2"></i>View All Recipes
                </button>
            </div>
        `;
    },

    /**
     * Generate meal calendar for the week
     */
    generateMealCalendar() {
        const container = document.getElementById('meal-calendar');
        if (!container) return;

        const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const today = new Date();
        
        // Get start of current week (Sunday)
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay());

        container.innerHTML = weekDays.map((day, index) => {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + index);
            const isToday = date.toDateString() === today.toDateString();
            
            const dayPlan = this.currentWeekPlan[date.toDateString()] || this.generateDailyMealPlan();
            
            return `
                <div class="calendar-day ${isToday ? 'today' : ''}" onclick="MealPlanner.showDayMealPlan('${date.toDateString()}')">
                    <div class="fw-bold">${day}</div>
                    <div class="small">${date.getDate()}</div>
                    <div class="mt-2 small">
                        <div>🌅 ${this.truncateText(dayPlan.breakfast.name, 15)}</div>
                        <div>🌞 ${this.truncateText(dayPlan.lunch.name, 15)}</div>
                        <div>🌙 ${this.truncateText(dayPlan.dinner.name, 15)}</div>
                    </div>
                    <div class="mt-2">
                        <small class="badge bg-light text-dark">${dayPlan.totals.calories} cal</small>
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Truncate text for display
     */
    truncateText(text, maxLength) {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength - 3) + '...';
    },

    /**
     * Show recipe modal
     */
    showRecipeModal(recipeId) {
        const recipe = this.quickRecipes.find(r => r.id === recipeId);
        if (!recipe) return;

        // Create modal if it doesn't exist
        let modal = document.getElementById('recipeModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal fade';
            modal.id = 'recipeModal';
            modal.innerHTML = `
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="recipeModalLabel">Recipe Details</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="recipeModalBody">
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary" onclick="MealPlanner.addToMealPlan('${recipeId}')">Add to Meal Plan</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        const modalLabel = document.getElementById('recipeModalLabel');
        const modalBody = document.getElementById('recipeModalBody');
        
        modalLabel.textContent = recipe.name;
        modalBody.innerHTML = `
            <div class="row">
                <div class="col-md-8">
                    <div class="recipe-details">
                        <div class="mb-3">
                            <div class="row g-3">
                                <div class="col-3 text-center">
                                    <h5 class="text-primary">${recipe.prepTime}</h5>
                                    <small class="text-muted">Minutes</small>
                                </div>
                                <div class="col-3 text-center">
                                    <h5 class="text-success">${recipe.calories}</h5>
                                    <small class="text-muted">Calories</small>
                                </div>
                                <div class="col-3 text-center">
                                    <h5 class="text-info">${recipe.protein}g</h5>
                                    <small class="text-muted">Protein</small>
                                </div>
                                <div class="col-3 text-center">
                                    <h5 class="text-warning">${recipe.carbs}g</h5>
                                    <small class="text-muted">Carbs</small>
                                </div>
                            </div>
                        </div>
                        
                        <h6><i class="fas fa-shopping-basket me-2"></i>Ingredients</h6>
                        <ul class="mb-3">
                            ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                        </ul>
                        
                        <h6><i class="fas fa-list-ol me-2"></i>Instructions</h6>
                        <ol class="mb-3">
                            ${recipe.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                        </ol>
                    </div>
                </div>
                
                <div class="col-md-4">
                    <div class="nutrition-panel">
                        <h6><i class="fas fa-chart-pie me-2"></i>Nutrition Facts</h6>
                        <div class="nutrition-item mb-2">
                            <div class="d-flex justify-content-between">
                                <span>Protein</span>
                                <span><strong>${recipe.protein}g</strong></span>
                            </div>
                        </div>
                        <div class="nutrition-item mb-2">
                            <div class="d-flex justify-content-between">
                                <span>Carbohydrates</span>
                                <span><strong>${recipe.carbs}g</strong></span>
                            </div>
                        </div>
                        <div class="nutrition-item mb-2">
                            <div class="d-flex justify-content-between">
                                <span>Fat</span>
                                <span><strong>${recipe.fat}g</strong></span>
                            </div>
                        </div>
                        <div class="nutrition-item mb-3">
                            <div class="d-flex justify-content-between">
                                <span><strong>Total Calories</strong></span>
                                <span><strong>${recipe.calories}</strong></span>
                            </div>
                        </div>
                        
                        <div class="recipe-tags">
                            <h6>Tags</h6>
                            ${recipe.tags.map(tag => `<span class="badge bg-primary me-1 mb-1">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Show the modal
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    },

    /**
     * Show all recipes
     */
    showAllRecipes() {
        // Create recipes modal
        let modal = document.getElementById('allRecipesModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal fade';
            modal.id = 'allRecipesModal';
            modal.innerHTML = `
                <div class="modal-dialog modal-xl">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Quick Healthy Recipes</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="row g-3" id="allRecipesContainer">
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        const container = document.getElementById('allRecipesContainer');
        container.innerHTML = this.quickRecipes.map(recipe => `
            <div class="col-md-6 col-lg-4">
                <div class="card h-100" onclick="MealPlanner.showRecipeModal('${recipe.id}')">
                    <div class="card-body">
                        <h6 class="card-title">${recipe.name}</h6>
                        <div class="mb-2">
                            <small class="text-muted">
                                <i class="fas fa-clock me-1"></i>${recipe.prepTime} min • 
                                <i class="fas fa-fire me-1"></i>${recipe.calories} cal
                            </small>
                        </div>
                        <div class="recipe-tags">
                            ${recipe.tags.slice(0, 3).map(tag => `<span class="badge bg-light text-dark me-1">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    },

    /**
     * Add recipe to meal plan
     */
    addToMealPlan(recipeId) {
        const recipe = this.quickRecipes.find(r => r.id === recipeId);
        if (!recipe) return;

        // For now, just show success message
        // In a full implementation, this would allow user to select which meal and day
        showSuccessMessage(`${recipe.name} added to your meal plan suggestions!`);
    },

    /**
     * Show day meal plan
     */
    showDayMealPlan(dateString) {
        const date = new Date(dateString);
        const dayPlan = this.currentWeekPlan[dateString] || this.generateDailyMealPlan();
        
        // Create day plan modal
        let modal = document.getElementById('dayPlanModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal fade';
            modal.id = 'dayPlanModal';
            modal.innerHTML = `
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="dayPlanModalLabel">Day Meal Plan</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="dayPlanModalBody">
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Customize Plan</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        const modalLabel = document.getElementById('dayPlanModalLabel');
        const modalBody = document.getElementById('dayPlanModalBody');
        
        modalLabel.textContent = `Meal Plan - ${date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`;
        modalBody.innerHTML = `
            <div class="row g-3">
                <div class="col-md-6">
                    <div class="meal-detail-card">
                        <h6><i class="fas fa-sun text-warning me-2"></i>Breakfast</h6>
                        <h5>${dayPlan.breakfast.name}</h5>
                        <p class="text-muted">${dayPlan.breakfast.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary">${dayPlan.breakfast.calories} cal</span>
                            <span class="badge bg-info">${dayPlan.breakfast.protein}g protein</span>
                            <span class="badge bg-warning">${dayPlan.breakfast.carbs}g carbs</span>
                            <span class="badge bg-success">${dayPlan.breakfast.fat}g fat</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="meal-detail-card">
                        <h6><i class="fas fa-sun text-info me-2"></i>Lunch</h6>
                        <h5>${dayPlan.lunch.name}</h5>
                        <p class="text-muted">${dayPlan.lunch.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary">${dayPlan.lunch.calories} cal</span>
                            <span class="badge bg-info">${dayPlan.lunch.protein}g protein</span>
                            <span class="badge bg-warning">${dayPlan.lunch.carbs}g carbs</span>
                            <span class="badge bg-success">${dayPlan.lunch.fat}g fat</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="meal-detail-card">
                        <h6><i class="fas fa-moon text-primary me-2"></i>Dinner</h6>
                        <h5>${dayPlan.dinner.name}</h5>
                        <p class="text-muted">${dayPlan.dinner.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary">${dayPlan.dinner.calories} cal</span>
                            <span class="badge bg-info">${dayPlan.dinner.protein}g protein</span>
                            <span class="badge bg-warning">${dayPlan.dinner.carbs}g carbs</span>
                            <span class="badge bg-success">${dayPlan.dinner.fat}g fat</span>
                        </div>
                    </div>
                </div>
                
                <div class="col-md-6">
                    <div class="meal-detail-card">
                        <h6><i class="fas fa-cookie-bite text-success me-2"></i>Snacks</h6>
                        <h5>${dayPlan.snacks.name}</h5>
                        <p class="text-muted">${dayPlan.snacks.description}</p>
                        <div class="nutrition-summary">
                            <span class="badge bg-primary">${dayPlan.snacks.calories} cal</span>
                            <span class="badge bg-info">${dayPlan.snacks.protein}g protein</span>
                            <span class="badge bg-warning">${dayPlan.snacks.carbs}g carbs</span>
                            <span class="badge bg-success">${dayPlan.snacks.fat}g fat</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="daily-summary mt-4">
                <div class="alert alert-primary">
                    <h6>Daily Summary</h6>
                    <div class="row">
                        <div class="col-3 text-center">
                            <strong>${dayPlan.totals.calories}</strong><br>
                            <small>Total Calories</small>
                        </div>
                        <div class="col-3 text-center">
                            <strong>${dayPlan.totals.protein}g</strong><br>
                            <small>Protein</small>
                        </div>
                        <div class="col-3 text-center">
                            <strong>${dayPlan.totals.carbs}g</strong><br>
                            <small>Carbohydrates</small>
                        </div>
                        <div class="col-3 text-center">
                            <strong>${dayPlan.totals.fat}g</strong><br>
                            <small>Fat</small>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    },

    /**
     * Save meal plan data
     */
    saveMealPlanData() {
        const mealPlanData = {
            currentWeekPlan: this.currentWeekPlan,
            nutritionGoals: this.nutritionGoals,
            dailyNutrition: this.dailyNutrition
        };
        
        StorageManager.setItem(StorageManager.KEYS.MEAL_PLANS, mealPlanData);
    },

    /**
     * Get meal recommendations based on workout schedule
     */
    getMealRecommendationsForWorkout(workoutType, timing) {
        const recommendations = {
            'pre-workout': {
                'cardio': 'Light carbohydrates like banana or oatmeal 30-60 minutes before workout',
                'strength': 'Balanced meal with protein and carbs 1-2 hours before training',
                'hiit': 'Small snack with easily digestible carbs 30 minutes prior'
            },
            'post-workout': {
                'cardio': 'Protein and carbs within 30 minutes to aid recovery',
                'strength': 'High protein meal with complex carbs within 2 hours',
                'hiit': 'Protein shake with fruit for quick recovery'
            }
        };

        return recommendations[timing] && recommendations[timing][workoutType] ? 
               recommendations[timing][workoutType] : 
               'Stay hydrated and eat a balanced meal appropriate to your goals';
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MealPlanner;
}
