/**
 * DTO: ChangePasswordRequest
 * Dùng để validate request change password
 */
module.exports = {
    ChangePasswordRequest: {
        oldPassword: {
            type: String,
            required: true,
            minlength: [1, "Old password is required"]
        },
        newPassword: {
            type: String,
            required: true,
            minlength: [8, "New password must be at least 8 characters"]
        }
    },

    /**
     * Validate password requirements
     * - At least 8 characters
     * - At least 1 uppercase letter
     * - At least 1 lowercase letter
     * - At least 1 digit
     * - At least 1 special character
     * 
     * @param {string} password - Password to validate
     * @returns {object} { isValid: boolean, message: string }
     */
    validatePasswordRequirements: function(password) {
        const requirements = {
            minLength: password.length >= 8,
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasDigit: /[0-9]/.test(password),
            hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };

        if (!requirements.minLength) {
            return { 
                isValid: false, 
                message: "Password must be at least 8 characters long" 
            };
        }
        if (!requirements.hasUppercase) {
            return { 
                isValid: false, 
                message: "Password must contain at least 1 uppercase letter" 
            };
        }
        if (!requirements.hasLowercase) {
            return { 
                isValid: false, 
                message: "Password must contain at least 1 lowercase letter" 
            };
        }
        if (!requirements.hasDigit) {
            return { 
                isValid: false, 
                message: "Password must contain at least 1 digit" 
            };
        }
        if (!requirements.hasSpecialChar) {
            return { 
                isValid: false, 
                message: "Password must contain at least 1 special character (!@#$%^&*...)" 
            };
        }

        return { 
            isValid: true, 
            message: "Password meets all requirements" 
        };
    }
};
