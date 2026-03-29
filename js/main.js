document.addEventListener('DOMContentLoaded', () => {
    // Modal Overlay Elements
    const paymentModalOverlay = document.getElementById('paymentModalOverlay');
    const payNowBtn = document.getElementById('payNowBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const paymentForm = document.getElementById('paymentForm');
    const processPaymentBtn = document.getElementById('processPaymentBtn');
    
    // Open Modal
    if (payNowBtn) {
        payNowBtn.addEventListener('click', () => {
            paymentModalOverlay.classList.add('active');
        });
    }

    // Close Modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            closePaymentModal();
        });
    }

    // Click Outside Modal to Close
    paymentModalOverlay.addEventListener('click', (e) => {
        if (e.target === paymentModalOverlay) {
            closePaymentModal();
        }
    });

    function closePaymentModal() {
        paymentModalOverlay.classList.remove('active');
        if (paymentForm) paymentForm.reset(); // Reset form on close
        if (processPaymentBtn) {
            processPaymentBtn.innerHTML = 'Pay LKR 5,000 securely';
            processPaymentBtn.style.opacity = '1';
        }
    }

    // Payment Form Submission Simulation
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // UI Update for Processing
            processPaymentBtn.innerHTML = 'Processing Payment...';
            processPaymentBtn.style.opacity = '0.8';
            processPaymentBtn.disabled = true;

            // Simulate Network Delay and Success Response
            setTimeout(() => {
                processPaymentBtn.innerHTML = 'Payment Successful ✓';
                processPaymentBtn.style.backgroundColor = '#10b981';
                processPaymentBtn.style.color = 'white';

                // Append new transaction to the UI table to make it feel real
                const tbody = document.getElementById('paymentHistoryBody');
                const newRow = document.createElement('tr');
                
                // Add fresh styling and highlight
                newRow.style.backgroundColor = '#ecfdf5';
                newRow.style.transition = 'all 1s ease';

                const today = new Date().toLocaleDateString('en-US', {
                    year: 'numeric', month: 'short', day: 'numeric'
                });
                const txId = 'TRX-' + Math.floor(Math.random() * 90000 + 10000);

                newRow.innerHTML = `
                    <td style="font-family: monospace;">${txId}</td>
                    <td>${today}</td>
                    <td>Outstanding Dues Settlement</td>
                    <td>LKR 5,000</td>
                    <td><span class="badge badge-success">Completed</span></td>
                `;

                // Add at top
                tbody.insertBefore(newRow, tbody.firstChild);

                // Update the Outstanding Dues widget
                const duesWidgetTitle = document.querySelector('.widget-title'); // First one
                const widgets = document.querySelectorAll('.widget-card');
                
                // Fine-tune the dues widget update
                widgets.forEach(widget => {
                    const title = widget.querySelector('.widget-title');
                    if (title && title.innerText === 'Outstanding Dues') {
                        const valDiv = widget.querySelector('.widget-value');
                        if (valDiv) {
                            valDiv.innerHTML = `
                                <span>LKR 0</span>
                                <span class="badge badge-success" style="font-size: 0.85rem;">All Cleared</span>
                            `;
                            valDiv.style.color = '#10b981';
                        }
                    }
                });

                // Auto Close the modal after success
                setTimeout(() => {
                    closePaymentModal();
                    
                    // Reset styling for the row back to normal after a delay
                    setTimeout(() => {
                        newRow.style.backgroundColor = 'transparent';
                    }, 2000);
                }, 1500);

            }, 2000);
        });
    }

    // Number formatter for inputs (simulating card input)
    const cardInput = paymentForm.querySelector('input[placeholder="0000 0000 0000 0000"]');
    if (cardInput) {
        cardInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\W/gi, '').replace(/(.{4})/g, '$1 ').trim();
        });
    }

    const expiryInput = paymentForm.querySelector('input[placeholder="12/26"]');
    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.length > 2) {
                val = val.substring(0, 2) + '/' + val.substring(2, 4);
            }
            e.target.value = val;
        });
    }
});
