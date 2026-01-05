/**
 * Storage Manager for FitLife Pro
 * Handles localStorage operations with error handling and data validation
 */

const StorageManager = {
    // Storage keys
    KEYS: {
        USER_DATA: 'fitlife_user_data',
        WORKOUT_HISTORY: 'fitlife_workout_history',
        PROGRESS_DATA: 'fitlife_progress_data',
        MEAL_PLANS: 'fitlife_meal_plans',
        SETTINGS: 'fitlife_settings',
        ACHIEVEMENTS: 'fitlife_achievements',
        CUSTOM_WORKOUTS: 'fitlife_custom_workouts',
        SOCIAL_DATA: 'fitlife_social_data'
    },

    /**
     * Initialize the storage manager
     */
    init() {
        console.log('StorageManager: Initializing...');
        this.checkStorageAvailability();
        this.migrateOldData();
        this.cleanupExpiredData();
    },

    /**
     * Check if localStorage is available
     * @returns {boolean} True if localStorage is available
     */
    checkStorageAvailability() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            console.error('StorageManager: localStorage is not available');
            return false;
        }
    },

    /**
     * Store an item in localStorage
     * @param {string} key - Storage key
     * @param {*} value - Value to store
     * @returns {boolean} True if successful
     */
    setItem(key, value) {
        try {
            const dataToStore = {
                value: value,
                timestamp: Date.now(),
                version: '1.0'
            };
            localStorage.setItem(key, JSON.stringify(dataToStore));
            console.log(`StorageManager: Stored item with key: ${key}`);
            return true;
        } catch (error) {
            console.error('StorageManager: Error storing item:', error);
            this.handleStorageError(error, key);
            return false;
        }
    },

    /**
     * Retrieve an item from localStorage
     * @param {string} key - Storage key
     * @param {*} defaultValue - Default value if not found
     * @returns {*} Retrieved value or default value
     */
    getItem(key, defaultValue = null) {
        try {
            const storedData = localStorage.getItem(key);
            if (!storedData) {
                return defaultValue;
            }

            const parsedData = JSON.parse(storedData);
            
            // Handle legacy data without wrapper
            if (!parsedData.hasOwnProperty('value')) {
                return parsedData;
            }

            // Check if data is expired (older than 30 days)
            const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
            if (parsedData.timestamp && parsedData.timestamp < thirtyDaysAgo) {
                console.log(`StorageManager: Data for key ${key} is expired, removing...`);
                this.removeItem(key);
                return defaultValue;
            }

            return parsedData.value;
        } catch (error) {
            console.error('StorageManager: Error retrieving item:', error);
            return defaultValue;
        }
    },

    /**
     * Remove an item from localStorage
     * @param {string} key - Storage key
     * @returns {boolean} True if successful
     */
    removeItem(key) {
        try {
            localStorage.removeItem(key);
            console.log(`StorageManager: Removed item with key: ${key}`);
            return true;
        } catch (error) {
            console.error('StorageManager: Error removing item:', error);
            return false;
        }
    },

    /**
     * Clear all stored data
     * @returns {boolean} True if successful
     */
    clearAll() {
        try {
            // Only clear our app's data
            Object.values(this.KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            console.log('StorageManager: Cleared all app data');
            return true;
        } catch (error) {
            console.error('StorageManager: Error clearing data:', error);
            return false;
        }
    },

    /**
     * Get storage usage information
     * @returns {object} Storage usage stats
     */
    getStorageInfo() {
        try {
            let totalSize = 0;
            const itemSizes = {};

            Object.entries(this.KEYS).forEach(([name, key]) => {
                const item = localStorage.getItem(key);
                if (item) {
                    const size = new Blob([item]).size;
                    itemSizes[name] = size;
                    totalSize += size;
                }
            });

            return {
                totalSize,
                itemSizes,
                totalSizeFormatted: this.formatBytes(totalSize),
                availableSpace: this.getAvailableSpace()
            };
        } catch (error) {
            console.error('StorageManager: Error getting storage info:', error);
            return null;
        }
    },

    /**
     * Format bytes to human readable format
     * @param {number} bytes - Bytes to format
     * @returns {string} Formatted string
     */
    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },

    /**
     * Estimate available localStorage space
     * @returns {number} Available space in bytes (approximate)
     */
    getAvailableSpace() {
        try {
            let estimate = 0;
            const test = '0'.repeat(1024); // 1KB string
            let i = 0;
            
            // Test writing 1KB chunks until we hit the limit
            while (i < 10240) { // Max 10MB test
                try {
                    localStorage.setItem('__space_test__', test.repeat(i));
                    estimate = i * 1024;
                    i++;
                } catch (e) {
                    break;
                }
            }
            
            localStorage.removeItem('__space_test__');
            return estimate;
        } catch (error) {
            return -1; // Unknown
        }
    },

    /**
     * Handle storage errors
     * @param {Error} error - The error object
     * @param {string} key - The storage key that caused the error
     */
    handleStorageError(error, key) {
        if (error.name === 'QuotaExceededError') {
            console.warn('StorageManager: Storage quota exceeded');
            this.cleanupOldData();
            
            // Try to notify user
            if (typeof showErrorMessage === 'function') {
                showErrorMessage('Storage is full. Some old data has been cleared to make space.');
            }
        } else if (error.name === 'SecurityError') {
            console.error('StorageManager: Storage access denied (private browsing?)');
        }
    },

    /**
     * Cleanup old or unnecessary data
     */
    cleanupOldData() {
        try {
            const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
            
            // Clean up workout history older than 7 days if storage is tight
            const workoutHistory = this.getItem(this.KEYS.WORKOUT_HISTORY, []);
            if (Array.isArray(workoutHistory)) {
                const recentWorkouts = workoutHistory.filter(workout => {
                    return workout.date && new Date(workout.date).getTime() > sevenDaysAgo;
                });
                
                if (recentWorkouts.length < workoutHistory.length) {
                    this.setItem(this.KEYS.WORKOUT_HISTORY, recentWorkouts);
                    console.log('StorageManager: Cleaned up old workout history');
                }
            }

            // Clean up old progress photos if any
            const userData = this.getItem(this.KEYS.USER_DATA, {});
            if (userData.progressPhotos && userData.progressPhotos.length > 10) {
                // Keep only the 10 most recent photos
                userData.progressPhotos = userData.progressPhotos
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 10);
                this.setItem(this.KEYS.USER_DATA, userData);
                console.log('StorageManager: Cleaned up old progress photos');
            }

        } catch (error) {
            console.error('StorageManager: Error during cleanup:', error);
        }
    },

    /**
     * Clean up expired data
     */
    cleanupExpiredData() {
        try {
            const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
            
            Object.values(this.KEYS).forEach(key => {
                const item = localStorage.getItem(key);
                if (item) {
                    try {
                        const parsedData = JSON.parse(item);
                        if (parsedData.timestamp && parsedData.timestamp < thirtyDaysAgo) {
                            localStorage.removeItem(key);
                            console.log(`StorageManager: Removed expired data for key: ${key}`);
                        }
                    } catch (e) {
                        // Invalid JSON, remove it
                        localStorage.removeItem(key);
                    }
                }
            });
        } catch (error) {
            console.error('StorageManager: Error cleaning expired data:', error);
        }
    },

    /**
     * Migrate data from older versions
     */
    migrateOldData() {
        try {
            // Check for old data format and migrate if necessary
            const oldUserData = localStorage.getItem('user_data');
            if (oldUserData && !localStorage.getItem(this.KEYS.USER_DATA)) {
                const parsedOldData = JSON.parse(oldUserData);
                this.setItem(this.KEYS.USER_DATA, parsedOldData);
                localStorage.removeItem('user_data');
                console.log('StorageManager: Migrated old user data');
            }
        } catch (error) {
            console.error('StorageManager: Error during data migration:', error);
        }
    },

    /**
     * Export all data for backup
     * @returns {object} All stored data
     */
    exportData() {
        try {
            const exportData = {};
            Object.entries(this.KEYS).forEach(([name, key]) => {
                const data = this.getItem(key);
                if (data !== null) {
                    exportData[name] = data;
                }
            });
            
            exportData.exportDate = new Date().toISOString();
            exportData.version = '1.0';
            
            return exportData;
        } catch (error) {
            console.error('StorageManager: Error exporting data:', error);
            return null;
        }
    },

    /**
     * Import data from backup
     * @param {object} data - Data to import
     * @returns {boolean} True if successful
     */
    importData(data) {
        try {
            if (!data || typeof data !== 'object') {
                throw new Error('Invalid data format');
            }

            // Validate data structure
            if (!data.version) {
                throw new Error('Data version not found');
            }

            // Import each data type
            Object.entries(this.KEYS).forEach(([name, key]) => {
                if (data.hasOwnProperty(name)) {
                    this.setItem(key, data[name]);
                }
            });

            console.log('StorageManager: Data imported successfully');
            return true;
        } catch (error) {
            console.error('StorageManager: Error importing data:', error);
            return false;
        }
    },

    /**
     * Add data to an array in storage
     * @param {string} key - Storage key
     * @param {*} item - Item to add
     * @param {number} maxItems - Maximum items to keep
     */
    addToArray(key, item, maxItems = null) {
        try {
            const array = this.getItem(key, []);
            if (!Array.isArray(array)) {
                console.error('StorageManager: Stored data is not an array');
                return false;
            }

            array.push(item);

            // Trim array if max items specified
            if (maxItems && array.length > maxItems) {
                array.splice(0, array.length - maxItems);
            }

            return this.setItem(key, array);
        } catch (error) {
            console.error('StorageManager: Error adding to array:', error);
            return false;
        }
    },

    /**
     * Update an item in an array
     * @param {string} key - Storage key
     * @param {Function} predicate - Function to find the item
     * @param {*} updatedItem - Updated item
     */
    updateArrayItem(key, predicate, updatedItem) {
        try {
            const array = this.getItem(key, []);
            if (!Array.isArray(array)) {
                return false;
            }

            const index = array.findIndex(predicate);
            if (index !== -1) {
                array[index] = updatedItem;
                return this.setItem(key, array);
            }

            return false;
        } catch (error) {
            console.error('StorageManager: Error updating array item:', error);
            return false;
        }
    },

    /**
     * Remove an item from an array
     * @param {string} key - Storage key
     * @param {Function} predicate - Function to find the item
     */
    removeFromArray(key, predicate) {
        try {
            const array = this.getItem(key, []);
            if (!Array.isArray(array)) {
                return false;
            }

            const index = array.findIndex(predicate);
            if (index !== -1) {
                array.splice(index, 1);
                return this.setItem(key, array);
            }

            return false;
        } catch (error) {
            console.error('StorageManager: Error removing from array:', error);
            return false;
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
}
