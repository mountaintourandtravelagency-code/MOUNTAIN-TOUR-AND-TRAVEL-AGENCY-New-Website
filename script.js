
// MTTA SUPABASE CONNECTION

const SUPABASE_URL = "https://mqdfkdgmoefcfcmncdhc.supabase.co";
const SUPABASE_KEY = "sb_publishable_NcZ6EpGFV3DxB3MxobPBFA_eFN9IpUo";

const mttaDB = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);


// MOBILE MENU

function toggleMenu() {
  document.getElementById("mainNav").classList.toggle("open");
}

document.querySelectorAll("#mainNav a").forEach(function(link) {
  link.addEventListener("click", function() {
    document.getElementById("mainNav").classList.remove("open");
  });
});


// SUPABASE BOOKING SUBMISSION

async function sendBooking(event) {
  event.preventDefault();

  const form = document.querySelector(".trip-form");
  const button = event.submitter;

  button.disabled = true;
  button.textContent = "Submitting...";

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const destination = document.getElementById("customerDestination").value.trim();
  const date = document.getElementById("travelDate").value;

  try {
    const { data, error } = await mttaDB.rpc(
      "create_mtta_booking",
      {
        p_customer_name: name,
        p_mobile: phone,
        p_destination: destination,
        p_travel_date: date
      }
    );

    if (error) throw error;

    const booking = data[0];

    alert(
      "MTTA BOOKING SUBMITTED SUCCESSFULLY!\n\n" +
      "Booking ID: " + booking.booking_id + "\n" +
      "Confirmation ID: " + booking.confirmation_id + "\n" +
      "Status: " + booking.status + "\n\n" +
      "Our team will contact you shortly."
    );

    form.reset();

  } catch (error) {
    console.error("MTTA Booking Error:", error);
    alert("Booking failed. Please try again or contact MTTA on WhatsApp.");
  }

  button.disabled = false;
  button.textContent = "Send Enquiry on WhatsApp";
}
