/**
 * Workout Plans Module for FitLife Pro
 * Handles workout plan generation, filtering, and management
 */

const WorkoutPlans = {
    workoutPlans: [],
    filteredPlans: [],
    personalizedPlans: [],
    currentFilter: 'all',

    /**
     * Initialize the workout plans module
     */
    init() {
        console.log('WorkoutPlans: Initializing...');
        this.loadWorkoutPlans();
        this.setupEventListeners();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Filter buttons
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterWorkouts(e.target.dataset.filter);
            });
        });
    },

    /**
     * Load and display workout plans
     */
    loadWorkoutPlans() {
        // Get user data for personalization
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        
        // Generate workout plans based on user profile
        this.workoutPlans = this.generateWorkoutPlans(userData);
        this.filteredPlans = [...this.workoutPlans];
        
        this.displayWorkoutPlans();
    },

    /**
     * Generate comprehensive workout plans
     * @param {object} userData - User data for personalization
     * @returns {array} Array of workout plans
     */
    generateWorkoutPlans(userData) {
        const plans = [];
        const bmi = userData.bmi;
        const profile = userData.profile;
        const preferences = userData.preferences || {};

        // Quick 5-minute workouts
        plans.push({
            id: 'morning-energy',
            title: 'Morning Energy Boost',
            duration: 5,
            difficulty: 'beginner',
            type: 'cardio',
            image: 'https://pixabay.com/get/ga3da44292628ea8c74b75f6018ca129ddfc50c3db3928fbfa0976ea6b3317c2318a22147356f7a457073bbd2636868ee3c9a6de3d5179199c6a67fd0b598f706_1280.jpg',
            description: 'Wake up your body with gentle movements to boost energy and circulation.',
            benefits: ['Increases alertness', 'Improves circulation', 'Enhances mood', 'Prepares body for the day'],
            calories: 25,
            exercises: [
                { name: 'Arm Circles', duration: 30, rest: 10, instructions: 'Large circles forward and backward' },
                { name: 'Neck Rolls', duration: 30, rest: 10, instructions: 'Gentle circular motion each direction' },
                { name: 'Shoulder Shrugs', duration: 30, rest: 10, instructions: 'Lift shoulders to ears, hold briefly' },
                { name: 'Torso Twists', duration: 30, rest: 10, instructions: 'Gentle rotation left and right' },
                { name: 'Marching in Place', duration: 60, rest: 10, instructions: 'Lift knees alternately, moderate pace' },
                { name: 'Deep Breathing', duration: 60, rest: 0, instructions: 'Inhale for 4, hold for 4, exhale for 6' }
            ]
        });

        plans.push({
            id: 'office-break',
            title: 'Office Break Stretch',
            duration: 5,
            difficulty: 'beginner',
            type: 'flexibility',
            image: 'https://pixabay.com/get/g3a9054180aeef97b77b18e9b272d7aabd94bf9b2e223cbb4c32b0d6b4b18800faa1b53a02dc68a6d9e243dc6c37fe3415383a0fcdd1ee2178b4232e988a88450_1280.jpg',
            description: 'Perfect desk-side stretches to relieve tension and improve posture.',
            benefits: ['Reduces muscle tension', 'Improves posture', 'Increases focus', 'Prevents stiffness'],
            calories: 15,
            exercises: [
                { name: 'Neck Stretch', duration: 30, rest: 5, instructions: 'Tilt head to each side, hold gently' },
                { name: 'Shoulder Blade Squeeze', duration: 30, rest: 5, instructions: 'Pull shoulder blades together' },
                { name: 'Seated Spinal Twist', duration: 30, rest: 5, instructions: 'Rotate upper body left and right' },
                { name: 'Wrist Circles', duration: 30, rest: 5, instructions: 'Circular motion both directions' },
                { name: 'Ankle Rolls', duration: 30, rest: 5, instructions: 'Lift feet and rotate ankles' },
                { name: 'Chest Opener', duration: 45, rest: 0, instructions: 'Clasp hands behind back, lift chest' }
            ]
        });

        // 10-minute workouts
        plans.push({
            id: 'hiit-blast',
            title: 'HIIT Energy Blast',
            duration: 10,
            difficulty: 'intermediate',
            type: 'hiit',
            image: 'https://pixabay.com/get/ge3474e395db78cdf2dc76b0c503222ed321436fcec3ce2be6d17a2a365fc67f90a97869b45804b3c725da5e57cc5c05f16c3e5318ba69b20356bef7897a29347_1280.jpg',
            description: 'High-intensity intervals to maximize calorie burn in minimal time.',
            benefits: ['Burns fat efficiently', 'Boosts metabolism', 'Improves cardiovascular health', 'Time-efficient'],
            calories: 80,
            exercises: [
                { name: 'Jumping Jacks', duration: 30, rest: 15, instructions: 'Full body jumping motion' },
                { name: 'Bodyweight Squats', duration: 30, rest: 15, instructions: 'Feet shoulder-width, lower to 90 degrees' },
                { name: 'Push-ups', duration: 30, rest: 15, instructions: 'Full plank position, modify on knees if needed' },
                { name: 'High Knees', duration: 30, rest: 15, instructions: 'Run in place, bring knees to waist level' },
                { name: 'Plank', duration: 30, rest: 15, instructions: 'Hold straight line from head to heels' },
                { name: 'Burpees', duration: 30, rest: 15, instructions: 'Squat, jump back, push-up, jump forward, jump up' },
                { name: 'Mountain Climbers', duration: 30, rest: 15, instructions: 'Plank position, alternate bringing knees to chest' },
                { name: 'Cool Down Walk', duration: 60, rest: 0, instructions: 'Walk in place, gradually slow pace' }
            ]
        });

        plans.push({
            id: 'core-strength',
            title: 'Core Strengthener',
            duration: 10,
            difficulty: 'intermediate',
            type: 'strength',
            image: 'https://pixabay.com/get/g49469e1ca66c2fd3d6dd07462aca07f7e864b133e86c7ee042fdede8e47f963d663920e52b4a7f464c8a90e7629aa8420af1b97a58e4ee15eb6a12aee1d6e89d_1280.jpg',
            description: 'Target your core muscles for better stability and strength.',
            benefits: ['Strengthens core muscles', 'Improves posture', 'Reduces back pain', 'Enhances stability'],
            calories: 55,
            exercises: [
                { name: 'Plank', duration: 45, rest: 15, instructions: 'Hold straight line, engage core' },
                { name: 'Bicycle Crunches', duration: 45, rest: 15, instructions: 'Alternate elbow to opposite knee' },
                { name: 'Russian Twists', duration: 45, rest: 15, instructions: 'Lean back, rotate torso side to side' },
                { name: 'Dead Bug', duration: 45, rest: 15, instructions: 'On back, opposite arm and leg extensions' },
                { name: 'Bird Dog', duration: 45, rest: 15, instructions: 'On hands and knees, extend opposite limbs' },
                { name: 'Side Plank (each side)', duration: 30, rest: 15, instructions: 'Hold on side, straight line body' },
                { name: 'Leg Raises', duration: 45, rest: 0, instructions: 'Lie on back, lift straight legs up and down' }
            ]
        });

        // 15-minute comprehensive workouts
        plans.push({
            id: 'full-body-strength',
            title: 'Full Body Strength',
            duration: 15,
            difficulty: 'intermediate',
            type: 'strength',
            image: 'https://pixabay.com/get/gdb524aabbfa971088876e5648c17c0d6e2a87c220385b5ed8b2d394ef739397aad784686e0baa60665e635eb3da79434e58e575009e5e7b1dcdbbcf9e0e7efe1_1280.jpg',
            description: 'Comprehensive strength training targeting all major muscle groups.',
            benefits: ['Builds lean muscle', 'Increases metabolism', 'Improves bone density', 'Enhances functional strength'],
            calories: 120,
            exercises: [
                { name: 'Warm-up Arm Swings', duration: 60, rest: 0, instructions: 'Large arm circles and swings' },
                { name: 'Squats', duration: 45, rest: 15, instructions: 'Feet shoulder-width, lower until thighs parallel' },
                { name: 'Push-ups', duration: 45, rest: 15, instructions: 'Full plank or modified, chest to floor' },
                { name: 'Lunges', duration: 45, rest: 15, instructions: 'Step forward, lower back knee toward ground' },
                { name: 'Pike Push-ups', duration: 45, rest: 15, instructions: 'Downward dog position, lower head toward hands' },
                { name: 'Single-leg Glute Bridges', duration: 45, rest: 15, instructions: 'One foot up, lift hips with other leg' },
                { name: 'Tricep Dips', duration: 45, rest: 15, instructions: 'Use chair or bench, lower and raise body' },
                { name: 'Wall Sit', duration: 45, rest: 15, instructions: 'Back against wall, slide down to 90 degrees' },
                { name: 'Plank to Downward Dog', duration: 45, rest: 15, instructions: 'Flow between plank and downward dog' },
                { name: 'Cool Down Stretches', duration: 120, rest: 0, instructions: 'Full body stretching routine' }
            ]
        });

        plans.push({
            id: 'cardio-endurance',
            title: 'Cardio Endurance Builder',
            duration: 15,
            difficulty: 'intermediate',
            type: 'cardio',
            image: 'https://pixabay.com/get/g3409731b2399bd89b3f41f81aa4c02d9a63c0f2da02476c7c1fff17c63a7725fa09d4f7dbac18e01040ade11cffb084e1de90f43f96328511783158004f3283c_1280.jpg',
            description: 'Boost cardiovascular endurance with varied cardio exercises.',
            benefits: ['Improves heart health', 'Increases stamina', 'Burns calories', 'Enhances oxygen efficiency'],
            calories: 140,
            exercises: [
                { name: 'Light Jogging in Place', duration: 90, rest: 30, instructions: 'Moderate pace, soft landing' },
                { name: 'Jumping Jacks', duration: 60, rest: 30, instructions: 'Full range of motion' },
                { name: 'Step-ups', duration: 60, rest: 30, instructions: 'Use stairs or sturdy platform' },
                { name: 'High Knees', duration: 60, rest: 30, instructions: 'Bring knees up high, fast pace' },
                { name: 'Butt Kickers', duration: 60, rest: 30, instructions: 'Kick heels toward glutes' },
                { name: 'Side Shuffles', duration: 60, rest: 30, instructions: 'Lateral movement, stay low' },
                { name: 'Boxing Jabs', duration: 60, rest: 30, instructions: 'Punch forward alternating arms' },
                { name: 'Cross-country Skiers', duration: 60, rest: 30, instructions: 'Opposite arm and leg movements' },
                { name: 'Walking Recovery', duration: 120, rest: 0, instructions: 'Slow walk, deep breathing' }
            ]
        });

        // BMI-specific recommendations
        if (bmi) {
            if (bmi < 18.5) {
                // Underweight - focus on strength building
                plans.push({
                    id: 'muscle-builder',
                    title: 'Muscle Building Focus',
                    duration: 15,
                    difficulty: 'beginner',
                    type: 'strength',
                    image: 'https://pixabay.com/get/gaffdf170988f99344dbef286fc119b00fd486c997af3efa87e07b8d57473437f645c9c2b98060506b6c7314347de98b08ee2aa65051f7116dbd52073dd8ca31b_1280.jpg',
                    description: 'Designed to help build lean muscle mass and strength.',
                    benefits: ['Increases muscle mass', 'Improves strength', 'Boosts appetite', 'Enhances body composition'],
                    calories: 100,
                    bmiSpecific: true,
                    exercises: [
                        { name: 'Wall Push-ups', duration: 45, rest: 15, instructions: 'Stand arm\'s length from wall, push in and out' },
                        { name: 'Chair Squats', duration: 45, rest: 15, instructions: 'Sit and stand from chair slowly' },
                        { name: 'Assisted Lunges', duration: 45, rest: 15, instructions: 'Use wall for balance if needed' },
                        { name: 'Isometric Holds', duration: 30, rest: 15, instructions: 'Hold squat position, build strength' },
                        { name: 'Resistance Band Rows', duration: 45, rest: 15, instructions: 'Pull band toward chest, squeeze shoulder blades' },
                        { name: 'Calf Raises', duration: 45, rest: 15, instructions: 'Rise up on toes, lower slowly' },
                        { name: 'Modified Planks', duration: 30, rest: 15, instructions: 'On knees or incline, build up strength' },
                        { name: 'Gentle Stretching', duration: 180, rest: 0, instructions: 'Focus on major muscle groups' }
                    ]
                });
            } else if (bmi >= 30) {
                // Obese - low impact focus
                plans.push({
                    id: 'low-impact-starter',
                    title: 'Low Impact Starter',
                    duration: 10,
                    difficulty: 'beginner',
                    type: 'low-impact',
                    image: 'https://pixabay.com/get/gded497a90eb1199d2af59486f76ff4e91019899715cd23ecec8eb11944860c07b5b6da387af4300dd005fd9c9aa6f3f1ab4d3a29df570909f8b5fcb6434dd5f4_1280.jpg',
                    description: 'Gentle, joint-friendly exercises to start your fitness journey.',
                    benefits: ['Protects joints', 'Builds stamina gradually', 'Improves mobility', 'Safe for beginners'],
                    calories: 45,
                    bmiSpecific: true,
                    exercises: [
                        { name: 'Seated Arm Raises', duration: 45, rest: 15, instructions: 'Raise arms overhead while seated' },
                        { name: 'Seated Leg Extensions', duration: 45, rest: 15, instructions: 'Extend one leg at a time' },
                        { name: 'Gentle Marching', duration: 60, rest: 15, instructions: 'March in place, comfortable pace' },
                        { name: 'Seated Torso Twists', duration: 45, rest: 15, instructions: 'Rotate upper body left and right' },
                        { name: 'Ankle Pumps', duration: 45, rest: 15, instructions: 'Flex and point feet alternately' },
                        { name: 'Standing Back Extensions', duration: 30, rest: 15, instructions: 'Gentle arch backward with hands on lower back' },
                        { name: 'Deep Breathing Exercise', duration: 90, rest: 0, instructions: 'Focus on full, deep breaths' }
                    ]
                });
            }
        }

        // Advanced workout for experienced users
        plans.push({
            id: 'advanced-athlete',
            title: 'Advanced Athletic Training',
            duration: 15,
            difficulty: 'advanced',
            type: 'hiit',
            image: 'https://pixabay.com/get/g5948e8e8f00feef2f8a2fd57674a54519c9a78b595a2d24a267a875c8b9281244fec4924034c187b0e4065e0864e4112980b72aea6ae5644f5317478ea16257c_1280.jpg',
            description: 'High-intensity training for experienced athletes and fitness enthusiasts.',
            benefits: ['Maximizes performance', 'Advanced conditioning', 'Elite level training', 'Competition preparation'],
            calories: 180,
            exercises: [
                { name: 'Explosive Jump Squats', duration: 45, rest: 15, instructions: 'Maximum height, soft landing' },
                { name: 'Plyometric Push-ups', duration: 45, rest: 15, instructions: 'Explosive push, hands leave ground' },
                { name: 'Single-leg Burpees', duration: 30, rest: 15, instructions: 'Alternate legs each rep' },
                { name: 'Tuck Jumps', duration: 30, rest: 15, instructions: 'Bring knees to chest mid-air' },
                { name: 'Hindu Push-ups', duration: 45, rest: 15, instructions: 'Flow from plank to upward dog' },
                { name: 'Jump Lunges', duration: 45, rest: 15, instructions: 'Switch legs in mid-air' },
                { name: 'Pistol Squats (assisted)', duration: 30, rest: 15, instructions: 'Single leg squat, use support if needed' },
                { name: 'Bear Crawl', duration: 45, rest: 15, instructions: 'Move forward and backward on hands and feet' },
                { name: 'Dynamic Recovery', duration: 90, rest: 0, instructions: 'Active stretching and movement' }
            ]
        });

        return plans;
    },

    /**
     * Generate personalized plans based on user assessment
     * @param {object} userData - Complete user data
     */
    generatePersonalizedPlans(userData) {
        const { bmi, profile, goals, preferences } = userData;
        const bmiCategory = this.getBMICategory(bmi);
        
        console.log('Generating personalized plans for:', { bmi, goals, preferences });
        
        // Clear existing personalized plans
        this.personalizedPlans = [];
        
        // Generate plans based on goals and preferences
        if (goals.includes('weight-loss')) {
            this.personalizedPlans.push(this.createWeightLossPlan(bmiCategory, preferences));
        }
        
        if (goals.includes('muscle-gain')) {
            this.personalizedPlans.push(this.createMuscleGainPlan(bmiCategory, preferences));
        }
        
        if (goals.includes('endurance')) {
            this.personalizedPlans.push(this.createEndurancePlan(bmiCategory, preferences));
        }
        
        if (goals.includes('flexibility')) {
            this.personalizedPlans.push(this.createFlexibilityPlan(bmiCategory, preferences));
        }
        
        if (goals.includes('strength')) {
            this.personalizedPlans.push(this.createStrengthPlan(bmiCategory, preferences));
        }
        
        if (goals.includes('wellness')) {
            this.personalizedPlans.push(this.createWellnessPlan(bmiCategory, preferences));
        }
        
        // Add personalized plans to main plans array
        this.workoutPlans = [...this.workoutPlans.filter(p => !p.personalized), ...this.personalizedPlans];
        this.filteredPlans = [...this.workoutPlans];
        
        // Store personalized plans
        StorageManager.setItem('personalized_workout_plans', this.personalizedPlans);
        
        this.displayWorkoutPlans();
    },

    /**
     * Create weight loss focused plan
     */
    createWeightLossPlan(bmiCategory, preferences) {
        return {
            id: 'personalized-weight-loss',
            title: 'Your Weight Loss Plan',
            duration: 12,
            difficulty: bmiCategory === 'obese' ? 'beginner' : 'intermediate',
            type: 'fat-burning',
            personalized: true,
            image: 'https://pixabay.com/get/ge3474e395db78cdf2dc76b0c503222ed321436fcec3ce2be6d17a2a365fc67f90a97869b45804b3c725da5e57cc5c05f16c3e5318ba69b20356bef7897a29347_1280.jpg',
            description: 'Customized fat-burning workout designed for your BMI category and preferences.',
            benefits: ['Targets fat loss', 'Boosts metabolism', 'Preserves muscle mass', 'Improves cardiovascular health'],
            calories: bmiCategory === 'obese' ? 75 : 110,
            exercises: this.generateFatBurningExercises(bmiCategory, preferences)
        };
    },

    /**
     * Create muscle gain focused plan
     */
    createMuscleGainPlan(bmiCategory, preferences) {
        return {
            id: 'personalized-muscle-gain',
            title: 'Your Muscle Building Plan',
            duration: 15,
            difficulty: 'intermediate',
            type: 'strength',
            personalized: true,
            image: 'https://pixabay.com/get/gdb524aabbfa971088876e5648c17c0d6e2a87c220385b5ed8b2d394ef739397aad784686e0baa60665e635eb3da79434e58e575009e5e7b1dcdbbcf9e0e7efe1_1280.jpg',
            description: 'Strength-focused routine designed to build lean muscle mass.',
            benefits: ['Builds muscle mass', 'Increases strength', 'Improves bone density', 'Boosts metabolism'],
            calories: 90,
            exercises: this.generateMuscleGainExercises(bmiCategory, preferences)
        };
    },

    /**
     * Generate fat burning exercises based on BMI category
     */
    generateFatBurningExercises(bmiCategory, preferences) {
        const isLowImpact = bmiCategory === 'obese' || preferences.exerciseTypes.includes('low-impact');
        
        if (isLowImpact) {
            return [
                { name: 'Warm-up Walk', duration: 90, rest: 0, instructions: 'Gentle pace to prepare body' },
                { name: 'Seated Leg Raises', duration: 45, rest: 15, instructions: 'Lift legs alternately while seated' },
                { name: 'Arm Circles', duration: 45, rest: 15, instructions: 'Large circles, both directions' },
                { name: 'Standing Side Bends', duration: 45, rest: 15, instructions: 'Gentle side-to-side bending' },
                { name: 'Wall Push-ups', duration: 45, rest: 15, instructions: 'Push against wall, arm\'s length away' },
                { name: 'Seated Twists', duration: 45, rest: 15, instructions: 'Rotate torso left and right' },
                { name: 'Gentle Step-touch', duration: 60, rest: 15, instructions: 'Step side to side with arms' },
                { name: 'Cool Down Stretches', duration: 120, rest: 0, instructions: 'Focus on muscles used' }
            ];
        } else {
            return [
                { name: 'Dynamic Warm-up', duration: 60, rest: 0, instructions: 'Arm swings, leg swings, light movement' },
                { name: 'Interval Jumping Jacks', duration: 45, rest: 15, instructions: 'High intensity, full range' },
                { name: 'Squat Pulses', duration: 45, rest: 15, instructions: 'Small pulses at bottom of squat' },
                { name: 'Mountain Climbers', duration: 45, rest: 15, instructions: 'Fast alternating knee drives' },
                { name: 'Push-up to T', duration: 45, rest: 15, instructions: 'Push-up then rotate to side plank' },
                { name: 'High Knees', duration: 45, rest: 15, instructions: 'Drive knees up high, fast pace' },
                { name: 'Burpee Modifications', duration: 45, rest: 15, instructions: 'Step back instead of jump if needed' },
                { name: 'Recovery Walk', duration: 90, rest: 0, instructions: 'Gradual cool down with deep breathing' }
            ];
        }
    },

    /**
     * Generate muscle gain exercises
     */
    generateMuscleGainExercises(bmiCategory, preferences) {
        return [
            { name: 'Dynamic Warm-up', duration: 90, rest: 0, instructions: 'Prepare muscles for strength work' },
            { name: 'Squats', duration: 60, rest: 20, instructions: 'Focus on form, control the movement' },
            { name: 'Push-ups (modified if needed)', duration: 60, rest: 20, instructions: 'Full range of motion' },
            { name: 'Lunges', duration: 60, rest: 20, instructions: 'Step forward, lower back knee' },
            { name: 'Pike Push-ups', duration: 45, rest: 20, instructions: 'Targets shoulders and upper body' },
            { name: 'Glute Bridges', duration: 60, rest: 20, instructions: 'Squeeze glutes at top' },
            { name: 'Tricep Dips', duration: 45, rest: 20, instructions: 'Use chair or bench' },
            { name: 'Plank Hold', duration: 45, rest: 20, instructions: 'Maintain straight line' },
            { name: 'Calf Raises', duration: 45, rest: 20, instructions: 'Rise up slowly, control descent' },
            { name: 'Stretching Cool-down', duration: 120, rest: 0, instructions: 'Focus on muscles worked' }
        ];
    },

    /**
     * Create endurance plan
     */
    createEndurancePlan(bmiCategory, preferences) {
        return {
            id: 'personalized-endurance',
            title: 'Your Endurance Builder',
            duration: 15,
            difficulty: 'intermediate',
            type: 'cardio',
            personalized: true,
            image: 'https://pixabay.com/get/g3409731b2399bd89b3f41f81aa4c02d9a63c0f2da02476c7c1fff17c63a7725fa09d4f7dbac18e01040ade11cffb084e1de90f43f96328511783158004f3283c_1280.jpg',
            description: 'Progressive cardio routine to build cardiovascular endurance.',
            benefits: ['Improves stamina', 'Strengthens heart', 'Increases oxygen efficiency', 'Builds mental toughness'],
            calories: 125,
            exercises: [
                { name: 'Warm-up Jog', duration: 120, rest: 0, instructions: 'Easy pace, prepare cardiovascular system' },
                { name: 'Interval Training', duration: 45, rest: 15, instructions: 'Alternate high and moderate intensity' },
                { name: 'Step-ups', duration: 60, rest: 20, instructions: 'Use stairs or platform, steady rhythm' },
                { name: 'Jumping Jacks', duration: 60, rest: 20, instructions: 'Maintain steady pace' },
                { name: 'High Knees', duration: 45, rest: 15, instructions: 'Drive knees up, pump arms' },
                { name: 'Butt Kickers', duration: 45, rest: 15, instructions: 'Heel to glute contact' },
                { name: 'Cross-training Movement', duration: 60, rest: 20, instructions: 'Varied movement patterns' },
                { name: 'Steady State Cardio', duration: 90, rest: 0, instructions: 'Maintain moderate intensity' },
                { name: 'Cool Down Walk', duration: 120, rest: 0, instructions: 'Gradual heart rate reduction' }
            ]
        };
    },

    /**
     * Create flexibility plan
     */
    createFlexibilityPlan(bmiCategory, preferences) {
        return {
            id: 'personalized-flexibility',
            title: 'Your Flexibility Flow',
            duration: 15,
            difficulty: 'beginner',
            type: 'flexibility',
            personalized: true,
            image: 'https://pixabay.com/get/g6c555e327cce1ae3d51853603585a909e52727abc25ddd9d1dad7bcf2ae2a5bb047b638234be3e96f499fda5c10d10fade8495d133ff8f7fbc47328be8304048_1280.jpg',
            description: 'Comprehensive stretching routine to improve flexibility and mobility.',
            benefits: ['Increases range of motion', 'Reduces injury risk', 'Improves posture', 'Relieves muscle tension'],
            calories: 35,
            exercises: [
                { name: 'Gentle Warm-up', duration: 90, rest: 0, instructions: 'Light movement to warm muscles' },
                { name: 'Neck and Shoulder Rolls', duration: 60, rest: 10, instructions: 'Slow, controlled movements' },
                { name: 'Cat-Cow Stretches', duration: 60, rest: 10, instructions: 'On hands and knees, arch and round spine' },
                { name: 'Hip Circles', duration: 45, rest: 10, instructions: 'Standing, hands on hips, circle motion' },
                { name: 'Forward Fold', duration: 60, rest: 10, instructions: 'Reach toward toes, bent knees okay' },
                { name: 'Side Body Stretch', duration: 60, rest: 10, instructions: 'Reach one arm overhead, lean to side' },
                { name: 'Seated Spinal Twist', duration: 60, rest: 10, instructions: 'Gentle rotation each direction' },
                { name: 'Child\'s Pose', duration: 90, rest: 10, instructions: 'Kneel and reach arms forward' },
                { name: 'Final Relaxation', duration: 120, rest: 0, instructions: 'Deep breathing and body awareness' }
            ]
        };
    },

    /**
     * Create strength plan
     */
    createStrengthPlan(bmiCategory, preferences) {
        return {
            id: 'personalized-strength',
            title: 'Your Strength Builder',
            duration: 15,
            difficulty: 'intermediate',
            type: 'strength',
            personalized: true,
            image: 'https://pixabay.com/get/gaffdf170988f99344dbef286fc119b00fd486c997af3efa87e07b8d57473437f645c9c2b98060506b6c7314347de98b08ee2aa65051f7116dbd52073dd8ca31b_1280.jpg',
            description: 'Progressive strength training for functional movement patterns.',
            benefits: ['Builds functional strength', 'Improves daily activities', 'Increases bone density', 'Enhances metabolism'],
            calories: 105,
            exercises: this.generateMuscleGainExercises(bmiCategory, preferences)
        };
    },

    /**
     * Create wellness plan
     */
    createWellnessPlan(bmiCategory, preferences) {
        return {
            id: 'personalized-wellness',
            title: 'Your Wellness Routine',
            duration: 10,
            difficulty: 'beginner',
            type: 'wellness',
            personalized: true,
            image: 'https://pixabay.com/get/g8e29c0ed921c1c590b1d5ebedcebc8109d12353708dfa76867728748711be40fd12dbf36f8d25e87c853b4ad90ced807c8ad62c2afa579bdd88ed0b375440525_1280.jpg',
            description: 'Holistic approach combining gentle movement, breathing, and mindfulness.',
            benefits: ['Reduces stress', 'Improves mental clarity', 'Enhances mood', 'Promotes relaxation'],
            calories: 40,
            exercises: [
                { name: 'Mindful Breathing', duration: 90, rest: 0, instructions: 'Focus on deep, rhythmic breathing' },
                { name: 'Gentle Stretching', duration: 90, rest: 10, instructions: 'Slow, mindful movements' },
                { name: 'Balance Practice', duration: 60, rest: 10, instructions: 'Stand on one foot, use wall if needed' },
                { name: 'Tai Chi Movements', duration: 90, rest: 10, instructions: 'Slow, flowing arm movements' },
                { name: 'Body Scan', duration: 60, rest: 10, instructions: 'Notice tension, consciously relax' },
                { name: 'Gentle Twists', duration: 60, rest: 10, instructions: 'Seated or standing spinal rotation' },
                { name: 'Meditation Walk', duration: 90, rest: 10, instructions: 'Slow, mindful steps' },
                { name: 'Gratitude Practice', duration: 60, rest: 0, instructions: 'Reflect on positive aspects of health' }
            ]
        };
    },

    /**
     * Get BMI category for plan generation
     */
    getBMICategory(bmi) {
        if (bmi < 18.5) return 'underweight';
        if (bmi < 25) return 'normal';
        if (bmi < 30) return 'overweight';
        return 'obese';
    },

    /**
     * Filter workouts based on criteria
     * @param {string} filter - Filter criteria
     */
    filterWorkouts(filter) {
        this.currentFilter = filter;
        
        if (filter === 'all') {
            this.filteredPlans = [...this.workoutPlans];
        } else if (['5', '10', '15'].includes(filter)) {
            const duration = parseInt(filter);
            this.filteredPlans = this.workoutPlans.filter(plan => plan.duration === duration);
        } else if (['beginner', 'intermediate', 'advanced'].includes(filter)) {
            this.filteredPlans = this.workoutPlans.filter(plan => plan.difficulty === filter);
        } else {
            this.filteredPlans = this.workoutPlans.filter(plan => plan.type === filter);
        }
        
        this.displayWorkoutPlans();
    },

    /**
     * Display workout plans in the grid
     */
    displayWorkoutPlans() {
        const gridContainer = document.getElementById('workout-plans-grid');
        if (!gridContainer) return;
        
        if (this.filteredPlans.length === 0) {
            gridContainer.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="fas fa-search fa-3x text-muted mb-3"></i>
                    <h4>No workouts found</h4>
                    <p class="text-muted">Try adjusting your filters or complete your fitness assessment for personalized recommendations.</p>
                </div>
            `;
            return;
        }
        
        gridContainer.innerHTML = this.filteredPlans.map(plan => this.createWorkoutCard(plan)).join('');
    },

    /**
     * Create workout card HTML
     * @param {object} plan - Workout plan object
     * @returns {string} HTML string
     */
    createWorkoutCard(plan) {
        const difficultyColors = {
            beginner: 'success',
            intermediate: 'warning',
            advanced: 'danger'
        };
        
        return `
            <div class="col-lg-4 col-md-6 mb-4">
                <div class="workout-plan-card" data-workout-id="${plan.id}">
                    <div class="workout-plan-header">
                        <h5 class="mb-1">${plan.title}</h5>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="badge bg-light text-dark">
                                <i class="fas fa-clock me-1"></i>${plan.duration} min
                            </span>
                            <span class="badge bg-${difficultyColors[plan.difficulty]} difficulty-badge">
                                ${plan.difficulty}
                            </span>
                        </div>
                        ${plan.personalized ? '<span class="badge bg-warning mt-2"><i class="fas fa-star me-1"></i>Personalized</span>' : ''}
                    </div>
                    <div class="position-relative">
                        <img src="${plan.image}" alt="${plan.title}" class="card-img-top" style="height: 200px; object-fit: cover;">
                        <div class="position-absolute top-0 end-0 m-2">
                            <span class="badge bg-primary">
                                <i class="fas fa-fire me-1"></i>${plan.calories} cal
                            </span>
                        </div>
                    </div>
                    <div class="card-body">
                        <p class="card-text">${plan.description}</p>
                        <div class="mb-3">
                            <h6 class="mb-2"><i class="fas fa-star text-warning me-1"></i>Benefits:</h6>
                            <div class="d-flex flex-wrap gap-1">
                                ${plan.benefits.slice(0, 3).map(benefit => 
                                    `<span class="badge bg-light text-dark">${benefit}</span>`
                                ).join('')}
                            </div>
                        </div>
                        <div class="d-flex justify-content-between align-items-center">
                            <small class="text-muted">
                                <i class="fas fa-dumbbell me-1"></i>${plan.exercises.length} exercises
                            </small>
                            <button class="btn btn-primary btn-sm" onclick="startWorkout('${plan.id}')">
                                <i class="fas fa-play me-1"></i>Start Workout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Get workout plan by ID
     * @param {string} workoutId - Workout ID
     * @returns {object} Workout plan
     */
    getWorkoutById(workoutId) {
        return this.workoutPlans.find(plan => plan.id === workoutId);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WorkoutPlans;
}
