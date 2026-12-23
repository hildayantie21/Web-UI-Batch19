
const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'https://belajar-bareng.onrender.com';

describe('Add User Automation Testing', function () {

    let token;
    let newUsername;

    // Login terlebih dahulu untuk mendapatkan token
    before(async function () {
        const loginResponse = await request(BASE_URL)
            .post('/api/login')
            .send({
                username: 'belajarbareng',
                password: 'belajarbareng'
            });

        expect(loginResponse.status).to.equal(200);

        token = loginResponse.body.token;
    });

    it('TC_ADD_USER_001 - Successfully add user with valid data', async function () {

        newUsername = 'hilda' + Date.now();

        const response = await request(BASE_URL)
            .post('/api/add-user')
            .set('Authorization', `Bearer ${token}`)
            .send({
                username: newUsername,
                age: '22'
            });

        // Assertion status code
        expect(response.status).to.equal(201);

        // Assertion username
        expect(response.body.username).to.equal(newUsername);

        // Assertion age
        expect(response.body.age).to.equal('22');

        // Assertion message
        expect(response.body.message).to.include('User successfully added');

        console.log('Add User Response:', response.body);
    });

});
