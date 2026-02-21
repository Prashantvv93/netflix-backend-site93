const axios = require('axios');

async function testSignup() {
    try {
        const response = await axios.post('http://localhost:5001/api/auth/signup', {
            userid: 'testuser_' + Date.now(),
            username: 'Test User',
            email: 'test' + Date.now() + '@example.com',
            password: 'password123',
            phone: '1234567890'
        });
        console.log('Success:', response.data);
    } catch (error) {
        console.error('Error Status:', error.response?.status);
        console.error('Error Data:', error.response?.data);
    }
}

testSignup();
