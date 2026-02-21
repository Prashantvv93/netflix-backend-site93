const axios = require('axios');

async function testLogin() {
    // Use a known user created in view_users.js or create a new one if needed
    // Based on previous output: email: 'abcd1001@gmail.com', password: 'password123' (assuming from test_signup_debug or similar)
    // We'll try to login with the user we just saw in the terminal or a generic test one.
    const email = 'abcd1001@gmail.com';
    const password = 'password123'; // Assuming this was the password used. If not, this might fail with 400.

    console.log(`Attempting login for ${email}...`);

    try {
        const response = await axios.post('http://localhost:5001/api/auth/login', {
            email: email,
            password: password
        });
        console.log('Login Success:', response.data);
    } catch (error) {
        if (error.response) {
            console.error('Login Failed Status:', error.response.status);
            console.error('Login Failed Data:', error.response.data);
        } else {
            console.error('Network/Server Error:', error.message);
            console.error('Error Code:', error.code); // e.g., ECONNREFUSED
        }
    }
}

testLogin();
