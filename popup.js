/**
 * Popup script for LinkedIn Sudoku Solver
 * Uses scripting API to inject and execute solver directly
 */

document.addEventListener('DOMContentLoaded', () => {
    const solveBtn = document.getElementById('solveBtn');
    const statusDiv = document.getElementById('status');

    function showStatus(message, type) {
        statusDiv.className = `status ${type}`;
        statusDiv.textContent = message;
    }

    solveBtn.addEventListener('click', async () => {
        solveBtn.disabled = true;
        showStatus('🔄 Solving...', 'loading');

        try {
            // Get the active tab
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

            if (!tab.url.includes('linkedin.com/games')) {
                showStatus('❌ Please open LinkedIn Mini Sudoku first!', 'error');
                solveBtn.disabled = false;
                return;
            }

            // Inject and execute the solver directly using scripting API
            const results = await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['solver.js', 'content.js']
            });

            // Now send the solve command
            try {
                const response = await chrome.tabs.sendMessage(tab.id, { action: 'solve' });
                if (response && response.success) {
                    showStatus('✅ Puzzle solved!', 'success');
                } else {
                    showStatus(`❌ ${response?.error || 'Failed to solve'}`, 'error');
                }
            } catch (msgError) {
                // If message fails, try executing solve function directly
                await chrome.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: () => {
                        // Find and click the solve button we added
                        const solveBtn = document.getElementById('sudoku-solver-btn');
                        if (solveBtn) {
                            solveBtn.click();
                        }
                    }
                });
                showStatus('✅ Solving in progress...', 'success');
            }
        } catch (error) {
            console.error('Error:', error);
            showStatus(`❌ Error: ${error.message}`, 'error');
        }

        solveBtn.disabled = false;
    });
});
