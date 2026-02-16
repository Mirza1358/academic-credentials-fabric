'use strict';

const { Contract } = require('fabric-contract-api');

class CredentialContract extends Contract {

    async initLedger(ctx) {
        console.info('============= START : Initialize Ledger ===========');
        // No initial assets for now, but function is good to have
        console.info('============= END : Initialize Ledger ===========');
    }

    async issueCredential(ctx, credentialId, studentId, degreeName, university, issueDate) {
        console.info('============= START : Issue Credential ===========');

        const credential = {
            credentialId,
            studentId,
            degreeName,
            university,
            issueDate,
            isValid: true,
            docType: 'credential',
        };

        const buffer = Buffer.from(JSON.stringify(credential));
        await ctx.stub.putState(credentialId, buffer);
        console.info('============= END : Issue Credential ===========');
        return JSON.stringify(credential);
    }

    async verifyCredential(ctx, credentialId) {
        console.info('============= START : Verify Credential ===========');
        const credentialJSON = await ctx.stub.getState(credentialId); // get the credential from chaincode state
        if (!credentialJSON || credentialJSON.length === 0) {
            throw new Error(`The credential ${credentialId} does not exist`);
        }
        console.info(credentialJSON.toString());
        console.info('============= END : Verify Credential ===========');
        return credentialJSON.toString();
    }

    async revokeCredential(ctx, credentialId) {
        console.info('============= START : Revoke Credential ===========');

        const credentialJSON = await ctx.stub.getState(credentialId);
        if (!credentialJSON || credentialJSON.length === 0) {
            throw new Error(`The credential ${credentialId} does not exist`);
        }
        
        const credential = JSON.parse(credentialJSON.toString());
        credential.isValid = false;

        const buffer = Buffer.from(JSON.stringify(credential));
        await ctx.stub.putState(credentialId, buffer);
        console.info('============= END : Revoke Credential ===========');
    }

}

module.exports = CredentialContract;
