
const request = require('supertest');
const { expect } = require('chai');

const BASE_URL = 'https://belajar-bareng.onrender.com';

describe('Login Automation Testing', function () {

    it('TC_LOGIN_001 - Successfully login with valid credentials', async function () {

        const response = await request(BASE_URL)
            .post('/api/login')
            .send({
                username: 'belajarbareng',
                password: 'belajarbareng'
            });

        // Assertion: status code
        expect(response.status).to.equal(200);

        // Assertion: response message
        expect(response.body.message).to.equal('Login successful');

        // Assertion: response body
        expect(response.body).to.be.an('object');

    });

    it('TC_LOGIN_002 - Unsuccessfully login with invalid credentials', async function () {

        const response = await request(BASE_URL)
            .post('/api/login')
            .send({
                username: 'wronguser',
                password: 'wrongpassword'
            });

        // Assertion: login harus ditolak
        expect(response.status).to.not.equal(200);

        console.log('Invalid Login Response:', response.body);
    });

});
