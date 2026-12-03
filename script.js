const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const eventType = document.getElementById("eventType").value;

    if (name && email && phone && eventType) {

        document.getElementById("message").textContent =
            "🎉 Registration successful! Thank you, " + name +
            ". We look forward to seeing you!";

        registrationForm.reset();

    } else {

        document.getElementById("message").textContent =
            "Please fill in all the details.";

    }

});