const events = [
  { name: "Music Concert",date:"12 May 2026", venue:"Delhi", price:"₹499", img: "image/music.jpg" },
  { name: "Tech Meetup", date:"18 May 2026", venue:"Mumbai", price:"₹799", img: "image/tech.jpg" },
  { name: "Art Workshop",  date:"22 May 2026", venue:"Bangalore", price:"₹299", img: "image/art.jpg" }
];

const container = document.getElementById("eventList");

events.forEach(e => {
  const div = document.createElement("div");
  div.className = "event-card card";
  div.innerHTML = `
    <img src="${e.img}" alt="${e.name}">
  <h3>${e.name}</h3>
  <p>${e.date}</p>
  <p>${e.venue}</p>
  <p>${e.price}</p>
    <button class="btn primary" onclick="bookEvent('${e.name}')">Book Now</button>
  `;
  container.appendChild(div);
});

function bookEvent(name) {
  localStorage.setItem("selectedEvent", name);
  window.location.href = "booking.html";
}

