/**
 * TEST_USAGE.js - Ví dụ cách test API
 * 
 * API 1: Change Password
 * ----------------------
 * PUT /api/v1/auth/change-password
 * Headers: Authorization: <token> (hoặc Cookie: LOGIN_NNPTUD_S3=<token>)
 * Body: {
 *   "oldPassword": "CurrentPassword123!",
 *   "newPassword": "NewPassword456@"
 * }
 * 
 * Response Success (200):
 * {
 *   "success": true,
 *   "message": "Password changed successfully"
 * }
 * 
 * Response Error (400):
 * {
 *   "success": false,
 *   "message": "Old password is incorrect" 
 *   // hoặc "Password must be at least 8 characters long"
 *   // hoặc "Password must contain at least 1 uppercase letter"
 *   // hoặc "Password must contain at least 1 digit"
 *   // hoặc "Password must contain at least 1 special character"
 * }
 * 
 * 
 * API 2: RS256 JWT Demo
 * ----------------------
 * 
 * Bước 1: Generate RSA Keys (Run in terminal, một lần duy nhất)
 * openssl genrsa -out private.pem 2048
 * openssl rsa -in private.pem -pubout -out public.pem
 * mkdir keys
 * Move private.pem và public.pem vào ./keys/ folder
 * 
 * Bước 2: Get Key Generation Instructions
 * GET /api/v1/auth/rsa/instructions
 * (Không cần authentication)
 * 
 * Bước 3: Generate Token with RS256
 * GET /api/v1/auth/rsa/generate-token
 * Headers: Authorization: <token> (hoặc Cookie: LOGIN_NNPTUD_S3=<token>)
 * 
 * Response (200):
 * {
 *   "success": true,
 *   "message": "Token generated successfully with RS256",
 *   "token": "eyJhbGc...",
 *   "algorithm": "RS256"
 * }
 * 
 * Nếu keys không có:
 * {
 *   "success": false,
 *   "message": "Private key file not found...",
 *   "instructions": { ... }
 * }
 * 
 * Bước 4: Validate Token with RS256
 * POST /api/v1/auth/rsa/validate-token
 * Body: {
 *   "token": "eyJhbGc..."
 * }
 * 
 * Response (200):
 * {
 *   "success": true,
 *   "message": "Token is valid",
 *   "payload": {
 *     "id": "...",
 *     "username": "...",
 *     "email": "...",
 *     "iat": ...,
 *     "exp": ...
 *   },
 *   "algorithm": "RS256"
 * }
 * 
 * 
 * Password Requirements (Change Password)
 * ----------------------------------------
 * - At least 8 characters
 * - At least 1 uppercase letter (A-Z)
 * - At least 1 lowercase letter (a-z)
 * - At least 1 digit (0-9)
 * - At least 1 special character (!@#$%^&*...)
 * 
 * Example valid password: "SecurePass123!"
 * 
 * 
 * cURL Examples
 * ----------------------------------------
 * 
 * 1. Login trước để lấy token:
 * curl -X POST http://localhost:3000/api/v1/auth/login \
 *   -H "Content-Type: application/json" \
 *   -d '{"username": "testuser", "password": "TestPass123!"}'
 * 
 * 2. Change password:
 * curl -X PUT http://localhost:3000/api/v1/auth/change-password \
 *   -H "Content-Type: application/json" \
 *   -H "Authorization: <token từ login>" \
 *   -d '{"oldPassword": "TestPass123!", "newPassword": "NewPass456@"}'
 * 
 * 3. Generate RS256 token:
 * curl -X GET http://localhost:3000/api/v1/auth/rsa/generate-token \
 *   -H "Authorization: <token>"
 * 
 * 4. Validate RS256 token:
 * curl -X POST http://localhost:3000/api/v1/auth/rsa/validate-token \
 *   -H "Content-Type: application/json" \
 *   -d '{"token": "<rs256_token>"}'
 * 
 * 5. Get key instructions:
 * curl http://localhost:3000/api/v1/auth/rsa/instructions
 */

// Ví dụ JavaScript để test:
async function testChangePassword() {
    const response = await fetch('http://localhost:3000/api/v1/auth/change-password', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'your_jwt_token_here'
        },
        body: JSON.stringify({
            oldPassword: 'CurrentPassword123!',
            newPassword: 'NewPassword456@'
        })
    });
    
    const result = await response.json();
    console.log(result);
}

async function testRsaTokenGeneration() {
    const response = await fetch('http://localhost:3000/api/v1/auth/rsa/generate-token', {
        method: 'GET',
        headers: {
            'Authorization': 'your_jwt_token_here'
        }
    });
    
    const result = await response.json();
    console.log(result);
}

async function testRsaTokenValidation(token) {
    const response = await fetch('http://localhost:3000/api/v1/auth/rsa/validate-token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            token: token
        })
    });
    
    const result = await response.json();
    console.log(result);
}

// Export để sử dụng ở chỗ khác nếu cần
module.exports = {
    testChangePassword,
    testRsaTokenGeneration,
    testRsaTokenValidation
};
