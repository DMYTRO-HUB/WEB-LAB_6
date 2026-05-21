async function sendMessage() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const status = document.getElementById('status');

    status.textContent = 'Відправляємо...';
    status.style.color = '#666';

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, subject, message })
        });

        const data = await response.json();

        if (response.ok) {
            status.textContent = data.success;
            status.style.color = 'green';
        } else {
            status.textContent = data.error;
            status.style.color = 'red';
        }

    } catch (error) {
        status.textContent = 'Помилка з\'єднання';
        status.style.color = 'red';
    }
}