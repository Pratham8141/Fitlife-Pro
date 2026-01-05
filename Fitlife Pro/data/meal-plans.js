/**
 * Meal Plans and Nutrition Database for FitLife Pro
 * Comprehensive meal planning data with nutritionally balanced recipes
 */

const MealPlansData = {
    quickRecipes: [
        // Breakfast Recipes
        {
            id: 'protein-power-smoothie',
            name: 'Protein Power Smoothie',
            category: 'breakfast',
            prepTime: 5,
            servings: 1,
            calories: 285,
            protein: 26,
            carbs: 32,
            fat: 8,
            fiber: 6,
            ingredients: [
                '1 medium banana (120g)',
                '1 scoop vanilla protein powder (30g)',
                '1 cup unsweetened almond milk (240ml)',
                '1 tbsp natural peanut butter (15g)',
                '1 cup spinach leaves (30g)',
                '1/2 cup frozen berries (75g)',
                '5-6 ice cubes'
            ],
            instructions: [
                'Add almond milk to blender first for easier blending',
                'Add spinach and blend until smooth',
                'Add banana, protein powder, peanut butter, and berries',
                'Blend on high for 60-90 seconds until creamy',
                'Add ice cubes and blend until desired consistency',
                'Serve immediately for best taste and nutrition'
            ],
            nutritionFacts: {
                vitaminA: '120% DV',
                vitaminC: '45% DV',
                calcium: '25% DV',
                iron: '15% DV',
                potassium: '520mg'
            },
            tags: ['high-protein', 'post-workout', 'antioxidants', 'quick-energy'],
            tips: [
                'Use frozen banana for thicker texture',
                'Add spinach gradually if new to green smoothies',
                'Customize protein powder flavor to preference',
                'Prepare ingredients night before for faster morning prep'
            ],
            allergens: ['nuts', 'may contain dairy'],
            dietaryInfo: ['gluten-free', 'vegetarian']
        },
        {
            id: 'overnight-oats-supreme',
            name: 'Overnight Oats Supreme',
            category: 'breakfast',
            prepTime: 10,
            servings: 1,
            calories: 340,
            protein: 18,
            carbs: 45,
            fat: 12,
            fiber: 8,
            ingredients: [
                '1/2 cup rolled oats (40g)',
                '1/2 cup Greek yogurt (125g)',
                '1/2 cup almond milk (120ml)',
                '1 tbsp chia seeds (12g)',
                '1 tbsp honey (20g)',
                '1/4 cup fresh berries (40g)',
                '1 tbsp chopped almonds (10g)',
                '1/2 tsp vanilla extract'
            ],
            instructions: [
                'Combine oats, chia seeds, and vanilla in jar or container',
                'Add almond milk and stir well to prevent clumping',
                'Layer in Greek yogurt and drizzle with honey',
                'Top with berries and chopped almonds',
                'Refrigerate overnight (minimum 4 hours)',
                'Stir before eating and add extra milk if desired'
            ],
            nutritionFacts: {
                calcium: '30% DV',
                magnesium: '20% DV',
                omega3: 'Good source',
                probiotics: 'Live cultures'
            },
            tags: ['make-ahead', 'fiber-rich', 'probiotics', 'sustained-energy'],
            tips: [
                'Prepare 3-4 jars for week meal prep',
                'Add toppings just before eating for crunch',
                'Experiment with different fruit combinations',
                'Use mason jars for portable breakfast option'
            ],
            allergens: ['nuts', 'dairy'],
            dietaryInfo: ['vegetarian', 'gluten-free if certified oats']
        },
        {
            id: 'avocado-toast-deluxe',
            name: 'Avocado Toast Deluxe',
            category: 'breakfast',
            prepTime: 8,
            servings: 1,
            calories: 385,
            protein: 16,
            carbs: 35,
            fat: 22,
            fiber: 12,
            ingredients: [
                '2 slices whole grain bread (60g)',
                '1 medium ripe avocado (150g)',
                '2 large eggs (100g)',
                '1 medium tomato, sliced (100g)',
                '2 tbsp feta cheese, crumbled (30g)',
                '1 tsp olive oil (5ml)',
                '1/4 tsp red pepper flakes',
                'Salt and black pepper to taste',
                'Fresh lime juice (1/2 lime)'
            ],
            instructions: [
                'Toast bread slices to desired golden color',
                'Mash avocado with lime juice, salt, and pepper',
                'Heat olive oil in non-stick pan over medium heat',
                'Fry or poach eggs to preference (runny yolk recommended)',
                'Spread avocado mixture evenly on toast',
                'Top with tomato slices and crumbled feta',
                'Place eggs on top and sprinkle with red pepper flakes'
            ],
            nutritionFacts: {
                folate: '25% DV',
                potassium: '540mg',
                healthyFats: 'Monounsaturated',
                vitaminK: '40% DV'
            },
            tags: ['healthy-fats', 'filling', 'mediterranean', 'instagram-worthy'],
            tips: [
                'Choose avocado that yields slightly to pressure',
                'Add lime juice to prevent avocado browning',
                'Use eggs from pasture-raised chickens when possible',
                'Season each layer for maximum flavor'
            ],
            allergens: ['eggs', 'dairy', 'gluten'],
            dietaryInfo: ['vegetarian']
        },

        // Lunch Recipes
        {
            id: 'mediterranean-quinoa-bowl',
            name: 'Mediterranean Quinoa Bowl',
            category: 'lunch',
            prepTime: 20,
            servings: 2,
            calories: 425,
            protein: 18,
            carbs: 58,
            fat: 15,
            fiber: 10,
            ingredients: [
                '1 cup cooked quinoa (185g)',
                '1/2 cucumber, diced (100g)',
                '1 cup cherry tomatoes, halved (150g)',
                '1/4 red onion, thinly sliced (40g)',
                '1/3 cup Kalamata olives, pitted (50g)',
                '1/4 cup feta cheese, crumbled (40g)',
                '2 tbsp extra virgin olive oil (30ml)',
                '1 tbsp fresh lemon juice (15ml)',
                '1 tsp dried oregano',
                '2 tbsp fresh parsley, chopped',
                'Salt and pepper to taste'
            ],
            instructions: [
                'Cook quinoa according to package directions and let cool',
                'Dice cucumber and halve cherry tomatoes',
                'Thinly slice red onion and soak in cold water for 5 minutes',
                'Whisk together olive oil, lemon juice, oregano, salt, and pepper',
                'Combine quinoa, vegetables, and olives in large bowl',
                'Toss with dressing and top with feta and parsley',
                'Let flavors meld for 10 minutes before serving'
            ],
            nutritionFacts: {
                completeProtein: 'All 9 essential amino acids',
                antioxidants: 'High in lycopene and flavonoids',
                vitaminC: '35% DV',
                magnesium: '25% DV'
            },
            tags: ['complete-protein', 'meal-prep-friendly', 'anti-inflammatory', 'heart-healthy'],
            tips: [
                'Rinse quinoa before cooking to remove bitterness',
                'Double recipe for easy meal prep',
                'Add protein like grilled chicken for higher protein',
                'Store dressing separately if meal prepping'
            ],
            allergens: ['dairy'],
            dietaryInfo: ['vegetarian', 'gluten-free']
        },
        {
            id: 'asian-lettuce-wraps',
            name: 'Asian Lettuce Wraps',
            category: 'lunch',
            prepTime: 15,
            servings: 2,
            calories: 290,
            protein: 28,
            carbs: 12,
            fat: 16,
            fiber: 4,
            ingredients: [
                '1 lb ground turkey (450g)',
                '1 head butter lettuce, separated (200g)',
                '1 red bell pepper, diced (120g)',
                '1/4 cup green onions, chopped (30g)',
                '2 cloves garlic, minced',
                '1 tbsp fresh ginger, grated',
                '2 tbsp sesame oil (30ml)',
                '2 tbsp low-sodium soy sauce (30ml)',
                '1 tbsp rice vinegar (15ml)',
                '1 tsp sriracha sauce',
                '1 tbsp sesame seeds',
                '1/4 cup fresh cilantro'
            ],
            instructions: [
                'Heat sesame oil in large skillet over medium-high heat',
                'Add garlic and ginger, cook for 30 seconds until fragrant',
                'Add ground turkey and cook, breaking up with spoon',
                'Add bell pepper and cook until turkey is fully cooked',
                'Stir in soy sauce, rice vinegar, and sriracha',
                'Remove from heat and add green onions and cilantro',
                'Serve mixture in lettuce cups and sprinkle with sesame seeds'
            ],
            nutritionFacts: {
                leanProtein: '28g complete protein',
                vitaminA: '80% DV from bell peppers',
                selenium: '25% DV',
                lowCarb: 'Keto-friendly option'
            },
            tags: ['low-carb', 'keto-friendly', 'lean-protein', 'asian-inspired'],
            tips: [
                'Chill lettuce leaves in ice water for extra crispness',
                'Substitute ground chicken or pork if preferred',
                'Add water chestnuts for extra crunch',
                'Serve immediately for best texture'
            ],
            allergens: ['soy'],
            dietaryInfo: ['gluten-free', 'dairy-free', 'low-carb']
        },

        // Dinner Recipes
        {
            id: 'herb-crusted-salmon',
            name: 'Herb-Crusted Baked Salmon',
            category: 'dinner',
            prepTime: 25,
            servings: 2,
            calories: 380,
            protein: 35,
            carbs: 8,
            fat: 24,
            fiber: 2,
            ingredients: [
                '2 salmon fillets (6 oz each, 340g total)',
                '2 cups broccoli florets (200g)',
                '1/2 cup cherry tomatoes (75g)',
                '2 tbsp olive oil (30ml)',
                '2 tbsp fresh dill, chopped',
                '1 tbsp fresh parsley, chopped',
                '1 tsp garlic powder',
                '1/2 tsp paprika',
                '1 lemon, sliced',
                'Salt and pepper to taste',
                '1 tbsp Dijon mustard (15g)'
            ],
            instructions: [
                'Preheat oven to 400°F (200°C)',
                'Line baking sheet with parchment paper',
                'Mix herbs, garlic powder, paprika, salt, and pepper',
                'Brush salmon with Dijon mustard, then coat with herb mixture',
                'Toss broccoli and tomatoes with olive oil, salt, and pepper',
                'Place salmon and vegetables on baking sheet',
                'Bake for 12-15 minutes until salmon flakes easily',
                'Serve with lemon slices'
            ],
            nutritionFacts: {
                omega3: '1.8g EPA and DHA',
                vitaminD: '25% DV',
                vitaminK: '45% DV from broccoli',
                selenium: '60% DV'
            },
            tags: ['omega-3-rich', 'heart-healthy', 'anti-inflammatory', 'one-pan-meal'],
            tips: [
                'Don\'t overcook salmon - it should be slightly pink inside',
                'Use fresh herbs for best flavor',
                'Add asparagus or Brussels sprouts for variety',
                'Meal prep friendly - reheat gently'
            ],
            allergens: ['fish'],
            dietaryInfo: ['gluten-free', 'dairy-free', 'keto-friendly', 'paleo']
        },
        {
            id: 'chicken-sweet-potato-bowl',
            name: 'Chicken Sweet Potato Power Bowl',
            category: 'dinner',
            prepTime: 30,
            servings: 2,
            calories: 445,
            protein: 32,
            carbs: 42,
            fat: 18,
            fiber: 8,
            ingredients: [
                '2 chicken breasts (8 oz total, 225g)',
                '2 medium sweet potatoes, cubed (400g)',
                '2 cups baby spinach (60g)',
                '1/4 cup pumpkin seeds (30g)',
                '1/4 red onion, sliced (40g)',
                '2 tbsp olive oil (30ml)',
                '1 tbsp balsamic vinegar (15ml)',
                '1 tsp smoked paprika',
                '1 tsp cumin',
                '1/2 tsp garlic powder',
                'Salt and pepper to taste',
                '1 tbsp honey (20g)'
            ],
            instructions: [
                'Preheat oven to 425°F (220°C)',
                'Cube sweet potatoes and toss with 1 tbsp oil and seasonings',
                'Roast sweet potatoes for 25 minutes until tender',
                'Season chicken with paprika, cumin, salt, and pepper',
                'Heat remaining oil in skillet over medium-high heat',
                'Cook chicken 6-7 minutes per side until done (165°F internal)',
                'Rest chicken 5 minutes, then slice',
                'Whisk balsamic vinegar with honey for dressing',
                'Assemble bowls with spinach, sweet potatoes, chicken, and onion',
                'Drizzle with dressing and top with pumpkin seeds'
            ],
            nutritionFacts: {
                betaCarotene: 'Converted to Vitamin A',
                magnesium: '20% DV',
                potassium: '580mg',
                completeProtein: 'All essential amino acids'
            },
            tags: ['balanced-macros', 'colorful', 'filling', 'nutrient-dense'],
            tips: [
                'Cut sweet potatoes evenly for uniform cooking',
                'Let chicken rest to retain juices',
                'Toast pumpkin seeds for extra flavor',
                'Great for meal prep - store components separately'
            ],
            allergens: ['none'],
            dietaryInfo: ['gluten-free', 'dairy-free', 'whole30-compliant']
        },

        // Snack Recipes
        {
            id: 'energy-balls',
            name: 'No-Bake Energy Balls',
            category: 'snack',
            prepTime: 15,
            servings: 12,
            calories: 95,
            protein: 4,
            carbs: 12,
            fat: 4,
            fiber: 2,
            ingredients: [
                '1 cup old-fashioned oats (80g)',
                '1/2 cup natural peanut butter (130g)',
                '1/3 cup honey (110g)',
                '1/3 cup mini dark chocolate chips (60g)',
                '1/3 cup ground flaxseed (35g)',
                '1 tsp vanilla extract',
                '1/4 tsp salt'
            ],
            instructions: [
                'Mix all ingredients in large bowl until well combined',
                'Refrigerate mixture for 30 minutes to firm up',
                'Roll into 12 equal balls using hands or small scoop',
                'Place on baking sheet lined with parchment paper',
                'Refrigerate additional 15 minutes to set',
                'Store in airtight container in refrigerator for up to 1 week'
            ],
            nutritionFacts: {
                omega3: 'From flaxseed',
                antioxidants: 'From dark chocolate',
                sustainedEnergy: 'Balanced macros'
            },
            tags: ['no-bake', 'portable', 'kid-friendly', 'pre-workout'],
            tips: [
                'Wet hands to prevent sticking when rolling',
                'Customize with different nut butters',
                'Add coconut flakes or chia seeds for variety',
                'Perfect grab-and-go snack'
            ],
            allergens: ['nuts'],
            dietaryInfo: ['vegetarian', 'gluten-free if certified oats']
        },
        {
            id: 'greek-yogurt-parfait',
            name: 'Protein-Packed Greek Yogurt Parfait',
            category: 'snack',
            prepTime: 5,
            servings: 1,
            calories: 220,
            protein: 20,
            carbs: 28,
            fat: 6,
            fiber: 5,
            ingredients: [
                '3/4 cup plain Greek yogurt (175g)',
                '1/2 cup mixed berries (75g)',
                '2 tbsp granola (15g)',
                '1 tbsp chopped walnuts (10g)',
                '1 tsp honey (7g)',
                '1/4 tsp cinnamon'
            ],
            instructions: [
                'Layer half the yogurt in glass or bowl',
                'Add half the berries and sprinkle with cinnamon',
                'Layer remaining yogurt on top',
                'Top with remaining berries, granola, and walnuts',
                'Drizzle with honey just before serving'
            ],
            nutritionFacts: {
                probiotics: 'Live active cultures',
                calcium: '20% DV',
                antioxidants: 'From berries'
            },
            tags: ['high-protein', 'probiotics', 'antioxidants', 'satisfying'],
            tips: [
                'Choose low-sugar granola for healthier option',
                'Use frozen berries when fresh aren\'t available',
                'Layer in mason jar for portable option'
            ],
            allergens: ['dairy', 'nuts'],
            dietaryInfo: ['vegetarian', 'gluten-free with GF granola']
        }
    ],

    mealPlans: {
        'weight-loss': {
            name: 'Sustainable Weight Loss Plan',
            description: 'Balanced nutrition with moderate calorie deficit for healthy, sustainable weight loss',
            dailyCalories: 1400,
            macros: { 
                protein: 35, // 35% for satiety and muscle preservation
                carbs: 35,   // 35% from nutrient-dense sources
                fat: 30      // 30% healthy fats for hormone production
            },
            dailyTargets: {
                protein: 122, // grams
                carbs: 122,   // grams  
                fat: 47,      // grams
                fiber: 35,    // grams
                water: 10     // cups
            },
            meals: {
                breakfast: { 
                    calories: 300, 
                    suggestedRecipes: ['protein-power-smoothie', 'overnight-oats-supreme'],
                    notes: 'High protein to kickstart metabolism and provide satiety'
                },
                lunch: { 
                    calories: 400, 
                    suggestedRecipes: ['mediterranean-quinoa-bowl', 'asian-lettuce-wraps'],
                    notes: 'Balanced macros with plenty of vegetables for volume'
                },
                dinner: { 
                    calories: 450, 
                    suggestedRecipes: ['herb-crusted-salmon', 'chicken-sweet-potato-bowl'],
                    notes: 'Lean protein with complex carbs and healthy fats'
                },
                snacks: { 
                    calories: 250, 
                    suggestedRecipes: ['greek-yogurt-parfait', 'energy-balls'],
                    notes: 'Two small snacks to maintain stable blood sugar'
                }
            },
            weeklyGuidelines: [
                'Eat every 3-4 hours to maintain stable blood sugar',
                'Drink water before each meal to support satiety',
                'Fill half your plate with non-starchy vegetables',
                'Choose lean proteins at every meal',
                'Include healthy fats in moderation',
                'Limit processed foods and added sugars',
                'Practice portion control using your hand as a guide'
            ],
            expectedResults: {
                weightLoss: '1-2 pounds per week',
                energyLevels: 'Stable throughout the day',
                cravings: 'Reduced due to balanced blood sugar',
                timeline: 'Noticeable results in 2-4 weeks'
            }
        },

        'muscle-gain': {
            name: 'Lean Muscle Building Plan',
            description: 'Higher protein and calorie intake optimized for muscle growth and recovery',
            dailyCalories: 2200,
            macros: { 
                protein: 30, // 30% high protein for muscle synthesis
                carbs: 45,   // 45% carbs for energy and recovery
                fat: 25      // 25% healthy fats
            },
            dailyTargets: {
                protein: 165, // grams (0.8-1g per lb bodyweight)
                carbs: 248,   // grams
                fat: 61,      // grams
                fiber: 30,    // grams
                water: 12     // cups (increased for muscle recovery)
            },
            meals: {
                breakfast: { 
                    calories: 500, 
                    suggestedRecipes: ['overnight-oats-supreme', 'avocado-toast-deluxe'],
                    notes: 'Higher calories and carbs to fuel morning workouts'
                },
                lunch: { 
                    calories: 600, 
                    suggestedRecipes: ['mediterranean-quinoa-bowl', 'chicken-sweet-potato-bowl'],
                    notes: 'Post-workout meal with complete proteins and complex carbs'
                },
                dinner: { 
                    calories: 650, 
                    suggestedRecipes: ['herb-crusted-salmon', 'chicken-sweet-potato-bowl'],
                    notes: 'Largest meal with focus on muscle recovery nutrients'
                },
                snacks: { 
                    calories: 450, 
                    suggestedRecipes: ['protein-power-smoothie', 'energy-balls'],
                    notes: 'Pre and post-workout snacks for energy and recovery'
                }
            },
            weeklyGuidelines: [
                'Eat within 30 minutes after strength training',
                'Include complete proteins at every meal',
                'Time carbohydrate intake around workouts',
                'Stay consistently hydrated for muscle function',
                'Don\'t skip meals - consistency is key for gains',
                'Include anti-inflammatory foods for recovery',
                'Get adequate sleep (7-9 hours) for muscle growth hormone'
            ],
            expectedResults: {
                muscleGain: '0.5-1 pound muscle per month',
                strength: 'Increased lifting capacity in 2-4 weeks',
                recovery: 'Faster recovery between workouts',
                timeline: 'Visible muscle changes in 6-8 weeks'
            }
        },

        'maintenance': {
            name: 'Healthy Lifestyle Maintenance',
            description: 'Balanced nutrition for maintaining current weight and overall health',
            dailyCalories: 1800,
            macros: { 
                protein: 25, // 25% adequate protein for health
                carbs: 50,   // 50% balanced carbohydrate intake
                fat: 25      // 25% healthy fats
            },
            dailyTargets: {
                protein: 112, // grams
                carbs: 225,   // grams
                fat: 50,      // grams
                fiber: 28,    // grams
                water: 8      // cups
            },
            meals: {
                breakfast: { 
                    calories: 400, 
                    suggestedRecipes: ['overnight-oats-supreme', 'avocado-toast-deluxe'],
                    notes: 'Balanced start to maintain energy levels'
                },
                lunch: { 
                    calories: 500, 
                    suggestedRecipes: ['mediterranean-quinoa-bowl', 'asian-lettuce-wraps'],
                    notes: 'Nutrient-dense midday meal'
                },
                dinner: { 
                    calories: 550, 
                    suggestedRecipes: ['herb-crusted-salmon', 'chicken-sweet-potato-bowl'],
                    notes: 'Satisfying evening meal with variety'
                },
                snacks: { 
                    calories: 350, 
                    suggestedRecipes: ['greek-yogurt-parfait', 'energy-balls'],
                    notes: 'Optional snacks based on hunger and activity level'
                }
            },
            weeklyGuidelines: [
                'Focus on whole, minimally processed foods',
                'Include a variety of colorful fruits and vegetables',
                'Listen to your body\'s hunger and fullness cues',
                'Stay active with regular exercise',
                'Allow flexibility for social eating occasions',
                'Maintain consistent meal timing when possible',
                'Practice mindful eating habits'
            ],
            expectedResults: {
                weight: 'Stable within 2-3 pound range',
                energy: 'Consistent energy throughout the day',
                health: 'Maintained overall health markers',
                timeline: 'Ongoing healthy lifestyle maintenance'
            }
        },

        'athletic-performance': {
            name: 'Athletic Performance Plan',
            description: 'Optimized nutrition for serious athletes and high-performance training',
            dailyCalories: 2800,
            macros: { 
                protein: 25, // 25% for muscle recovery and adaptation
                carbs: 55,   // 55% carbs for high energy demands
                fat: 20      // 20% fats for hormone production
            },
            dailyTargets: {
                protein: 175, // grams (higher for intense training)
                carbs: 385,   // grams (to fuel high-intensity training)
                fat: 62,      // grams
                fiber: 35,    // grams
                water: 15,    // cups (increased for training demands)
                sodium: 2300  // mg (higher for sweat replacement)
            },
            meals: {
                breakfast: { 
                    calories: 650, 
                    notes: 'High-energy breakfast to fuel morning training sessions'
                },
                lunch: { 
                    calories: 750, 
                    notes: 'Recovery meal post-training with emphasis on glycogen replenishment'
                },
                dinner: { 
                    calories: 800, 
                    notes: 'Largest meal focusing on recovery and preparation for next day'
                },
                snacks: { 
                    calories: 600, 
                    notes: 'Strategic pre/during/post workout nutrition timing'
                }
            },
            weeklyGuidelines: [
                'Time carbohydrate intake strategically around training',
                'Consume protein within 2 hours of strength training',
                'Hydrate consistently throughout the day',
                'Include electrolytes during intense or long training sessions',
                'Eat sufficient calories to support training demands',
                'Periodize nutrition based on training phases',
                'Monitor body composition and adjust intake accordingly'
            ],
            expectedResults: {
                performance: 'Improved training capacity and recovery',
                energy: 'Sustained energy for high-intensity training',
                recovery: 'Faster recovery between training sessions',
                timeline: 'Performance improvements in 2-3 weeks'
            }
        }
    },

    nutritionGuidelines: {
        hydration: {
            daily: '8-12 cups water depending on activity level',
            preWorkout: '2 cups 2-3 hours before exercise',
            duringWorkout: '6-8 oz every 15-20 minutes during exercise',
            postWorkout: '150% of fluid lost through sweat',
            tips: [
                'Start each day with a glass of water',
                'Keep water bottle visible as reminder',
                'Flavor with lemon or cucumber if plain water is boring',
                'Monitor urine color - pale yellow indicates good hydration'
            ]
        },
        timing: {
            preWorkout: {
                timing: '1-4 hours before exercise',
                focus: 'Carbohydrates for energy, moderate protein, low fat and fiber',
                examples: ['Banana with almond butter', 'Oatmeal with berries', 'Greek yogurt with honey']
            },
            postWorkout: {
                timing: 'Within 30-60 minutes after exercise',
                focus: 'Protein for recovery, carbohydrates to replenish glycogen',
                ratio: '3:1 or 4:1 carbs to protein',
                examples: ['Protein smoothie with fruit', 'Chocolate milk', 'Turkey sandwich']
            }
        },
        supplements: {
            recommended: [
                {
                    name: 'Vitamin D3',
                    dosage: '1000-2000 IU daily',
                    purpose: 'Bone health, immune function, especially if limited sun exposure'
                },
                {
                    name: 'Omega-3 (EPA/DHA)',
                    dosage: '1000-2000mg daily',
                    purpose: 'Anti-inflammatory, heart health, brain function'
                },
                {
                    name: 'Magnesium',
                    dosage: '200-400mg daily',
                    purpose: 'Muscle function, sleep quality, stress management'
                }
            ],
            note: 'Consult healthcare provider before starting any supplement regimen'
        }
    },

    cookingTips: {
        mealPrep: [
            'Cook proteins in bulk on Sundays (chicken, hard-boiled eggs, beans)',
            'Wash and chop vegetables immediately after grocery shopping',
            'Cook grains in large batches and freeze portions',
            'Use glass containers for easy reheating and food visibility',
            'Prep ingredients but assemble meals fresh when possible'
        ],
        flavorWithoutCalories: [
            'Fresh herbs (basil, cilantro, parsley, dill)',
            'Spices (cumin, paprika, turmeric, cinnamon)',
            'Citrus zest and juice',
            'Vinegars (balsamic, apple cider, rice wine)',
            'Garlic and ginger for aromatic base'
        ],
        healthySwaps: [
            'Greek yogurt instead of sour cream or mayo',
            'Cauliflower rice instead of white rice',
            'Zucchini noodles instead of pasta',
            'Applesauce instead of oil in baking (use 1/2 amount)',
            'Herbs and spices instead of salt for flavoring'
        ]
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MealPlansData;
}
