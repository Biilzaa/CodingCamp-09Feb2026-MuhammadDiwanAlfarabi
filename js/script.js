function WelcomeMessage() {
    let name = prompt("Welcome to Creativin Company Website! What is yor name");
    if (name == null || name.trim() === "") {
        name = "guset"
    }
    document.getElementById('welcome-speech').innerHTML = `Hello, ${name}! Welcome To Creativin Website`;
}


function updateClock() {
    const now = new Date();
    const timeDisplay = document.getElementById('current-time');
    if (timeDisplay) {
        timeDisplay.innerText = now.toLocaleString('id-ID');
    }
}


const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        const name = formData.get('name') || '---';
        const dob = formData.get('dob') || '---';
        const gender = formData.get('gender') || '---';
        const message = formData.get('message') || '---';


        document.getElementById('out-name').innerText = name;
        document.getElementById('out-dob').innerText = dob;
        document.getElementById('out-gender').innerText = gender;
        document.getElementById('out-message').innerText = message;


    });
}
WelcomeMessage();
setInterval(updateClock, 1000);
updateClock();