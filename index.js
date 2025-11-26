function createLoginTracker(userInfo) {
    let attemptCount = 0;
    const maxAttempts = 3;

    const loginAttempt = (passwordAttempt) => {
        // Check if account is locked
        if (attemptCount >= maxAttempts) {
            return "Account locked due to too many failed login attempts";
        }

        // Check password
        if (passwordAttempt === userInfo.password) {
            return "Login successful";
        } else {
            attemptCount++;
            
            // For attempts 1, 2, and 3, show failed attempt message
            if (attemptCount <= maxAttempts) {
                return `Attempt ${attemptCount}: Login failed`;
            } else {
                return "Account locked due to too many failed login attempts";
            }
        }
    };

    return loginAttempt;
}

module.exports = { createLoginTracker };