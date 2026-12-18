
const SUPABASE_URL = 'https://mqdfkdgmoefcfcmncdhc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NcZ6EpGFV3DxB3MxobPBFA_eFN9IpUo';

const form = document.getElementById('bookingForm');
const message = document.getElementById('bookingMessage');

document.getElementById('year').textContent = new Date().getFullYear();

const menuButton = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

menuButton.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

const dateInput = form.querySelector('[name="travel_date"]');
const today = new Date();
dateInput.min = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().slice(0, 10);

form.addEventListener('submit', async function(event) {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form).entries());
  data.guests = Number(data.guests);
  data.customer_name = data.customer_name.trim();
  data.mobile = data.mobile.trim();
  data.email = data.email.trim() || null;

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  button.textContent = 'Submitting...';
  message.textContent = 'Please wait...';

  try {
    const response = await fetch(
      SUPABASE_URL + '/rest/v1/mtta_bookings',
      {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + SUPABASE_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(data)
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    message.textContent =
      'Thank you! Your booking request has been submitted successfully.';

    form.reset();
    dateInput.min = new Date(
      Date.now() - new Date().getTimezoneOffset() * 60000
    ).toISOString().slice(0, 10);

  } catch (error) {
    console.error('Booking error:', error);
    message.textContent =
      'Booking failed. Please contact us on WhatsApp: 6002389420.';
  } finally {
    button.disabled = false;
    button.textContent = 'Submit Booking';
  }
});
