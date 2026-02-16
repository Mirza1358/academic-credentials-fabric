// Helper to show results (shared logic)
function showResult(element, data, isError = false) {
    if (!element) return;
    element.classList.remove('hidden');
    if (isError) {
        element.style.borderLeftColor = '#ef4444';
        element.innerHTML = `<strong>Error:</strong> ${data}`;
    } else {
        element.style.borderLeftColor = '#10b981';
        element.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    }
}

// ISSUE PAGE
const issueForm = document.getElementById('issueForm');
if (issueForm) {
    const issueResult = document.getElementById('issueResult');
    issueForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = {
            credentialId: document.getElementById('issueCredId').value,
            studentId: document.getElementById('issueStudentId').value,
            degreeName: document.getElementById('issueDegree').value,
            university: document.getElementById('issueUni').value,
            issueDate: document.getElementById('issueDate').value
        };

        try {
            const res = await fetch('/api/issue', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const json = await res.json();

            if (json.success) {
                showResult(issueResult, json.result);
            } else {
                showResult(issueResult, json.error, true);
            }
        } catch (err) {
            showResult(issueResult, err.message, true);
        }
    });
}

// VERIFY PAGE
const verifyBtn = document.getElementById('verifyBtn');
if (verifyBtn) {
    const verifyResult = document.getElementById('verifyResult');
    verifyBtn.addEventListener('click', async () => {
        const id = document.getElementById('verifyCredId').value;
        if (!id) return;

        try {
            const res = await fetch(`/api/verify/${id}`);
            const json = await res.json();

            verifyResult.classList.remove('hidden');
            if (json.success) {
                const cred = json.result;
                const statusHtml = cred.isValid
                    ? '<span class="status-valid">VALID</span>'
                    : '<span class="status-invalid">INVALID (REVOKED)</span>';

                verifyResult.style.borderLeftColor = cred.isValid ? '#10b981' : '#ef4444';
                verifyResult.innerHTML = `
                    <div style="font-size: 1.1em; margin-bottom: 10px;">Status: ${statusHtml}</div>
                    <div style="margin-top:0.5rem"><strong>Student:</strong> ${cred.studentId}</div>
                    <div><strong>Degree:</strong> ${cred.degreeName}</div>
                    <div><strong>University:</strong> ${cred.university}</div>
                    <div><strong>Issued:</strong> ${cred.issueDate}</div>
                `;
            } else {
                showResult(verifyResult, json.error, true);
            }
        } catch (err) {
            showResult(verifyResult, err.message, true);
        }
    });
}

// REVOKE PAGE
const revokeBtn = document.getElementById('revokeBtn');
if (revokeBtn) {
    const revokeResult = document.getElementById('revokeResult');
    revokeBtn.addEventListener('click', async () => {
        const id = document.getElementById('revokeCredId').value;
        if (!id) return;

        try {
            const res = await fetch('/api/revoke', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ credentialId: id })
            });
            const json = await res.json();

            if (json.success) {
                showResult(revokeResult, json.message);
            } else {
                showResult(revokeResult, json.error, true);
            }
        } catch (err) {
            showResult(revokeResult, err.message, true);
        }
    });
}
