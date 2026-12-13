# MERN Portfolio (complete)

React (Vite) frontend + Node/Express backend + MongoDB.

## Run it (Windows, easiest)
1. Make sure MongoDB is running (if MongoDB Compass connects to `localhost:27017`, it is).
2. Double-click **START-PORTFOLIO.bat**.
3. The first run installs packages (a few minutes), then opens http://localhost:5173.

Keep the two black windows open while you use the site. Close them to stop.

## Run it by hand
```
cd server
npm install
npm run seed
npm run dev
```
Open a second terminal:
```
cd client
npm install
npm run dev
```

## Make it yours
1. Open `client/src/config/profile.js` and change your name, title, bio, skills, email and social links. Save and the site updates.
2. Optional photo: put `me.jpg` in `client/public` and set `photo: '/me.jpg'`.
3. Optional CV: put `resume.pdf` in `client/public` and set `resume: '/resume.pdf'`.
4. Open http://localhost:5173/login (email `admin@gmail.com`, password `Admin12345`) and replace the sample projects, experience and blog post with your own.
5. Change the admin email and password in `server/.env` BEFORE you put the site online.

## Admin dashboard
Projects (with image upload), Experience & Education, Blog (with drafts) and Messages.

## Get contact messages in your Gmail (optional)
1. Google Account, Security, turn on 2-Step Verification, then create an App Password.
2. In `server/.env` fill `MAIL_USER` (your Gmail), `MAIL_PASS` (the 16 letters, no spaces) and `MAIL_TO`.
3. Restart the backend. Messages are always saved in the admin page too.

## Features
Dark and light mode, scroll animations, typing effect, project search and filters, blog with tags and search, JWT admin login, rate-limited contact form.

## Folder map
```
server/  Express API: models, routes, uploads, seed.js, .env
client/  React site: src/config/profile.js (your details), components, pages, admin
```

## Deploy later
Backend on Render or Railway, frontend on Vercel or Netlify, database on MongoDB Atlas.
Set `CLIENT_URL` (backend) and `VITE_API_URL` / `VITE_SERVER_URL` (frontend) to your live addresses.
On free hosting uploaded images can disappear after a redeploy, so use image URLs there.
