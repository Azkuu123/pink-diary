# 🎀 Pink Diary

**Your little space, your little stories ♡**

A private digital journal web app with a soft coquette design, built with React, TypeScript and Firebase.

**Live demo:** https://pink-diary-eight.vercel.app

![Landing page](Screenshots/home.png)
![Dashboard](Screenshots/dashboard.png)

## Features

**Journal**
- Create, edit, delete, search and pin entries
- A mood and tags for every entry, plus daily writing prompts
- Voice typing (in supported browsers)
- Calendar view, writing statistics, mood chart and writing streak
- "On This Day" memories and PDF export through the browser's print dialog

**Memories**
- Photo gallery and doodle page
- Time Capsule letters that stay sealed in the app until a chosen date
- Mood Garden, where each entry grows a flower

**Growth and calm**
- To-do list, habit garden, vision board and countdowns
- Gratitude Jar, favorite quotes and a breathing exercise
- Background sounds generated in the browser

**Personalization**
- Nine color themes and a custom diary cover
- Optional 4-digit screen lock
- Installable as a Progressive Web App
- Responsive layout with animations

## Tech stack

| Area | Tools |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling and animation | Tailwind CSS, Motion, Lucide icons |
| Routing | React Router |
| Backend services | Firebase Authentication, Cloud Firestore |
| Image storage | Cloudinary |
| Hosting | Vercel |

## Privacy notes

- Firestore security rules limit each user to their own data.
- Uploaded images are stored on Cloudinary. Anyone who has an image link can view it.
- The diary lock and Time Capsule are interface features, not encryption.
- "Remove" in the gallery or vision board deletes the record, not the file on Cloudinary.

## Run locally

You need Node.js 22.12 or newer, a Firebase project and a Cloudinary account.

```bash
git clone https://github.com/Azkuu123/pink-diary.git
cd pink-diary
npm install
```

Create a `.env.local` file in the project root:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_CLOUDINARY_CLOUD_NAME=
VITE_CLOUDINARY_UPLOAD_PRESET=
```

Then:

1. In Firebase, enable Email/Password sign-in and create a Firestore database.
2. Publish the rules from `firestore.rules`.
3. In Cloudinary, create an unsigned upload preset for `jpg`, `png` and `webp` images.
4. Run `npm run dev`.

## Author

**Azka Noor**, Software Engineering student, Karachi
