# Blockchain-based Academic Credentials Verification

## Project Description
This project simulates a **Hyperledger Fabric** blockchain system for verifying academic credentials. It allows:
1.  **Issuing Credentials**: Universities issue immutable degree records.
2.  **Verifying Credentials**: Employers verify the authenticity of a degree using the `credentialId`.
3.  **Revoking Credentials**: Institutions can revoke a degree (e.g., if issued in error), rendering it invalid.

The system uses a **Smart Contract (Chaincode)** written in Node.js and a local verification script to simulate the blockchain ledger logic without requiring a complex Docker network setup.

## Project Structure
- `lib/credentialContract.js`: The Smart Contract logic containing `issueCredential`, `verifyCredential`, and `revokeCredential`.
- `test/simulation.js`: A script that simulates a Hyperledger Fabric peer node, allowing you to run the contract logic locally for testing.
- `index.js`: Entry point for the Chaincode.

## Prerequisites
- Node.js (v12 or higher)
- npm

## How to Run

### Live Demo
**[View Live Project](https://mirza1358.github.io/academic-credentials-fabric/)**

> **Note**: The live demo runs in "Simulation Mode". Since GitHub Pages is static, the blockchain interactions are simulated in the browser. For the full experience with the local backend, follow the instructions below.

### Method 1: Web Interface (Recommended)
Interact with the system through a beautiful web UI.
```bash
./run_web_demo.bat
```
Then open **http://localhost:3000** in your browser.

### Method 2: Command Line Simulation
Run the automated test script.
```bash
./run_demo.bat
```

### Method 2: Manual
1.  **Navigate to the Project Directory**
    ```bash
    cd academic-credentials-fabric
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Run the Simulation**
    This script mocks the blockchain ledger and executes the smart contract functions in order:
    ```bash
    npm test
    ```
    OR
    ```bash
    node test/simulation.js
    ```

## Output Explanation
When you run the simulation, you will see:
1.  **Issue**: A new credential is created and stored in the "ledger" (state).
2.  **Verify**: The credential data is retrieved.
3.  **Revoke**: The `isValid` flag is set to `false`.
4.  **Verify (Again)**: The credential data is retrieved, showing `isValid: false`, proving the revocation worked.

## Code Overview

### Smart Contract (`lib/credentialContract.js`)
Extends `Contract` from `fabric-contract-api`.
- **`issueCredential`**: Takes student details and key, creates a JSON object, and saves it to the world state.
- **`verifyCredential`**: Looks up the key in the world state and returns the details.
- **`revokeCredential`**: Updates the existing record to set `isValid` to false.

### Simulation (`test/simulation.js`)
Uses `MockStub` and `MockContext` to mimic the Hyperledger Fabric environment (`putState`, `getState`), allowing you to test the business logic instantly.
