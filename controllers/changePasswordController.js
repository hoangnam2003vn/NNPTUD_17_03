let ChangePasswordService = require('../services/ChangePasswordService');
let { validatePasswordRequirements } = require('../dtos/ChangePasswordRequest');

module.exports = {
    /**
     * Handle change password request
     * Expected body: { oldPassword, newPassword }
     */
    changePassword: async function(req, res) {
        try {
            // Get user from request (set by CheckLogin middleware)
            let user = req.user;
            let { oldPassword, newPassword } = req.body;

            // Validate request body
            if (!oldPassword || !newPassword) {
                res.status(400).send({
                    success: false,
                    message: "Old password and new password are required"
                });
                return;
            }

            // Validate new password format before processing
            let validation = validatePasswordRequirements(newPassword);
            if (!validation.isValid) {
                res.status(400).send({
                    success: false,
                    message: validation.message
                });
                return;
            }

            // Call service to change password
            let result = await ChangePasswordService.changePassword(
                user._id,
                oldPassword,
                newPassword
            );

            // Send response based on service result
            res.status(result.statusCode).send({
                success: result.success,
                message: result.message
            });

        } catch (err) {
            res.status(500).send({
                success: false,
                message: "Error changing password: " + err.message
            });
        }
    }
};
