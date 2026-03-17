/**
 * RsaJwtController - Demo for RS256 JWT Service
 * Minh họa cách sử dụng RsaJwtService
 * KHÔNG integrate vào security config hiện tại
 */

let RsaJwtService = require('../services/RsaJwtService');

module.exports = {
    /**
     * Demo: Generate token with RS256
     * GET /api/v1/auth/rsa/generate-token
     */
    generateRsaToken: async function(req, res) {
        try {
            let user = req.user; // From CheckLogin middleware
            
            let result = RsaJwtService.generateToken(user);
            
            if (!result.token) {
                res.status(400).send({
                    success: false,
                    message: result.message,
                    instructions: RsaJwtService.getKeyGenerationInstructions()
                });
                return;
            }

            res.send({
                success: true,
                message: result.message,
                token: result.token,
                algorithm: 'RS256',
                note: 'This token uses RSA private key to sign (not integrated into main auth)'
            });

        } catch (err) {
            res.status(500).send({
                success: false,
                message: 'Error generating RS256 token: ' + err.message
            });
        }
    },

    /**
     * Demo: Validate token with RS256
     * POST /api/v1/auth/rsa/validate-token
     * Body: { token: "..." }
     */
    validateRsaToken: async function(req, res) {
        try {
            let { token } = req.body;
            
            if (!token) {
                res.status(400).send({
                    success: false,
                    message: 'Token is required'
                });
                return;
            }

            let result = RsaJwtService.validateToken(token);
            
            res.send({
                success: result.valid,
                message: result.message,
                payload: result.payload,
                algorithm: 'RS256'
            });

        } catch (err) {
            res.status(500).send({
                success: false,
                message: 'Error validating token: ' + err.message
            });
        }
    },

    /**
     * Get instructions for generating RSA keys
     * GET /api/v1/auth/rsa/instructions
     */
    getKeyInstructions: function(req, res) {
        res.send({
            success: true,
            message: 'Instructions for generating RSA keys',
            instructions: RsaJwtService.getKeyGenerationInstructions(),
            note: 'After generating keys, move them to ./keys/ folder in project root'
        });
    }
};
