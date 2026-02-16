'use strict';

const CredentialContract = require('../lib/credentialContract');

// Mock Context and Stub to simulate Fabric Environment
class MockStub {
    constructor() {
        this.state = {};
    }

    async putState(key, value) {
        this.state[key] = value;
    }

    async getState(key) {
        return this.state[key];
    }
}

class MockContext {
    constructor() {
        this.stub = new MockStub();
    }
}

async function runSimulation() {
    console.log('--- STARTING SIMULATION ---');

    // 1. Initialize Contract
    const contract = new CredentialContract();
    const ctx = new MockContext();

    try {
        // 2. Issue a Credential
        console.log('\n[Action] Issuing Credential...');
        const studentId = 'student_001';
        const credentialId = 'cred_123';
        const degreeName = 'Bachelor of Computer Science';
        const university = 'Tech University';
        const issueDate = '2023-10-27';

        const issuedCred = await contract.issueCredential(ctx, credentialId, studentId, degreeName, university, issueDate);
        console.log('Result:', issuedCred);

        // 3. Verify Credential
        console.log('\n[Action] Verifying Credential...');
        const verifyResult = await contract.verifyCredential(ctx, credentialId);
        console.log('Verified:', verifyResult);

        // 4. Revoke Credential
        console.log('\n[Action] Revoking Credential...');
        await contract.revokeCredential(ctx, credentialId);
        console.log('Credential Revoked.');

        // 5. Verify Credential Again (should show isValid: false)
        console.log('\n[Action] Verifying Credential after Revocation...');
        const verifyResultAfterRevoke = await contract.verifyCredential(ctx, credentialId);
        console.log('Verified (Post-Revoke):', verifyResultAfterRevoke);

        console.log('\n--- SIMULATION COMPLETED SUCCESSFULLY ---');

    } catch (error) {
        console.error('Simulation Failed:', error);
    }
}

runSimulation();
