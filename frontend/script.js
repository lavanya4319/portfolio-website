const form = document.getElementById('contactForm');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const data = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    try {

        const response = await fetch('http://localhost:5000/api/contact', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        document.getElementById('responseMessage').innerText =
            result.message;

        form.reset();

    } catch (error) {

        document.getElementById('responseMessage').innerText =
            "Something went wrong";

    }

});