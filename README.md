# StayNest

StayNest is a full-stack rental booking website built with the MERN stack (MongoDB, Express, React, Node.js). Hosts can list, edit, and delete places with photos. Guests can search places, pick dates, and book a stay.

**Live demo:** https://staynest-weld-alpha.vercel.app

**Backend API:** https://staynest-in3f.onrender.com

> The backend runs on a free plan. If nobody has used it for a while, the first load can take up to 50 seconds.

## Demo Login

Use this account to try the app:

- Email: `demo.staynest@example.com`
- Password: `StayNest@Demo2026`

This account is for testing only. Listings and photos are sample data.

## Screenshots

### Home page
Search by location and browse all places.

![Home page](screenshots/home.png)

### Place details and booking
Choose dates and guests. The total price is calculated automatically.

![Place details](screenshots/place.png)

### My bookings
See all your reservations with place details and dates.

![My bookings](screenshots/bookings.png)

### Double-booking protection
The server refuses a booking when the dates overlap with an existing one.

![Double booking check](screenshots/double-booking.png)

### My properties
Manage your own listings. Open, edit, or delete a place.

![My properties](screenshots/my-places.png)

### Edit a property
Change the price, guests, facilities, and photos.

![Edit property](screenshots/edit-place.png)

## Features

- **Authentication:** register, log in, and log out with a JWT stored in a secure cookie.
- **Password security:** passwords are hashed with bcrypt and never sent back in responses.
- **Profile:** view and update your name and email.
- **Hosting:** any logged-in user can list a place. Only the owner can edit or delete it.
- **Add a property:** list a place with title, address, description, price, facilities, maximum guests, and photos.
- **Edit a property:** update the details, facilities, guests, price, and photos of your own place.
- **Delete a property:** remove your own place. A place with upcoming bookings cannot be deleted. Deleting a place also removes its old bookings.
- **Photo upload:** property photos are stored on Cloudinary.
- **Search:** find places by location, for example "Nainital".
- **Place details:** view the description, facilities, and price of each place.
- **Booking:** choose check-in and check-out dates. The total price is shown before you book.
- **Server-side price:** the server calculates the final price (nights × price per night), so it cannot be changed from the browser.
- **Date validation:** the server rejects past check-in dates and check-out dates that are not after check-in.
- **Double-booking check:** the server blocks overlapping dates for the same place.
- **Guest limit:** the server rejects bookings above the place's maximum guests, and below 1 guest.
- **My bookings:** view all your bookings with place details and dates.
- **My properties:** view, edit, and delete your own listings.
- **Navigation:** a dropdown menu with Home, Add place, My places, My bookings, Profile, and Log out.

## Tech Stack

- **Frontend:** React, Vite, React Router, Tailwind CSS
- **HTTP requests:** Axios (sends requests from the React app to the API, with cookies)
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Atlas
- **Authentication:** JSON Web Token (JWT), bcryptjs, cookie-parser
- **Image upload and storage:** Multer (receives the files) and Cloudinary (stores the photos)
- **Deployment:** Vercel (frontend), Render (backend)

## Project Structure

```
staynest/
├── README.md
├── screenshots/    images used in this README
├── client/         React frontend (port 5173)
└── server/         Express backend (port 8000)
```

## Getting Started

### Prerequisites

- Node.js (version 18 or newer)
- A MongoDB Atlas account
- A Cloudinary account (for photo upload)

### 1. Clone the project

```bash
git clone https://github.com/Neha-ECE/staynest.git
cd staynest
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a file named `.env` inside the `server` folder, with these values:

```
PORT=8000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
COOKIE_TIME=7
SESSION_SECRET=your_random_secret
DB_URL=your_mongodb_connection_string
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_other_random_secret
JWT_EXPIRY=7d
```

Start the server:

```bash
npm run dev
```

You should see `DB connected successfully` and `Server is running on port 8000`.

### 3. Set up the client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

The client uses `http://localhost:8000` as the API address by default. To use another address, create `client/.env` with `VITE_API_URL=your_api_address`.

## API Overview

| Method | Route | Description | Login needed |
|---|---|---|---|
| POST | `/user/register` | Create an account | No |
| POST | `/user/login` | Log in | No |
| GET | `/user/logout` | Log out | No |
| PUT | `/user/update-user` | Update name and email | Yes |
| GET | `/places` | List all places | No |
| GET | `/places/:id` | Get one place | No |
| GET | `/places/search/:key` | Search by location | No |
| POST | `/places/add-place` | Add a place | Yes |
| GET | `/places/user-places` | List my places | Yes |
| PUT | `/places/update-place/:id` | Update my place | Yes |
| DELETE | `/places/delete-place/:id` | Delete my place | Yes |
| POST | `/bookings/create-booking` | Book a place | Yes |
| GET | `/bookings/bookings` | List my bookings | Yes |
| POST | `/upload` | Upload photos to Cloudinary | Yes |

## Deployment

- **Frontend (Vercel):** root directory `client`, with `VITE_API_URL` set to the backend address. A `vercel.json` file sends all routes to `index.html`, so page refresh works.
- **Backend (Render):** root directory `server`, start command `npm start`. Environment variables include `NODE_ENV=production` and `CLIENT_URL` set to the frontend address.
- **Cookies:** in production the cookie uses `secure` and `sameSite: none`, so login works between the two websites.

## Security Notes

- Secrets are stored in `.env`, which is not uploaded to GitHub.
- Passwords are hashed, and the password is never sent back in responses.
- Only the owner of a place can update or delete it.
- Booking dates, guest limits, and the final price are checked or calculated on the server, not only in the browser.

## Planned Features

- Cancel a booking
- Booking status labels (upcoming, ongoing, completed)
- Separate guest and host roles
- Payment integration
- Map view for places

## Note on Sample Data

Listings, prices, and photos in this project are sample data for demonstration. They do not show real properties.

## Author

Neha