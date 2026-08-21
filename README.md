# 🎟️ Eventify — Event Ticket Booking System

Eventify is a responsive **event ticket booking web application** built with **HTML, CSS, and vanilla JavaScript**. It allows users to explore available events, select an event, submit a booking, and view or remove their bookings from a dashboard.

The project is completely frontend-based and uses the browser's **Local Storage API** to persist booking information.

---

## 🚀 Live Demo

You can deploy this project for free using:

- **GitHub Pages**
- **Netlify**
- **Vercel**

Because this is a static HTML/CSS/JavaScript project, no backend server is required to run the current version.

---

## ✨ Features

### 🏠 Home Page
- Modern hero section
- Background event image
- Responsive navigation
- Event discovery call-to-action
- Mobile sidebar navigation
- Footer with contact information

### 🎫 Events Page
- Displays available events dynamically using JavaScript
- Event image
- Event name
- Event date
- Event venue
- Ticket price
- **Book Now** functionality
- Responsive card-based layout

### 📝 Booking Page
- User name input
- Automatically selected event
- Booking form validation
- Booking success notification
- Saves booking information to Local Storage
- Redirects to dashboard after successful booking

### 📊 Booking Dashboard
- Displays saved bookings
- Shows customer name and booked event
- Allows users to remove bookings
- Displays a message when no bookings are available

### 🎨 UI / UX
- Responsive design
- Poppins Google Font
- Glassmorphism-style navigation
- Gradient buttons
- Hover animations
- Card animations
- Image zoom effects
- Smooth scrolling
- Mobile-friendly layout

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, responsive design and animations |
| JavaScript (ES6) | Dynamic functionality |
| Local Storage API | Client-side booking storage |
| Google Fonts | Poppins typography |

---

## 📁 Project Structure

```text
Event Ticket Booking/
│
├── index.html              # Home page
├── index.js                # Mobile sidebar functionality
│
├── events.html             # Events listing page
├── events.js               # Event data and booking navigation
│
├── booking.html            # Booking form
├── booking.js              # Booking form and Local Storage logic
│
├── dashboard.html          # Booking dashboard
├── app.js                  # Display/remove saved bookings
│
├── styles.css              # Global styling and responsive CSS
│
└── image/
    ├── art.jpg
    ├── background.jpg
    ├── music.jpg
    └── tech.jpg
```

> **Note:** `index.html` references `image/logo.png`, but the provided project archive does not contain `logo.png`. Either add that file to the `image/` directory or remove the favicon line from `index.html`.

---

## 🔄 Application Flow

```text
Home Page
   │
   ▼
Events Page
   │
   ├── Music Concert
   ├── Tech Meetup
   └── Art Workshop
          │
          ▼
      Book Now
          │
          ▼
     Booking Page
          │
          ▼
   Save booking in
    Local Storage
          │
          ▼
      Dashboard
          │
          ├── View booking
          │
          └── Remove booking
```

---

## 📅 Current Events

The current application contains three sample events:

| Event | Date | Venue | Price |
|---|---|---|---:|
| Music Concert | 12 May 2026 | Delhi | ₹499 |
| Tech Meetup | 18 May 2026 | Mumbai | ₹799 |
| Art Workshop | 22 May 2026 | Bangalore | ₹299 |

These events are defined inside `events.js` and can be easily modified or expanded.

---

## 💾 How Booking Data Works

The project does not currently use a database or backend API.

When a user books an event, the application stores data in the browser:

```javascript
localStorage.setItem("bookings", JSON.stringify(bookings));
```

A booking is stored in a structure similar to:

```json
{
  "name": "Vinay",
  "event": "Music Concert"
}
```

The dashboard retrieves the stored bookings with:

```javascript
JSON.parse(localStorage.getItem("bookings")) || [];
```

### ⚠️ Important

Because Local Storage is browser-specific:

- Bookings are not shared between users.
- Data is not stored on a server.
- Clearing browser storage removes the bookings.
- Another device/browser will not see the same bookings.
- This version should be considered a frontend/demo project rather than a production ticketing platform.

