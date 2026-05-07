document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let checkin = document.getElementById("checkin").value;
    let checkout = document.getElementById("checkout").value;
    let guests = document.getElementById("guests").value;

    let message = `Hello, I want to book a room:
Name: ${name}
Check-in: ${checkin}
Check-out: ${checkout}
Guests: ${guests}`;

    let phone = "919876543210";

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
});