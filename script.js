
// MTTA SUPABASE CONNECTION

const SUPABASE_URL = "https://mqdfkdgmoefcfcmncdhc.supabase.co";

const SUPABASE_KEY = "sb_publishable_NcZ6EpGFV3DxB3MxobPBFA_eFN9IpUo";

const mttaDB = supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// MOBILE MENU

function toggleMenu() {
  document.getElementById("mainNav").classList.toggle("open");
}

document.querySelectorAll("#mainNav a").forEach(function(link) {
  link.addEventListener("click", function() {
    document.getElementById("mainNav").classList.remove("open");
  });
});

// GENERATE BOOKING IDS

function generateBookingID() {
  return "MTTA-" + Date.now().toString().slice(-8);
}

function generateConfirmationID() {
  return "MTTA-C-" + Math.random().toString(36).substring(2, 8).toUpperCase();
}

// SUPABASE BOOKING SUBMISSION

async function sendBooking(event) {
  event.preventDefault();

  const button = event.submitter;
  button.disabled = true;
  button.textContent = "Submitting...";

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const destination = document.getElementById("customerDestination").value.trim();
  const date = document.getElementById("travelDate").value;
  const message = document.getElementById("customerMessage").value.trim();

  const bookingID = generateBookingID();
  const confirmationID = generateConfirmationID();

  const booking = {
    booking_id: bookingID,
    confirmation_id: confirmationID,
    customer_name: name,
    mobile: phone,
    destination: destination,
    travel_date: date,
    status: "Pending"
  };

  try {
    const { error } = await mttaDB
      .from("mtta_bookings")
      .insert([booking]);

    if (error) {
      throw error;
    }

    alert(
      "MTTA BOOKING SUBMITTED SUCCESSFULLY!\n\n" +
      "Booking ID: " + bookingID + "\n" +
      "Confirmation ID: " + confirmationID + "\n" +
      "Status: Pending\n\n" +
      "Our team will contact you."
    );

    document.querySelector(".trip-form").reset();

  } catch (error) {
    console.error("MTTA Booking Error:", error);
    alert("Booking could not be submitted. Please try again or contact MTTA on WhatsApp.");
  }

  button.disabled = false;
  button.textContent = "Send Enquiry on WhatsApp";
}
