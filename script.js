
// MTTA MOBILE MENU

function toggleMenu() {
  const nav = document.getElementById("mainNav");
  nav.classList.toggle("open");
}

// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll("#mainNav a").forEach(function(link) {
  link.addEventListener("click", function() {
    document.getElementById("mainNav").classList.remove("open");
  });
});

// WHATSAPP TRAVEL ENQUIRY

function sendBooking(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const destination = document.getElementById("customerDestination").value.trim();
  const date = document.getElementById("travelDate").value;
  const message = document.getElementById("customerMessage").value.trim();

  const text =
    "MTTA WEBSITE TRAVEL ENQUIRY\n\n" +
    "Name: " + name + "\n" +
    "Mobile: " + phone + "\n" +
    "Destination: " + destination + "\n" +
    "Travel Date: " + (date || "Not specified") + "\n" +
    "Message: " + (message || "Not specified");

  const whatsappURL =
    "https://wa.me/916002389420?text=" + encodeURIComponent(text);

  window.open(whatsappURL, "_blank");
}
