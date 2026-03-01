
function showDetails(place, description) {
    alert("Spot: " + place + "\n\nDetails: " + description);
}

// Handling the Booking Form
document.getElementById('travelForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const destination = document.getElementById('destination-select').value;
    const btn = e.target.querySelector('button');
    
    btn.innerText = "Checking...";
    
    setTimeout(() => {
        alert("Great News! Tour guides are available for " + destination.toUpperCase() + ". We will contact you shortly!");
        btn.innerText = "Check Availability";
        this.reset();
    }, 1500);
});


window.addEventListener('scroll', () => {
    const cards = document.querySelectorAll('.spot-card');
    cards.forEach(card => {
        const speed = 0.5;
        const rect = card.getBoundingClientRect();
        if(rect.top < window.innerHeight) {
            card.style.opacity = "1";
        }
    });
});