---

## ▶️ How to Run Locally

### Option 1 — Open directly

Clone/download the project and open:

```text
index.html
```

in your browser.

### Option 2 — VS Code Live Server

1. Open the project in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The application will open in your browser.

---

## 🌐 Deploy for Free

### GitHub Pages

1. Create a GitHub repository.
2. Upload the project files.
3. Go to:

```text
Repository → Settings → Pages
```

4. Select the `main` branch.
5. Select `/root` as the folder.
6. Save.

GitHub will provide a public website URL.

### Netlify

1. Create a Netlify account.
2. Connect your GitHub repository.
3. Select the repository.
4. Deploy the project.

No build command is required because this is a static website.

### Vercel

1. Import the GitHub repository into Vercel.
2. Select the project.
3. Leave the build settings empty/default for a static project.
4. Deploy.

---

## 🧩 Main JavaScript Modules

### `events.js`

Responsible for:

- Event data
- Dynamic event cards
- Event selection
- Navigation to booking page

Example:

```javascript
function bookEvent(name) {
  localStorage.setItem("selectedEvent", name);
  window.location.href = "booking.html";
}
```

### `booking.js`

Responsible for:

- Reading the selected event
- Processing the booking form
- Saving booking information
- Showing success notification
- Redirecting to dashboard

### `app.js`

Responsible for:

- Loading saved bookings
- Rendering bookings
- Removing individual bookings
- Showing an empty state

### `index.js`

Responsible for:

- Opening mobile sidebar
- Closing mobile sidebar
- Handling overlay clicks

---

## 📱 Responsive Design

The website includes a responsive breakpoint for smaller screens:

```css
@media (max-width: 600px) {
  .navbar {
    padding: 15px 20px;
  }

  .hero h1 {
    font-size: 28px;
  }
}
```

The event grid also uses CSS Grid with:

```css
grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
```

This allows event cards to automatically adapt to different screen sizes.

---

## 🔐 Current Limitations

This project is intentionally frontend-only.

It currently does **not** include:

- User authentication
- Admin authentication
- Payment gateway
- Real ticket generation
- QR code tickets
- Email confirmation
- SMS notification
- Backend API
- Database
- Seat selection
- Event inventory management
- Booking cancellation API
- Secure server-side validation

---

## 🚀 Future Improvements

For a production-ready Eventify platform, the following features could be added:

### Backend

- Node.js + Express
- MongoDB / PostgreSQL / MySQL
- REST API
- Secure authentication
- Admin dashboard

### Booking System

- Unique booking ID
- Ticket quantity
- Seat selection
- Availability tracking
- Booking cancellation
- Booking history

### Payments

- Razorpay
- Stripe
- UPI payments
- Credit/debit cards
- Payment verification

### Tickets

- QR code generation
- Downloadable PDF ticket
- Email ticket confirmation
- Digital ticket wallet

### Admin Features

- Add/edit/delete events
- Manage ticket prices
- Manage event capacity
- View all bookings
- Revenue dashboard
- User management

### Security

- Server-side validation
- Authentication and authorization
- Rate limiting
- Secure API endpoints
- Database validation

---

## 🎯 Portfolio Project Description

**Eventify — Event Ticket Booking System**

> A responsive event ticket booking web application developed using HTML5, CSS3, and vanilla JavaScript. The application provides dynamic event discovery, booking workflows, responsive UI components, client-side booking persistence using Local Storage, and a booking management dashboard.

### Skills Demonstrated

- HTML5
- CSS3
- Responsive Web Design
- JavaScript ES6
- DOM Manipulation
- Local Storage
- Event Handling
- Form Validation
- Dynamic UI Rendering
- CSS Animations
- Git & GitHub

---

## 👨‍💻 Author

**Vinay Sharma**

Frontend / Web Developer

- GitHub: `vinaysharma2004`
- Location: Delhi, India

---

## 📄 License

This project is available for educational and portfolio purposes.

---

⭐ If you like this project, consider giving the repository a star!
