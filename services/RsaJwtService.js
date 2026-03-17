/**
 * RsaJwtService - Minh họa sử dụng RS256 (RSA) cho JWT
 * 
 * RS256 dùng Private Key để sign và Public Key để verify
 * 
 * Cần tạo file:
 * - private.pem (private key)
 * - public.pem (public key)
 * 
 * Để generate RSA key 2048:
 * 1. Private key: openssl genrsa -out private.pem 2048
 * 2. Public key: openssl rsa -in private.pem -pubout -out public.pem
 */

let jwt = require('jsonwebtoken');
let fs = require('fs');
let path = require('path');

module.exports = {
    /**
     * Generate RSA JWT token (RS256)
     * @param {object} user - User object with _id and username
     * @returns {string} JWT token
     */
    generateToken: function(user) {
        try {
            // Load private key
            let privateKeyPath = path.join(__dirname, '../keys/private.pem');
            
            // If keys don't exist, generate sample token message
            if (!fs.existsSync(privateKeyPath)) {
                console.warn('Warning: private.pem not found at', privateKeyPath);
                // Return a sample message instead of failing
                return {
                    token: null,
                    message: 'Private key file not found. Generate RSA keys using: openssl genrsa -out private.pem 2048',
                    keyPath: privateKeyPath
                };
            }

            let privateKey = fs.readFileSync(privateKeyPath, 'utf8');

            // Generate token with RS256 algorithm
            let token = jwt.sign(
                {
                    id: user._id,
                    username: user.username,
                    email: user.email
                },
                privateKey,
                {
                    algorithm: 'RS256',
                    expiresIn: '1d'
                }
            );

            return {
                token: token,
                message: 'Token generated successfully with RS256'
            };

        } catch (err) {
            return {
                token: null,
                message: 'Error generating token: ' + err.message
            };
        }
    },

    /**
     * Validate RSA JWT token (RS256)
     * @param {string} token - JWT token to validate
     * @returns {object} { valid: boolean, payload: object, message: string }
     */
    validateToken: function(token) {
        try {
            // Load public key
            let publicKeyPath = path.join(__dirname, '../keys/public.pem');

            if (!fs.existsSync(publicKeyPath)) {
                return {
                    valid: false,
                    payload: null,
                    message: 'Public key file not found. Generate RSA keys using: openssl rsa -in private.pem -pubout -out public.pem'
                };
            }

            let publicKey = fs.readFileSync(publicKeyPath, 'utf8');

            // Verify token with RS256 algorithm
            let decoded = jwt.verify(token, publicKey, {
                algorithms: ['RS256']
            });

            return {
                valid: true,
                payload: decoded,
                message: 'Token is valid'
            };

        } catch (err) {
            return {
                valid: false,
                payload: null,
                message: 'Token validation failed: ' + err.message
            };
        }
    },

    /**
     * Instruction: How to generate RSA keys
     * Returns instructions for key generation
     */
    getKeyGenerationInstructions: function() {
        return {
            step1: 'Generate private key (2048 bits)',
            command1: 'openssl genrsa -out private.pem 2048',
            
            step2: 'Generate public key from private key',
            command2: 'openssl rsa -in private.pem -pubout -out public.pem',
            
            step3: 'Create keys folder in project root',
            command3: 'mkdir keys',
            
            step4: 'Move generated PEM files to keys folder',
            command4: 'Move private.pem and public.pem to ./keys/ directory',
            
            note: 'Keys should be stored in project root ./keys/ folder'
        };
    }
};
