# StayNest

A full-stack Airbnb-style booking website built with the MERN stack (MongoDB, Express, React, Node.js).

**Live demo:** https://staynest-weld-alpha.vercel.app

**Backend API:** https://staynest-in3f.onrender.com

Note: the backend runs on a free plan. The first load can take up to 50 seconds.

## Features

- **Authentication:** register, login, and logout with JWT stored in a secure cookie.
- **Password security:** passwords are hashed with bcrypt, and never sent back in responses.
- **Profile:** view and update your name and email.
- **Add a property:** list a place with title, address, description, price, facilities, maximum guests, and photos.
- **Photo upload:** upload property photos, which are stored on Cloudinary.
- **Search:** find places by location, for example "Nainital".
- **Place details:** view the description, facilities, and price of each place.
- **Booking:** choose check-in and check-out dates, with the total price calculated automatically.
- **Double-booking check:** the server blocks overlapping dates for the same place.
- **Guest limit:** the server rejects bookings above the place's maximum guests.
- **My bookings:** view all your bookings with place details and dates.
- **My properties:** view, open, and delete your own listings.

## Tech Stack

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express 5, Mongoose
- **Database:** MongoDB Atlas
- **Authentication:** JSON Web Token (JWT), bcryptjs, cookie-parser
- **Image upload:** Multer, Cloudinary

## Project Structure

```
airbnb-website/
├── README.md
├── client/     React frontend (port 5173)
└── server/      Express backend (port 8000)

```

## Getting Started

### Prerequisites

- Node.js (version 18 or newer)
- A MongoDB Atlas account
- A Cloudinary account (for photo upload)

### 1. Set up the server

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

### 2. Set up the client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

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
| DELETE | `/places/delete-place/:id` | Delete my place | Yes |
| POST | `/bookings/create-booking` | Book a place | Yes |
| GET | `/bookings/bookings` | List my bookings | Yes |
| POST | `/upload` | Upload photos to Cloudinary | Yes |

## Planned Features

- Edit a listing from the website
- Cancel a booking
- Payment integration
- Map view for places

## Security Notes

- Secrets are stored in `.env`, which is not uploaded to GitHub.
- Passwords are hashed, and the password is never sent back in responses.
- Only the owner of a place can update or delete it.
- Booking dates and guest limits are checked on the server, not only in the browser.

## Note on Photos

Sample property photos in this project were generated with AI for demonstration purposes. They do not show real properties.

## Author

Neha