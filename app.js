const list = document.getElementById("bookings");
const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

bookings.forEach((b, i) => {
  const li = document.createElement("li");
  li.innerHTML = `
    ${b.name} booked ${b.event}
    <button onclick="removeBooking(${i})">Remove</button>
  `;
  list.appendChild(li);
});

function removeBooking(index) {
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  bookings.splice(index, 1);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  location.reload();
}
if(bookings.length === 0){
   list.innerHTML = `
      <p style="text-align:center;">
         No bookings available
      </p>
   `;
}
