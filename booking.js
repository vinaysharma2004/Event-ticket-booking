const form = document.getElementById("bookingForm");
const eventInput = document.getElementById("event");

eventInput.value = localStorage.getItem("selectedEvent") || "";

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const event = eventInput.value;

  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  bookings.push({ name, event });
  localStorage.setItem('bookings', JSON.stringify(bookings));


const toast = document.getElementById("toast");

toast.style.opacity = "1";

setTimeout(() => {
   toast.style.opacity = "0";
   window.location.href = "dashboard.html";
}, 2000);
});