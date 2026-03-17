let bcrypt = require('bcrypt');
let userModel = require('../schemas/users');
let { validatePasswordRequirements } = require('../dtos/ChangePasswordRequest');

module.exports = {
    /**
     * Change password for user
     * 
     * @param {string} userId - User ID
     * @param {string} oldPassword - Current password (plain text)
     * @param {string} newPassword - New password (plain text)
     * @returns {Promise<object>} { success: boolean, message: string, statusCode: number }
     */
    changePassword: async function(userId, oldPassword, newPassword) {
        try {
            // 1. Get user from database
            let user = await userModel.findById(userId);
            if (!user) {
                return {
                    success: false,
                    message: "User not found",
                    statusCode: 404
                };
            }

            // 2. Compare old password with stored password
            if (!bcrypt.compareSync(oldPassword, user.password)) {
                return {
                    success: false,
                    message: "Old password is incorrect",
                    statusCode: 400
                };
            }

            // 3. Validate new password requirements
            let validation = validatePasswordRequirements(newPassword);
            if (!validation.isValid) {
                return {
                    success: false,
                    message: validation.message,
                    statusCode: 400
                };
            }

            // 4. Encode new password and update
            // Note: The userSchema has pre('findOneAndUpdate') hook to hash password
            // But to be safe, we'll hash it manually here
            let salt = bcrypt.genSaltSync(10);
            let hashedPassword = bcrypt.hashSync(newPassword, salt);
            
            // 5. Update password in database
            user.password = hashedPassword;
            await user.save();

            return {
                success: true,
                message: "Password changed successfully",
                statusCode: 200
            };

        } catch (err) {
            return {
                success: false,
                message: err.message || "Error changing password",
                statusCode: 500
            };
        }
    }
};
