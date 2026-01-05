/**
 * Exercise Database for FitLife Pro
 * Comprehensive exercise library with expert-backed recommendations
 */

const ExercisesData = {
    exercises: [
        // Upper Body Exercises
        {
            id: 'push-ups',
            name: 'Push-ups',
            category: 'upper-body',
            difficulty: 'beginner',
            muscleGroups: ['chest', 'shoulders', 'triceps', 'core'],
            equipment: 'none',
            duration: 30,
            calories: 8,
            description: 'Classic upper body exercise that builds chest, shoulder, and arm strength while engaging the core.',
            instructions: [
                'Start in plank position with hands placed slightly wider than shoulder-width apart',
                'Keep your body in a straight line from head to heels',
                'Lower your chest until it nearly touches the floor, maintaining straight body alignment',
                'Push through your palms to return to starting position',
                'Keep your core engaged throughout the entire movement'
            ],
            modifications: [
                'Beginner: Perform on knees or against a wall at 45-degree angle',
                'Intermediate: Standard push-ups with full range of motion',
                'Advanced: Diamond push-ups, decline push-ups, or single-arm variations'
            ],
            benefits: [
                'Builds functional upper body strength',
                'Improves core stability and posture',
                'No equipment needed - can be done anywhere',
                'Scalable for all fitness levels'
            ],
            tips: [
                'Keep core engaged to prevent lower back sagging',
                'Don\'t let hips pike up or sag down',
                'Control the movement both up and down',
                'Breathe in on the way down, breathe out as you push up',
                'Focus on quality over quantity'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/gaffdf170988f99344dbef286fc119b00fd486c997af3efa87e07b8d57473437f645c9c2b98060506b6c7314347de98b08ee2aa65051f7116dbd52073dd8ca31b_1280.jpg'
        },
        {
            id: 'plank',
            name: 'Plank',
            category: 'core',
            difficulty: 'beginner',
            muscleGroups: ['core', 'shoulders', 'glutes'],
            equipment: 'none',
            duration: 60,
            calories: 5,
            description: 'Isometric core exercise that builds stability and strength throughout the entire midsection.',
            instructions: [
                'Start in push-up position with forearms on the ground',
                'Keep elbows directly under shoulders',
                'Maintain straight line from head to heels',
                'Engage core muscles by pulling belly button toward spine',
                'Hold position while breathing normally'
            ],
            modifications: [
                'Beginner: Hold for 15-30 seconds, or perform on knees',
                'Intermediate: Hold for 30-60 seconds',
                'Advanced: Add leg lifts, arm reaches, or side planks'
            ],
            benefits: [
                'Strengthens deep core muscles',
                'Improves posture and spinal stability',
                'Reduces risk of back pain',
                'Builds shoulder and glute strength'
            ],
            tips: [
                'Don\'t hold your breath - maintain steady breathing',
                'Keep neck neutral, don\'t crane head up or down',
                'Squeeze glutes to maintain proper alignment',
                'Start with shorter holds and gradually increase time'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g49469e1ca66c2fd3d6dd07462aca07f7e864b133e86c7ee042fdede8e47f963d663920e52b4a7f464c8a90e7629aa8420af1b97a58e4ee15eb6a12aee1d6e89d_1280.jpg'
        },
        {
            id: 'squats',
            name: 'Bodyweight Squats',
            category: 'lower-body',
            difficulty: 'beginner',
            muscleGroups: ['quadriceps', 'glutes', 'hamstrings', 'core'],
            equipment: 'none',
            duration: 30,
            calories: 10,
            description: 'Fundamental lower body exercise targeting the largest muscle groups in your legs and glutes.',
            instructions: [
                'Stand with feet shoulder-width apart, toes slightly pointed out',
                'Keep chest up and core engaged throughout the movement',
                'Lower by pushing hips back and bending knees as if sitting in a chair',
                'Descend until thighs are parallel to floor or as low as mobility allows',
                'Drive through heels to return to standing position'
            ],
            modifications: [
                'Beginner: Use chair for support or reduce range of motion',
                'Intermediate: Full range bodyweight squats',
                'Advanced: Jump squats, pistol squats, or add resistance'
            ],
            benefits: [
                'Builds functional lower body strength',
                'Improves mobility and flexibility',
                'Burns calories efficiently',
                'Enhances athletic performance'
            ],
            tips: [
                'Keep knees tracking over toes, don\'t let them cave in',
                'Weight should be distributed across entire foot',
                'Keep chest up and maintain neutral spine',
                'Go only as deep as your mobility allows with good form'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/ga0965b4a010d26599abea0178550e06807d66c6edb396394e3486e8d23fea2280fe54cea49ddb4d8f2246ed1334bc6992b6acd10e174993922011d8503075f63_1280.jpg'
        },
        {
            id: 'lunges',
            name: 'Forward Lunges',
            category: 'lower-body',
            difficulty: 'beginner',
            muscleGroups: ['quadriceps', 'glutes', 'hamstrings', 'calves'],
            equipment: 'none',
            duration: 30,
            calories: 8,
            description: 'Unilateral leg exercise that improves balance, coordination, and lower body strength.',
            instructions: [
                'Stand tall with feet hip-width apart',
                'Step forward with one leg, lowering hips until both knees are at 90 degrees',
                'Keep front knee over ankle, not pushed out past toes',
                'Keep back knee hovering just above the ground',
                'Push through front heel to return to starting position'
            ],
            modifications: [
                'Beginner: Hold onto wall for balance or reduce depth',
                'Intermediate: Standard forward lunges alternating legs',
                'Advanced: Walking lunges, reverse lunges, or jumping lunges'
            ],
            benefits: [
                'Improves balance and coordination',
                'Strengthens legs unilaterally',
                'Enhances hip mobility',
                'Functional movement pattern'
            ],
            tips: [
                'Keep torso upright throughout the movement',
                'Don\'t let front knee drift inward',
                'Step far enough forward to maintain proper angles',
                'Control the descent and ascent'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/gdb524aabbfa971088876e5648c17c0d6e2a87c220385b5ed8b2d394ef739397aad784686e0baa60665e635eb3da79434e58e575009e5e7b1dcdbbcf9e0e7efe1_1280.jpg'
        },
        {
            id: 'jumping-jacks',
            name: 'Jumping Jacks',
            category: 'cardio',
            difficulty: 'beginner',
            muscleGroups: ['full-body', 'cardiovascular'],
            equipment: 'none',
            duration: 30,
            calories: 12,
            description: 'Dynamic full-body cardiovascular exercise that elevates heart rate while coordinating upper and lower body movements.',
            instructions: [
                'Start standing with feet together and arms at sides',
                'Jump while simultaneously spreading feet shoulder-width apart',
                'Raise arms overhead as feet spread apart',
                'Jump back to starting position with feet together and arms at sides',
                'Maintain steady rhythm throughout'
            ],
            modifications: [
                'Beginner: Step-touch with arm raises instead of jumping',
                'Intermediate: Standard jumping jacks with full range of motion',
                'Advanced: Power jacks or star jumps with explosive movement'
            ],
            benefits: [
                'Improves cardiovascular fitness quickly',
                'Burns calories efficiently',
                'Coordinates upper and lower body movement',
                'Can be done anywhere with no equipment'
            ],
            tips: [
                'Land softly on balls of feet to reduce impact',
                'Keep core engaged to protect lower back',
                'Maintain good posture throughout',
                'Start slow and build up speed as you warm up'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g4285fd25efb478d689ed9a46d095f96af51d7b3945e7beb3c01e94a558b60cdaae356d4da2adcf207df8cffabd85c556e1bb7b57b9d37f137c7de5e0f4807c99_1280.jpg'
        },
        {
            id: 'mountain-climbers',
            name: 'Mountain Climbers',
            category: 'cardio',
            difficulty: 'intermediate',
            muscleGroups: ['core', 'shoulders', 'legs', 'cardiovascular'],
            equipment: 'none',
            duration: 30,
            calories: 15,
            description: 'High-intensity exercise that combines core strength with cardiovascular conditioning.',
            instructions: [
                'Start in plank position with hands under shoulders',
                'Keep core tight and body in straight line',
                'Drive one knee toward chest while keeping other leg extended',
                'Quickly switch legs, bringing extended leg to chest',
                'Continue alternating legs in running motion'
            ],
            modifications: [
                'Beginner: Slow the pace or step feet in and out instead of jumping',
                'Intermediate: Standard mountain climbers at moderate pace',
                'Advanced: Increase speed or add cross-body mountain climbers'
            ],
            benefits: [
                'Builds core stability and strength',
                'Improves cardiovascular endurance',
                'Burns calories rapidly',
                'Enhances coordination and agility'
            ],
            tips: [
                'Keep hips level, don\'t let them pike up or sag',
                'Maintain plank position in upper body',
                'Keep hands firmly planted and shoulders stable',
                'Start slow to master form before increasing speed'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g0630849768f23a233a57f488bb65d535d65a37a071bffb2df86b9839dfc1d372dcc2f49546f97bc7ac4c4e9251ac524d57719478ee68bbfc31f5c8733f41965c_1280.jpg'
        },
        {
            id: 'burpees',
            name: 'Burpees',
            category: 'cardio',
            difficulty: 'advanced',
            muscleGroups: ['full-body', 'cardiovascular'],
            equipment: 'none',
            duration: 30,
            calories: 20,
            description: 'Ultimate full-body exercise combining strength and cardiovascular training in one explosive movement.',
            instructions: [
                'Start standing with feet shoulder-width apart',
                'Squat down and place hands on floor in front of feet',
                'Jump or step feet back to plank position',
                'Perform push-up (optional for beginners)',
                'Jump or step feet back to squat position',
                'Explosively jump up with arms overhead'
            ],
            modifications: [
                'Beginner: Step back instead of jumping, omit push-up and jump',
                'Intermediate: Standard burpees with all components',
                'Advanced: Add tuck jump at top or increase speed'
            ],
            benefits: [
                'Maximum calorie burn in minimal time',
                'Builds full-body strength and power',
                'Improves cardiovascular fitness rapidly',
                'Enhances functional movement patterns'
            ],
            tips: [
                'Focus on form over speed initially',
                'Land softly when jumping back and forward',
                'Keep core engaged throughout entire movement',
                'Take breaks as needed to maintain good form'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g6aee7c94d1e7269c4cc9773b9623591a62cb5be21b5c3731fda2498b01706270149c7e230b0e0147df08c53e6368c1580f6a3a04ca0811e6acf8eeb091bbaa7f_1280.jpg'
        },
        {
            id: 'high-knees',
            name: 'High Knees',
            category: 'cardio',
            difficulty: 'beginner',
            muscleGroups: ['legs', 'core', 'cardiovascular'],
            equipment: 'none',
            duration: 30,
            calories: 10,
            description: 'Dynamic cardio exercise that improves leg strength, coordination, and cardiovascular fitness.',
            instructions: [
                'Stand tall with feet hip-width apart',
                'Run in place while lifting knees as high as possible',
                'Aim to bring knees up to waist level',
                'Pump arms in running motion',
                'Stay light on feet with quick, small steps'
            ],
            modifications: [
                'Beginner: March in place with controlled knee lifts',
                'Intermediate: Standard high knees at moderate pace',
                'Advanced: Increase speed or add forward movement'
            ],
            benefits: [
                'Improves leg strength and power',
                'Enhances cardiovascular fitness',
                'Develops coordination and balance',
                'Activates core muscles'
            ],
            tips: [
                'Keep chest up and shoulders back',
                'Land on balls of feet, not heels',
                'Maintain steady rhythm',
                'Engage core to help lift knees higher'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g6c555e327cce1ae3d51853603585a909e52727abc25ddd9d1dad7bcf2ae2a5bb047b638234be3e96f499fda5c10d10fade8495d133ff8f7fbc47328be8304048_1280.jpg'
        },
        // Stretching and Flexibility Exercises
        {
            id: 'child-pose',
            name: 'Child\'s Pose',
            category: 'stretching',
            difficulty: 'beginner',
            muscleGroups: ['back', 'shoulders', 'hips'],
            equipment: 'none',
            duration: 60,
            calories: 2,
            description: 'Restorative yoga pose that gently stretches the back, hips, and shoulders while promoting relaxation.',
            instructions: [
                'Start on hands and knees in tabletop position',
                'Sit back on heels while keeping hands extended forward',
                'Lower forehead to ground if comfortable',
                'Allow arms to relax and shoulders to release',
                'Breathe deeply and hold position'
            ],
            modifications: [
                'Beginner: Place pillow under knees or forehead for comfort',
                'Intermediate: Standard child\'s pose',
                'Advanced: Side child\'s pose variations'
            ],
            benefits: [
                'Relieves tension in back and neck',
                'Calms the mind and reduces stress',
                'Gently stretches hips and ankles',
                'Promotes relaxation and recovery'
            ],
            tips: [
                'Don\'t force the stretch - let gravity do the work',
                'Keep knees together or apart based on comfort',
                'Focus on deep, calm breathing',
                'Hold for at least 30 seconds to feel benefits'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g8e29c0ed921c1c590b1d5ebedcebc8109d12353708dfa76867728748711be40fd12dbf36f8d25e87c853b4ad90ced807c8ad62c2afa579bdd88ed0b375440525_1280.jpg'
        },
        {
            id: 'cat-cow',
            name: 'Cat-Cow Stretch',
            category: 'stretching',
            difficulty: 'beginner',
            muscleGroups: ['spine', 'core', 'shoulders'],
            equipment: 'none',
            duration: 45,
            calories: 3,
            description: 'Dynamic spinal mobility exercise that improves flexibility and relieves back tension.',
            instructions: [
                'Start on hands and knees in tabletop position',
                'For cow pose: arch back, lift chest and tailbone toward ceiling',
                'For cat pose: round spine toward ceiling, tuck chin to chest',
                'Move slowly between positions with breath',
                'Inhale during cow pose, exhale during cat pose'
            ],
            modifications: [
                'Beginner: Make smaller movements within comfortable range',
                'Intermediate: Full range of motion with breath coordination',
                'Advanced: Add neck movements or hold positions longer'
            ],
            benefits: [
                'Improves spinal mobility and flexibility',
                'Relieves back and neck tension',
                'Strengthens core muscles',
                'Promotes mind-body connection through breath'
            ],
            tips: [
                'Move slowly and mindfully',
                'Keep movements smooth and controlled',
                'Don\'t force range of motion',
                'Coordinate movement with breathing'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/gc8b1e2866b00d6c1fdb364e2930ffcfcb591d6df6339a4c341bcfda4b8b74ee8d3c40f6417a7a4daca85c761d50a69bca760b8dca6131084f67d0b6d72a27937_1280.jpg'
        },
        {
            id: 'forward-fold',
            name: 'Standing Forward Fold',
            category: 'stretching',
            difficulty: 'beginner',
            muscleGroups: ['hamstrings', 'calves', 'back'],
            equipment: 'none',
            duration: 30,
            calories: 2,
            description: 'Classic stretch that lengthens the posterior chain and calms the nervous system.',
            instructions: [
                'Stand with feet hip-width apart',
                'Slowly hinge at hips, reaching hands toward floor',
                'Keep knees slightly bent to protect hamstrings',
                'Let arms hang heavy or hold opposite elbows',
                'Breathe deeply and relax into the stretch'
            ],
            modifications: [
                'Beginner: Keep knees bent or rest hands on shins/thighs',
                'Intermediate: Straighten legs as flexibility allows',
                'Advanced: Reach for toes or place palms flat on floor'
            ],
            benefits: [
                'Stretches hamstrings and calves',
                'Relieves tension in back and neck',
                'Promotes circulation to the head',
                'Calms the mind and reduces stress'
            ],
            tips: [
                'Bend knees as much as needed',
                'Don\'t round back - hinge from hips',
                'Breathe deeply to enhance relaxation',
                'Come up slowly to avoid dizziness'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/ge35f87ad437470cb21fe2b091c85ffa1bf8ca981f2b9acc3ecb0e4637aa1d6a11866562fef611de584f2d7ca28684c6604bf65210929b67f0eef78b40f59d022_1280.jpg'
        },
        // Office-friendly exercises
        {
            id: 'desk-push-ups',
            name: 'Desk Push-ups',
            category: 'upper-body',
            difficulty: 'beginner',
            muscleGroups: ['chest', 'shoulders', 'triceps'],
            equipment: 'desk',
            duration: 30,
            calories: 6,
            description: 'Office-friendly upper body exercise using your desk as support for an inclined push-up.',
            instructions: [
                'Stand arm\'s length from desk',
                'Place hands on desk edge, shoulder-width apart',
                'Step feet back to create inclined plank position',
                'Lower chest toward desk while keeping body straight',
                'Push back to starting position'
            ],
            modifications: [
                'Beginner: Stand closer to desk for easier angle',
                'Intermediate: Step feet further back for increased difficulty',
                'Advanced: Use chair seat for lower angle'
            ],
            benefits: [
                'Builds upper body strength during work breaks',
                'Improves posture after desk sitting',
                'Easy to perform in office attire',
                'Quick energy boost'
            ],
            tips: [
                'Ensure desk is stable and can support your weight',
                'Keep core engaged throughout movement',
                'Control the movement in both directions',
                'Perfect for 5-minute office breaks'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g3a9054180aeef97b77b18e9b272d7aabd94bf9b2e223cbb4c32b0d6b4b18800faa1b53a02dc68a6d9e243dc6c37fe3415383a0fcdd1ee2178b4232e988a88450_1280.jpg'
        },
        {
            id: 'seated-spinal-twist',
            name: 'Seated Spinal Twist',
            category: 'stretching',
            difficulty: 'beginner',
            muscleGroups: ['spine', 'core', 'shoulders'],
            equipment: 'chair',
            duration: 30,
            calories: 1,
            description: 'Gentle spinal mobility exercise perfect for relieving tension from prolonged sitting.',
            instructions: [
                'Sit tall in chair with feet flat on floor',
                'Place right hand on back of chair',
                'Rotate torso to the right, looking over shoulder',
                'Hold stretch while breathing deeply',
                'Return to center and repeat on left side'
            ],
            modifications: [
                'Beginner: Small rotation within comfortable range',
                'Intermediate: Full rotation with deeper stretch',
                'Advanced: Add arm positions for increased stretch'
            ],
            benefits: [
                'Relieves spinal tension from sitting',
                'Improves spinal mobility',
                'Reduces back stiffness',
                'Can be done discretely at desk'
            ],
            tips: [
                'Keep both hips facing forward',
                'Don\'t force the rotation',
                'Breathe deeply during the stretch',
                'Perform every hour during long sitting periods'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/gcb820e06d0be17f452ff215eb83ee1cab693bee30b251330b2d1d253751663d44801b0d73746dc3b2c2bfc7ff5cc5e9c59d099e21e527694942006ab36499461_1280.jpg'
        },
        {
            id: 'calf-raises',
            name: 'Calf Raises',
            category: 'lower-body',
            difficulty: 'beginner',
            muscleGroups: ['calves', 'ankles'],
            equipment: 'none',
            duration: 30,
            calories: 5,
            description: 'Simple lower leg strengthening exercise that can be performed anywhere.',
            instructions: [
                'Stand with feet hip-width apart',
                'Rise up onto balls of feet, lifting heels high',
                'Hold briefly at top position',
                'Lower heels slowly back to ground',
                'Repeat with controlled movements'
            ],
            modifications: [
                'Beginner: Hold wall or chair for balance',
                'Intermediate: Standard calf raises',
                'Advanced: Single-leg calf raises or add weight'
            ],
            benefits: [
                'Strengthens calf muscles and ankles',
                'Improves balance and stability',
                'Enhances lower leg circulation',
                'Prevents calf muscle tightness'
            ],
            tips: [
                'Control both the up and down movement',
                'Rise as high as possible onto toes',
                'Keep body straight and core engaged',
                'Perfect exercise while waiting or standing'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g87cca9e1ec657b74fad551c8479ebe58daf8858a3b0b3f1600bdea2f2d7be0d964133d755427710905a108e488105725bf6fd574e2656080344ceb6dc69e84c1_1280.jpg'
        },
        // Advanced exercises
        {
            id: 'diamond-push-ups',
            name: 'Diamond Push-ups',
            category: 'upper-body',
            difficulty: 'advanced',
            muscleGroups: ['triceps', 'chest', 'shoulders', 'core'],
            equipment: 'none',
            duration: 30,
            calories: 12,
            description: 'Advanced push-up variation that intensely targets the triceps and inner chest.',
            instructions: [
                'Start in plank position with hands close together',
                'Form diamond shape with thumbs and index fingers touching',
                'Keep body in straight line from head to heels',
                'Lower chest toward hands, keeping elbows close to body',
                'Push back up to starting position'
            ],
            modifications: [
                'Beginner: Perform on knees or against wall',
                'Intermediate: Standard diamond push-ups',
                'Advanced: Feet elevated or single-arm diamond push-ups'
            ],
            benefits: [
                'Intensely strengthens triceps',
                'Builds functional pushing power',
                'Challenges core stability',
                'Improves upper body muscle definition'
            ],
            tips: [
                'Keep elbows close to body, don\'t flare out',
                'Maintain straight body line throughout',
                'Start with fewer reps and build up gradually',
                'Quality over quantity - perfect your form first'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/gaffdf170988f99344dbef286fc119b00fd486c997af3efa87e07b8d57473437f645c9c2b98060506b6c7314347de98b08ee2aa65051f7116dbd52073dd8ca31b_1280.jpg'
        },
        {
            id: 'pistol-squats',
            name: 'Pistol Squats',
            category: 'lower-body',
            difficulty: 'advanced',
            muscleGroups: ['quadriceps', 'glutes', 'hamstrings', 'core'],
            equipment: 'none',
            duration: 30,
            calories: 15,
            description: 'Advanced single-leg squat that requires exceptional strength, balance, and mobility.',
            instructions: [
                'Stand on one leg with other leg extended forward',
                'Keep extended leg straight and parallel to ground',
                'Lower body by bending standing leg until thigh is parallel to floor',
                'Keep extended leg elevated throughout movement',
                'Drive through heel to return to standing position'
            ],
            modifications: [
                'Beginner: Use TRX, hold onto sturdy object, or sit to box',
                'Intermediate: Partial range of motion pistol squats',
                'Advanced: Full range pistol squats with perfect form'
            ],
            benefits: [
                'Develops exceptional single-leg strength',
                'Improves balance and coordination significantly',
                'Builds functional mobility and flexibility',
                'Demonstrates advanced fitness level'
            ],
            tips: [
                'Master regular squats and single-leg balance first',
                'Start with assisted versions using support',
                'Work on ankle and hip mobility separately',
                'This is a goal exercise - build up gradually over months'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/ga0965b4a010d26599abea0178550e06807d66c6edb396394e3486e8d23fea2280fe54cea49ddb4d8f2246ed1334bc6992b6acd10e174993922011d8503075f63_1280.jpg'
        },
        // Core-focused exercises
        {
            id: 'bicycle-crunches',
            name: 'Bicycle Crunches',
            category: 'core',
            difficulty: 'intermediate',
            muscleGroups: ['abs', 'obliques', 'hip-flexors'],
            equipment: 'none',
            duration: 30,
            calories: 8,
            description: 'Dynamic core exercise that targets both the rectus abdominis and obliques through rotation.',
            instructions: [
                'Lie on back with hands behind head, knees bent',
                'Lift shoulder blades off ground into crunch position',
                'Bring right elbow toward left knee while extending right leg',
                'Switch sides, bringing left elbow toward right knee',
                'Continue alternating in smooth, controlled motion'
            ],
            modifications: [
                'Beginner: Keep feet on ground and just rotate upper body',
                'Intermediate: Standard bicycle crunches with leg movement',
                'Advanced: Slower tempo focusing on maximum contraction'
            ],
            benefits: [
                'Targets multiple abdominal muscles simultaneously',
                'Improves core rotational strength',
                'Enhances coordination',
                'Burns calories while building core strength'
            ],
            tips: [
                'Don\'t pull on neck with hands',
                'Focus on bringing elbow to knee, not knee to elbow',
                'Keep constant tension in core throughout',
                'Quality movement over speed'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g49469e1ca66c2fd3d6dd07462aca07f7e864b133e86c7ee042fdede8e47f963d663920e52b4a7f464c8a90e7629aa8420af1b97a58e4ee15eb6a12aee1d6e89d_1280.jpg'
        },
        {
            id: 'dead-bug',
            name: 'Dead Bug',
            category: 'core',
            difficulty: 'intermediate',
            muscleGroups: ['core', 'hip-flexors', 'shoulders'],
            equipment: 'none',
            duration: 45,
            calories: 6,
            description: 'Core stabilization exercise that teaches proper core engagement while moving limbs independently.',
            instructions: [
                'Lie on back with arms extended toward ceiling',
                'Bend hips and knees to 90 degrees',
                'Keep lower back pressed into floor',
                'Slowly extend opposite arm and leg away from body',
                'Return to start and repeat with other arm and leg'
            ],
            modifications: [
                'Beginner: Move only arms or only legs, not both',
                'Intermediate: Standard dead bug with opposite limb movement',
                'Advanced: Hold light weights in hands or add resistance bands'
            ],
            benefits: [
                'Improves core stability and control',
                'Teaches proper spine alignment',
                'Enhances coordination between limbs',
                'Prevents lower back pain'
            ],
            tips: [
                'Keep lower back pressed to floor throughout',
                'Move slowly and with control',
                'Don\'t let ribcage flare upward',
                'Breathe normally, don\'t hold breath'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g49469e1ca66c2fd3d6dd07462aca07f7e864b133e86c7ee042fdede8e47f963d663920e52b4a7f464c8a90e7629aa8420af1b97a58e4ee15eb6a12aee1d6e89d_1280.jpg'
        },
        // Additional functional movements
        {
            id: 'glute-bridges',
            name: 'Glute Bridges',
            category: 'lower-body',
            difficulty: 'beginner',
            muscleGroups: ['glutes', 'hamstrings', 'core'],
            equipment: 'none',
            duration: 30,
            calories: 6,
            description: 'Fundamental hip extension exercise that strengthens the posterior chain and improves hip mobility.',
            instructions: [
                'Lie on back with knees bent, feet flat on floor',
                'Keep feet hip-width apart and arms at sides',
                'Squeeze glutes and drive hips upward',
                'Create straight line from knees to shoulders',
                'Lower hips slowly back to starting position'
            ],
            modifications: [
                'Beginner: Standard glute bridges',
                'Intermediate: Single-leg glute bridges',
                'Advanced: Glute bridges with feet elevated'
            ],
            benefits: [
                'Strengthens glutes and hamstrings',
                'Improves hip extension mobility',
                'Counteracts effects of prolonged sitting',
                'Reduces lower back pain'
            ],
            tips: [
                'Squeeze glutes at top of movement',
                'Keep core engaged throughout',
                'Don\'t overarch lower back',
                'Drive through heels, not toes'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/gdb524aabbfa971088876e5648c17c0d6e2a87c220385b5ed8b2d394ef739397aad784686e0baa60665e635eb3da79434e58e575009e5e7b1dcdbbcf9e0e7efe1_1280.jpg'
        },
        {
            id: 'wall-sit',
            name: 'Wall Sit',
            category: 'lower-body',
            difficulty: 'beginner',
            muscleGroups: ['quadriceps', 'glutes', 'core'],
            equipment: 'wall',
            duration: 60,
            calories: 8,
            description: 'Isometric lower body exercise that builds muscular endurance in the legs and glutes.',
            instructions: [
                'Stand with back against wall, feet hip-width apart',
                'Walk feet forward about 2 feet from wall',
                'Slide down wall until thighs are parallel to floor',
                'Keep knees at 90-degree angles',
                'Hold position while breathing normally'
            ],
            modifications: [
                'Beginner: Hold for 15-30 seconds or don\'t go as low',
                'Intermediate: Hold for 30-60 seconds at 90 degrees',
                'Advanced: Single-leg wall sits or add weight'
            ],
            benefits: [
                'Builds muscular endurance in legs',
                'Strengthens quadriceps and glutes',
                'Improves mental toughness',
                'Low impact on joints'
            ],
            tips: [
                'Keep back flat against wall',
                'Distribute weight evenly on both legs',
                'Don\'t let knees cave inward',
                'Focus on breathing to manage discomfort'
            ],
            videoUrl: '',
            image: 'https://pixabay.com/get/g3a9054180aeef97b77b18e9b272d7aabd94bf9b2e223cbb4c32b0d6b4b18800faa1b53a02dc68a6d9e243dc6c37fe3415383a0fcdd1ee2178b4232e988a88450_1280.jpg'
        }
    ]
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ExercisesData;
}
