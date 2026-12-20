
// =====================================
// MTTA SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://mqdfkdgmoefcfcmncdhc.supabase.co";
const SUPABASE_KEY = "sb_publishable_NcZ6EpGFV3DxB3MxobPBFA_eFN9IpUo";

const mttaDB = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const MTTA_WHATSAPP = "916002389420";


// =====================================
// MOBILE MENU
// =====================================

function toggleMenu() {
  document.getElementById("mainNav").classList.toggle("open");
}

document.querySelectorAll("#mainNav a").forEach(function(link) {
  link.addEventListener("click", function() {
    document.getElementById("mainNav").classList.remove("open");
  });
});


// =====================================
// MTTA BOOKING + WHATSAPP ENQUIRY
// =====================================

async function sendBooking(event) {
  event.preventDefault();

  const form = document.querySelector(".trip-form");
  const button = event.submitter;

  if (button) {
    button.disabled = true;
    button.textContent = "Submitting...";
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const destination = document.getElementById("customerDestination").value.trim();
  const date = document.getElementById("travelDate").value;
  const message = document.getElementById("customerMessage")?.value.trim() || "";
  const guests = Number(document.getElementById("travellers")?.value || 1);

  try {
    // STEP 1: SAVE BOOKING IN SUPABASE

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
    if (!data || !data.length) throw new Error("Booking response is empty");

    const booking = data[0];

    // STEP 2: GENERATE GLOBAL WHATSAPP ENQUIRY SERIAL

    const { data: serial, error: serialError } = await mttaDB.rpc(
      "get_next_mtta_enquiry_serial"
    );

    if (serialError) throw serialError;

    // STEP 3: OPEN WHATSAPP WITH ENQUIRY

    const whatsappMessage =
      "NEW TRAVEL ENQUIRY — MTTA\n\n" +
      "Serial No: " + serial + "\n" +
      "Booking ID: " + booking.booking_id + "\n" +
      "Confirmation ID: " + booking.confirmation_id + "\n" +
      "Name: " + name + "\n" +
      "Mobile: " + phone + "\n" +
      "Destination: " + destination + "\n" +
      "Travel Date: " + date + "\n" +
      "Travellers: " + guests + "\n" +
      "Message: " + message;

    alert(
      "MTTA BOOKING SAVED SUCCESSFULLY!\n\n" +
      "Booking ID: " + booking.booking_id + "\n" +
      "WhatsApp Enquiry Serial: " + serial
    );

    form.reset();

    const whatsappURL =
      "https://wa.me/" + MTTA_WHATSAPP +
      "?text=" + encodeURIComponent(whatsappMessage);

    window.location.href = whatsappURL;

  } catch (error) {
    console.error("MTTA Booking Error:", error);

    alert(
      "Booking could not be completed.\n\n" +
      "Please try again or contact MTTA on WhatsApp."
    );
  }

  if (button) {
    button.disabled = false;
    button.textContent = "Submit Booking";
  }
}
