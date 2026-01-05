/**
 * Social Features Module for FitLife Pro
 * Handles community interactions, workout sharing, leaderboards, and challenges
 */

const SocialFeatures = {
    communityPosts: [],
    leaderboardData: [],
    activeChallenges: [],
    userProfile: {
        username: 'FitLifeUser',
        level: 1,
        points: 0,
        avatar: 'FL'
    },

    /**
     * Initialize social features
     */
    init() {
        console.log('SocialFeatures: Initializing...');
        this.loadSocialData();
        this.setupEventListeners();
        this.generateMockData();
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Workout sharing form
        const shareForm = document.getElementById('share-workout-form');
        if (shareForm) {
            shareForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.shareWorkout();
            });
        }
    },

    /**
     * Load social data from storage
     */
    loadSocialData() {
        const socialData = StorageManager.getItem(StorageManager.KEYS.SOCIAL_DATA, {});
        
        this.communityPosts = socialData.communityPosts || [];
        this.userProfile = socialData.userProfile || this.userProfile;
        
        // Update user profile with actual data if available
        this.updateUserProfile();
    },

    /**
     * Update user profile with fitness data
     */
    updateUserProfile() {
        const userData = StorageManager.getItem(StorageManager.KEYS.USER_DATA, {});
        const workoutHistory = StorageManager.getItem(StorageManager.KEYS.WORKOUT_HISTORY, []);
        
        // Calculate user level based on completed workouts
        const completedWorkouts = workoutHistory.filter(w => w.status === 'completed').length;
        this.userProfile.level = Math.floor(completedWorkouts / 5) + 1; // Level up every 5 workouts
        this.userProfile.points = completedWorkouts * 10; // 10 points per completed workout
        
        // Set username initials if available
        if (userData.profile && userData.profile.gender) {
            this.userProfile.avatar = userData.profile.gender === 'male' ? 'M' : 'F';
        }
        
        // Generate username if not set
        if (this.userProfile.username === 'FitLifeUser') {
            this.userProfile.username = this.generateUsername();
        }
    },

    /**
     * Generate a random username
     */
    generateUsername() {
        const adjectives = ['Fit', 'Strong', 'Active', 'Healthy', 'Power', 'Swift', 'Bold', 'Mighty'];
        const nouns = ['Warrior', 'Champion', 'Hero', 'Athlete', 'Tiger', 'Eagle', 'Phoenix', 'Lightning'];
        
        const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        const number = Math.floor(Math.random() * 99) + 1;
        
        return `${adjective}${noun}${number}`;
    },

    /**
     * Generate mock community data for demonstration
     */
    generateMockData() {
        // Generate mock leaderboard
        this.leaderboardData = [
            { username: 'FitnessKing23', points: 850, workouts: 85, streak: 12, level: 17 },
            { username: 'HealthyQueen', points: 720, workouts: 72, streak: 8, level: 15 },
            { username: 'PowerLifter99', points: 680, workouts: 68, streak: 15, level: 14 },
            { username: 'CardioChamp', points: 640, workouts: 64, streak: 6, level: 13 },
            { username: 'YogaMaster', points: 590, workouts: 59, streak: 9, level: 12 },
            { username: 'StrongWarrior', points: 530, workouts: 53, streak: 4, level: 11 },
            { username: 'FlexibilityPro', points: 480, workouts: 48, streak: 7, level: 10 },
            this.userProfile // Add current user
        ].sort((a, b) => b.points - a.points);

        // Update user rank
        this.userProfile.rank = this.leaderboardData.findIndex(user => user.username === this.userProfile.username) + 1;

        // Generate mock challenges
        this.activeChallenges = [
            {
                id: 'january-blast',
                title: 'January Fitness Blast',
                description: 'Complete 20 workouts this month',
                type: 'monthly',
                target: 20,
                current: Math.floor(Math.random() * 15) + 5,
                participants: 1247,
                daysLeft: 12,
                reward: 'Special Badge + 100 Points',
                difficulty: 'medium'
            },
            {
                id: 'core-crusher',
                title: 'Core Crusher Challenge',
                description: 'Do 500 total minutes of core exercises',
                type: 'special',
                target: 500,
                current: Math.floor(Math.random() * 200) + 50,
                participants: 892,
                daysLeft: 7,
                reward: 'Core Master Badge',
                difficulty: 'hard'
            },
            {
                id: 'morning-warrior',
                title: 'Morning Warrior',
                description: 'Complete 10 morning workouts (before 9 AM)',
                type: 'habit',
                target: 10,
                current: Math.floor(Math.random() * 6) + 2,
                participants: 634,
                daysLeft: 14,
                reward: 'Early Bird Badge',
                difficulty: 'easy'
            }
        ];

        // Generate mock community posts if none exist
        if (this.communityPosts.length === 0) {
            this.generateMockPosts();
        }
    },

    /**
     * Generate mock community posts
     */
    generateMockPosts() {
        const mockPosts = [
            {
                id: Date.now() - 1000,
                username: 'FitnessKing23',
                avatar: 'FK',
                timeAgo: '2 hours ago',
                content: 'Just crushed my personal record with 15-minute HIIT! Feeling amazing and ready to take on the day! 💪 #HIITWorkout #PersonalRecord',
                workout: 'HIIT Energy Blast',
                workoutDuration: 15,
                likes: 23,
                comments: 8,
                isLiked: false
            },
            {
                id: Date.now() - 2000,
                username: 'HealthyQueen',
                avatar: 'HQ',
                timeAgo: '4 hours ago',
                content: 'Morning yoga session complete! There\'s nothing like starting the day with mindful movement. Who else loves morning workouts?',
                workout: 'Morning Energy Boost',
                workoutDuration: 10,
                likes: 31,
                comments: 12,
                isLiked: true
            },
            {
                id: Date.now() - 3000,
                username: 'PowerLifter99',
                avatar: 'PL',
                timeAgo: '6 hours ago',
                content: 'Week 3 of my fitness journey and I can already feel the difference! Consistency is key, friends. Keep pushing! 🔥',
                workout: 'Full Body Strength',
                workoutDuration: 15,
                likes: 45,
                comments: 15,
                isLiked: false
            },
            {
                id: Date.now() - 4000,
                username: 'CardioChamp',
                avatar: 'CC',
                timeAgo: '8 hours ago',
                content: 'Loving these quick office break stretches! Perfect for those long work-from-home days. My back feels so much better! 🙌',
                workout: 'Office Break Stretch',
                workoutDuration: 5,
                likes: 18,
                comments: 6,
                isLiked: true
            },
            {
                id: Date.now() - 5000,
                username: 'YogaMaster',
                avatar: 'YM',
                timeAgo: '1 day ago',
                content: 'Just hit my 30-day streak! This app has completely transformed my relationship with fitness. Thank you, FitLife community! ❤️',
                workout: null,
                workoutDuration: 0,
                likes: 67,
                comments: 23,
                isLiked: true
            }
        ];

        this.communityPosts = [...mockPosts, ...this.communityPosts];
    },

    /**
     * Load and display community feed
     */
    loadCommunityFeed() {
        this.displayCommunityFeed();
        this.displayLeaderboard();
        this.displayActiveChallenges();
    },

    /**
     * Display community feed
     */
    displayCommunityFeed() {
        const container = document.getElementById('community-feed');
        if (!container) return;

        if (this.communityPosts.length === 0) {
            container.innerHTML = `
                <div class="text-center py-5">
                    <i class="fas fa-users fa-3x text-muted mb-3"></i>
                    <h4>Welcome to the Community!</h4>
                    <p class="text-muted">Be the first to share your workout and inspire others.</p>
                    <button class="btn btn-primary" onclick="document.getElementById('workout-share-text').focus()">
                        <i class="fas fa-plus me-2"></i>Share Your First Workout
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = this.communityPosts.map(post => this.createPostHTML(post)).join('');
    },

    /**
     * Create HTML for a community post
     */
    createPostHTML(post) {
        return `
            <div class="community-post">
                <div class="post-header">
                    <div class="post-avatar">${post.avatar}</div>
                    <div>
                        <div class="fw-bold">${post.username}</div>
                        <small class="text-muted">${post.timeAgo}</small>
                    </div>
                </div>
                
                <div class="post-content">
                    <p class="mb-2">${post.content}</p>
                    
                    ${post.workout ? `
                        <div class="workout-badge mb-3">
                            <i class="fas fa-dumbbell me-2"></i>
                            <strong>Completed:</strong> ${post.workout} (${post.workoutDuration} min)
                        </div>
                    ` : ''}
                </div>
                
                <div class="post-actions">
                    <button class="post-action ${post.isLiked ? 'text-danger' : ''}" onclick="SocialFeatures.toggleLike(${post.id})">
                        <i class="fas fa-heart me-1"></i>
                        <span id="likes-${post.id}">${post.likes}</span>
                    </button>
                    <button class="post-action" onclick="SocialFeatures.showComments(${post.id})">
                        <i class="fas fa-comment me-1"></i>
                        ${post.comments}
                    </button>
                    <button class="post-action" onclick="SocialFeatures.sharePost(${post.id})">
                        <i class="fas fa-share me-1"></i>
                        Share
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Toggle like on a post
     */
    toggleLike(postId) {
        const post = this.communityPosts.find(p => p.id === postId);
        if (!post) return;

        if (post.isLiked) {
            post.likes--;
            post.isLiked = false;
        } else {
            post.likes++;
            post.isLiked = true;
        }

        // Update display
        const likesElement = document.getElementById(`likes-${postId}`);
        if (likesElement) {
            likesElement.textContent = post.likes;
        }

        // Update like button style
        const likeButton = likesElement?.closest('.post-action');
        if (likeButton) {
            if (post.isLiked) {
                likeButton.classList.add('text-danger');
            } else {
                likeButton.classList.remove('text-danger');
            }
        }

        // Save to storage
        this.saveSocialData();
    },

    /**
     * Show comments for a post
     */
    showComments(postId) {
        const post = this.communityPosts.find(p => p.id === postId);
        if (!post) return;

        // Create comments modal
        let modal = document.getElementById('commentsModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal fade';
            modal.id = 'commentsModal';
            modal.innerHTML = `
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Comments</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="commentsModalBody">
                        </div>
                        <div class="modal-footer">
                            <div class="input-group">
                                <input type="text" class="form-control" placeholder="Add a comment..." id="commentInput">
                                <button class="btn btn-primary" onclick="SocialFeatures.addComment(${postId})">Post</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        const modalBody = document.getElementById('commentsModalBody');
        modalBody.innerHTML = `
            <div class="text-center text-muted py-3">
                <i class="fas fa-comments fa-2x mb-2"></i>
                <p>Be the first to comment on this post!</p>
            </div>
        `;

        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    },

    /**
     * Add comment to a post
     */
    addComment(postId) {
        const input = document.getElementById('commentInput');
        if (!input || !input.value.trim()) {
            showErrorMessage('Please enter a comment.');
            return;
        }

        const post = this.communityPosts.find(p => p.id === postId);
        if (post) {
            post.comments++;
            this.displayCommunityFeed(); // Refresh display
        }

        input.value = '';
        showSuccessMessage('Comment added!');
    },

    /**
     * Share a post
     */
    sharePost(postId) {
        if (navigator.share) {
            navigator.share({
                title: 'Check out this fitness post!',
                text: 'Great workout motivation from the FitLife community',
                url: window.location.href
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href).then(() => {
                showSuccessMessage('Post link copied to clipboard!');
            }).catch(() => {
                showErrorMessage('Could not share post. Please try again.');
            });
        }
    },

    /**
     * Share a workout
     */
    shareWorkout() {
        try {
            const shareText = document.getElementById('workout-share-text').value;
            const workoutType = document.getElementById('workout-share-type').value;
            const workoutSelect = document.getElementById('workout-share-type');
            const workoutName = workoutSelect.options[workoutSelect.selectedIndex].text;

            if (!shareText.trim()) {
                showErrorMessage('Please enter something about your workout experience.');
                return;
            }

            if (!workoutType) {
                showErrorMessage('Please select which workout you completed.');
                return;
            }

            // Create new post
            const newPost = {
                id: Date.now(),
                username: this.userProfile.username,
                avatar: this.userProfile.avatar,
                timeAgo: 'just now',
                content: shareText,
                workout: workoutName,
                workoutDuration: this.getWorkoutDuration(workoutType),
                likes: 0,
                comments: 0,
                isLiked: false
            };

            // Add to beginning of posts array
            this.communityPosts.unshift(newPost);

            // Clear form
            document.getElementById('workout-share-text').value = '';
            document.getElementById('workout-share-type').value = '';

            // Update display
            this.displayCommunityFeed();

            // Save to storage
            this.saveSocialData();

            // Award points
            this.userProfile.points += 5;
            
            showSuccessMessage('Workout shared! You earned 5 points! 🎉');

        } catch (error) {
            console.error('SocialFeatures: Error sharing workout:', error);
            showErrorMessage('Failed to share workout. Please try again.');
        }
    },

    /**
     * Get workout duration for sharing
     */
    getWorkoutDuration(workoutType) {
        const durations = {
            'morning-energy': 5,
            'office-break': 5,
            'strength-building': 15,
            'cardio-blast': 10
        };
        return durations[workoutType] || 10;
    },

    /**
     * Display leaderboard
     */
    displayLeaderboard() {
        const container = document.getElementById('leaderboard');
        if (!container) return;

        // Show top 5 users
        const topUsers = this.leaderboardData.slice(0, 5);
        
        container.innerHTML = topUsers.map((user, index) => {
            const isCurrentUser = user.username === this.userProfile.username;
            return `
                <div class="leaderboard-item ${isCurrentUser ? 'bg-light' : ''}">
                    <div class="leaderboard-position ${this.getPositionClass(index + 1)}">
                        ${index + 1}
                    </div>
                    <div class="flex-grow-1">
                        <div class="fw-bold">${user.username} ${isCurrentUser ? '(You)' : ''}</div>
                        <small class="text-muted">${user.workouts} workouts • ${user.streak} day streak</small>
                    </div>
                    <div class="text-end">
                        <div class="fw-bold text-primary">${user.points}</div>
                        <small class="text-muted">points</small>
                    </div>
                </div>
            `;
        }).join('');

        // Add user's position if not in top 5
        if (this.userProfile.rank > 5) {
            container.innerHTML += `
                <div class="text-center my-2">
                    <small class="text-muted">...</small>
                </div>
                <div class="leaderboard-item bg-light">
                    <div class="leaderboard-position">
                        ${this.userProfile.rank}
                    </div>
                    <div class="flex-grow-1">
                        <div class="fw-bold">${this.userProfile.username} (You)</div>
                        <small class="text-muted">${this.userProfile.workouts || 0} workouts</small>
                    </div>
                    <div class="text-end">
                        <div class="fw-bold text-primary">${this.userProfile.points}</div>
                        <small class="text-muted">points</small>
                    </div>
                </div>
            `;
        }
    },

    /**
     * Get position class for leaderboard styling
     */
    getPositionClass(position) {
        switch (position) {
            case 1: return 'first';
            case 2: return 'second';
            case 3: return 'third';
            default: return '';
        }
    },

    /**
     * Display active challenges
     */
    displayActiveChallenges() {
        const container = document.getElementById('active-challenges');
        if (!container) return;

        container.innerHTML = this.activeChallenges.map(challenge => {
            const progress = (challenge.current / challenge.target) * 100;
            const difficultyColor = this.getDifficultyColor(challenge.difficulty);
            
            return `
                <div class="challenge-card">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h6 class="mb-0">${challenge.title}</h6>
                        <span class="badge bg-${difficultyColor}">${challenge.difficulty}</span>
                    </div>
                    
                    <p class="text-muted mb-3">${challenge.description}</p>
                    
                    <div class="challenge-progress">
                        <div class="challenge-progress-fill" style="width: ${Math.min(100, progress)}%"></div>
                    </div>
                    
                    <div class="d-flex justify-content-between align-items-center mt-2 mb-3">
                        <span class="small">${challenge.current} / ${challenge.target}</span>
                        <span class="small">${Math.round(progress)}% complete</span>
                    </div>
                    
                    <div class="challenge-info">
                        <div class="row g-2 text-center">
                            <div class="col-4">
                                <small class="text-muted">Participants</small><br>
                                <strong>${challenge.participants}</strong>
                            </div>
                            <div class="col-4">
                                <small class="text-muted">Days Left</small><br>
                                <strong>${challenge.daysLeft}</strong>
                            </div>
                            <div class="col-4">
                                <small class="text-muted">Reward</small><br>
                                <small><strong>${challenge.reward}</strong></small>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-3 text-center">
                        <button class="btn btn-outline-primary btn-sm" onclick="SocialFeatures.joinChallenge('${challenge.id}')">
                            ${this.isChallengeJoined(challenge.id) ? 'View Progress' : 'Join Challenge'}
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    /**
     * Get difficulty color
     */
    getDifficultyColor(difficulty) {
        const colors = {
            'easy': 'success',
            'medium': 'warning',
            'hard': 'danger'
        };
        return colors[difficulty] || 'secondary';
    },

    /**
     * Check if user has joined a challenge
     */
    isChallengeJoined(challengeId) {
        // For demo purposes, assume user has joined all challenges
        return true;
    },

    /**
     * Join a challenge
     */
    joinChallenge(challengeId) {
        const challenge = this.activeChallenges.find(c => c.id === challengeId);
        if (!challenge) return;

        if (this.isChallengeJoined(challengeId)) {
            // Show challenge details
            this.showChallengeDetails(challengeId);
        } else {
            // Join the challenge
            challenge.participants++;
            showSuccessMessage(`You've joined the ${challenge.title}! Good luck! 🎯`);
            this.displayActiveChallenges();
        }
    },

    /**
     * Show challenge details
     */
    showChallengeDetails(challengeId) {
        const challenge = this.activeChallenges.find(c => c.id === challengeId);
        if (!challenge) return;

        // Create challenge modal
        let modal = document.getElementById('challengeModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.className = 'modal fade';
            modal.id = 'challengeModal';
            modal.innerHTML = `
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="challengeModalLabel">Challenge Details</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body" id="challengeModalBody">
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" class="btn btn-primary">Keep Going!</button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }

        const modalLabel = document.getElementById('challengeModalLabel');
        const modalBody = document.getElementById('challengeModalBody');
        const progress = (challenge.current / challenge.target) * 100;
        
        modalLabel.textContent = challenge.title;
        modalBody.innerHTML = `
            <div class="text-center mb-4">
                <h3 class="text-primary">${Math.round(progress)}%</h3>
                <p class="text-muted">Challenge Progress</p>
            </div>
            
            <div class="challenge-progress mb-4">
                <div class="challenge-progress-fill" style="width: ${Math.min(100, progress)}%"></div>
            </div>
            
            <div class="row g-3 mb-4">
                <div class="col-6 text-center">
                    <h4 class="text-success">${challenge.current}</h4>
                    <small class="text-muted">Current Progress</small>
                </div>
                <div class="col-6 text-center">
                    <h4 class="text-primary">${challenge.target}</h4>
                    <small class="text-muted">Target Goal</small>
                </div>
                <div class="col-6 text-center">
                    <h4 class="text-warning">${challenge.daysLeft}</h4>
                    <small class="text-muted">Days Remaining</small>
                </div>
                <div class="col-6 text-center">
                    <h4 class="text-info">${challenge.participants}</h4>
                    <small class="text-muted">Participants</small>
                </div>
            </div>
            
            <div class="alert alert-info">
                <h6>🏆 Reward</h6>
                <p class="mb-0">${challenge.reward}</p>
            </div>
            
            <div class="mt-3">
                <h6>Challenge Description</h6>
                <p class="text-muted">${challenge.description}</p>
                
                <div class="mt-3">
                    <small class="text-muted">
                        <i class="fas fa-info-circle me-1"></i>
                        Keep completing workouts to progress in this challenge!
                    </small>
                </div>
            </div>
        `;

        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    },

    /**
     * Create a new challenge
     */
    createChallenge(challengeData) {
        const newChallenge = {
            id: Date.now().toString(),
            ...challengeData,
            current: 0,
            participants: 1
        };

        this.activeChallenges.unshift(newChallenge);
        this.displayActiveChallenges();
        this.saveSocialData();
    },

    /**
     * Update challenge progress
     */
    updateChallengeProgress(challengeId, progress) {
        const challenge = this.activeChallenges.find(c => c.id === challengeId);
        if (challenge) {
            challenge.current = Math.min(challenge.target, challenge.current + progress);
            
            // Check if challenge is completed
            if (challenge.current >= challenge.target) {
                this.completeChallenge(challengeId);
            }
            
            this.displayActiveChallenges();
            this.saveSocialData();
        }
    },

    /**
     * Complete a challenge
     */
    completeChallenge(challengeId) {
        const challenge = this.activeChallenges.find(c => c.id === challengeId);
        if (!challenge) return;

        // Award points
        this.userProfile.points += 50;
        
        // Show completion notification
        const notification = document.createElement('div');
        notification.className = 'challenge-completion-notification';
        notification.innerHTML = `
            <div class="challenge-completion-popup">
                <div class="text-center">
                    <i class="fas fa-trophy fa-3x text-warning mb-3"></i>
                    <h4>Challenge Completed!</h4>
                    <h5>${challenge.title}</h5>
                    <p class="text-muted">${challenge.reward}</p>
                    <p class="text-success">+50 Points Earned!</p>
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
        
        const popup = notification.querySelector('.challenge-completion-popup');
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
                notification.parentNode.removeChild(notification);
            }
        }, 4000);
        
        // Click to dismiss
        notification.addEventListener('click', () => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        });

        // Remove challenge from active list
        this.activeChallenges = this.activeChallenges.filter(c => c.id !== challengeId);
    },

    /**
     * Handle workout completion for social features
     */
    onWorkoutComplete(workoutData) {
        // Update challenge progress
        this.activeChallenges.forEach(challenge => {
            switch (challenge.type) {
                case 'monthly':
                    this.updateChallengeProgress(challenge.id, 1);
                    break;
                case 'special':
                    if (workoutData.workoutName && workoutData.workoutName.toLowerCase().includes('core')) {
                        this.updateChallengeProgress(challenge.id, workoutData.duration || 0);
                    }
                    break;
                case 'habit':
                    if (workoutData.startTime) {
                        const hour = new Date(workoutData.startTime).getHours();
                        if (hour < 9) {
                            this.updateChallengeProgress(challenge.id, 1);
                        }
                    }
                    break;
            }
        });

        // Award points for workout completion
        this.userProfile.points += 10;
        this.updateUserLevel();

        // Save data
        this.saveSocialData();
    },

    /**
     * Update user level based on points
     */
    updateUserLevel() {
        const newLevel = Math.floor(this.userProfile.points / 100) + 1;
        if (newLevel > this.userProfile.level) {
            this.userProfile.level = newLevel;
            showSuccessMessage(`Level Up! You're now Level ${newLevel}! 🎉`);
        }
    },

    /**
     * Get user social stats
     */
    getUserStats() {
        return {
            username: this.userProfile.username,
            level: this.userProfile.level,
            points: this.userProfile.points,
            rank: this.userProfile.rank || this.leaderboardData.length,
            postsShared: this.communityPosts.filter(p => p.username === this.userProfile.username).length,
            challengesActive: this.activeChallenges.length
        };
    },

    /**
     * Save social data to storage
     */
    saveSocialData() {
        const socialData = {
            communityPosts: this.communityPosts.slice(0, 50), // Keep only latest 50 posts
            userProfile: this.userProfile
        };
        
        StorageManager.setItem(StorageManager.KEYS.SOCIAL_DATA, socialData);
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SocialFeatures;
}
