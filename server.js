'use strict';

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const CredentialContract = require('./lib/credentialContract');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- IN-MEMORY BLOCKCHAIN MOCK ---
// We keep the state here so it persists as long as the server runs.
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
        this.stub = sharedStub;
    }
}

// Global stub instance
const sharedStub = new MockStub();
const contract = new CredentialContract();

// --- API ROUTES ---

// Issue Credential
app.post('/api/issue', async (req, res) => {
    try {
        const { credentialId, studentId, degreeName, university, issueDate } = req.body;
        const ctx = new MockContext();
        const result = await contract.issueCredential(ctx, credentialId, studentId, degreeName, university, issueDate);
        res.json({ success: true, result: JSON.parse(result) });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Verify Credential
app.get('/api/verify/:id', async (req, res) => {
    try {
        const credentialId = req.params.id;
        const ctx = new MockContext();
        const result = await contract.verifyCredential(ctx, credentialId);
        res.json({ success: true, result: JSON.parse(result) });
    } catch (error) {
        res.status(404).json({ success: false, error: error.message });
    }
});

// Revoke Credential
app.post('/api/revoke', async (req, res) => {
    try {
        const { credentialId } = req.body;
        const ctx = new MockContext();
        await contract.revokeCredential(ctx, credentialId);
        res.json({ success: true, message: 'Credential revoked successfully' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Frontend running at http://localhost:${port}`);
});
