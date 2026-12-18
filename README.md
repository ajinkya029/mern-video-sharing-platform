# 🎬 StreamTube – MERN Video Sharing Platform

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
</p>

<p align="center">
  A full-stack video sharing platform inspired by YouTube, built using the MERN stack. Users can upload videos, explore content, interact with creators, and manage their own channels.
</p>

---

## 📸 Screenshots

<!-- Replace these paths with your actual screenshot locations -->

### Login Page

![Login Page](./screenshots/login.png)

### Register Page

![StreamTube Register Page](./screenshots/register.png)

### Home Page

![StreamTube Home Page](./screenshots/home.png)

### Video Watch Page

![Video Watch Page](./screenshots/watch.png)

### Upload Video Page

![Upload Video Page](./screenshots/upload.png)

### Channel Page

![Channel Page](./screenshots/channel.png)

---

## ✨ Features

### 🔐 Authentication

- User registration and login.
- JWT-based authentication.
- Secure password hashing using bcrypt.
- HTTP-only cookie-based session management.
- Protected routes.

### 🎥 Video Management

- Upload videos with thumbnails.
- Add video titles, descriptions, and categories.
- Browse uploaded videos.
- Watch videos with a video player.
- Track video views.
- Delete your own videos.

### ❤️ User Interactions

- Like and unlike videos.
- Post comments on videos.
- Subscribe and unsubscribe from channels.
- View creator information.

### 🔎 Discovery

- Search videos by title and description.
- Browse videos by category.
- Explore recommended videos.
- View popular and recent content through API sorting.

### 👤 Creator Channels

- Dedicated channel pages.
- Display uploaded videos.
- Show subscriber counts.
- Subscribe to other creators.

### 🌱 Database Seeding

- Automated seed script.
- Preconfigured demo users.
- Sample video records.
- Sample comments, likes, and subscriptions.

---

## 🛠️ Tech Stack

| Technology   | Purpose                        |
| ------------ | ------------------------------ |
| React.js     | Frontend UI                    |
| Node.js      | Backend runtime                |
| Express.js   | REST API                       |
| MongoDB      | Database                       |
| Mongoose     | MongoDB ODM                    |
| JavaScript   | Application logic              |
| JWT          | Authentication                 |
| bcryptjs     | Password hashing               |
| Multer       | Video and thumbnail uploads    |
| Axios        | API requests                   |
| React Router | Frontend routing               |
| Vite         | Frontend development and build |
| CSS3         | Styling                        |

---

## 📁 Project Structure

```text
mern-video-sharing-platform/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── Layout.jsx
│       │   └── VideoCard.jsx
│       │
│       ├── context/
│       │   └── AuthContext.jsx
│       │
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── Auth.jsx
│       │   ├── Watch.jsx
│       │   ├── Upload.jsx
│       │   └── Channel.jsx
│       │
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       └── styles.css
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   │
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Video.js
│   │   │   └── Comment.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── videos.js
│   │   │   └── channels.js
│   │   │
│   │   ├── utils/
│   │   │   └── token.js
│   │   │
│   │   ├── index.js
│   │   └── seed.js
│   │
│   ├── uploads/
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/mern-video-sharing-platform.git

cd mern-video-sharing-platform
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/streamtube
JWT_SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Seed the Database

Run the following command to populate MongoDB with demo users, videos, likes, comments, and subscriptions.

```bash
npm run seed
```

### 4. Start the Backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔑 Demo Credentials

After running the seed script, use these credentials to log in.

| User        | Email            | Password     |
| ----------- | ---------------- | ------------ |
| Alex Morgan | alex@example.com | Password123! |
| Maya Chen   | maya@example.com | Password123! |

---

## 🔌 API Endpoints

### Authentication

| Method | Endpoint             | Description      |
| ------ | -------------------- | ---------------- |
| POST   | `/api/auth/register` | Register user    |
| POST   | `/api/auth/login`    | Login user       |
| POST   | `/api/auth/logout`   | Logout user      |
| GET    | `/api/auth/me`       | Get current user |

### Videos

| Method | Endpoint                   | Description                 |
| ------ | -------------------------- | --------------------------- |
| GET    | `/api/videos`              | Get all videos              |
| GET    | `/api/videos/mine`         | Get logged-in user's videos |
| GET    | `/api/videos/:id`          | Get video details           |
| POST   | `/api/videos`              | Upload video                |
| POST   | `/api/videos/:id/like`     | Like or unlike video        |
| GET    | `/api/videos/:id/comments` | Get comments                |
| POST   | `/api/videos/:id/comments` | Add comment                 |
| DELETE | `/api/videos/:id`          | Delete own video            |

### Channels

| Method | Endpoint                      | Description              |
| ------ | ----------------------------- | ------------------------ |
| GET    | `/api/channels/:id`           | Get channel details      |
| POST   | `/api/channels/:id/subscribe` | Subscribe or unsubscribe |

---

## 🌱 Database Seeding

The project includes a seed script located at:

```text
server/src/seed.js
```

Run:

```bash
cd server
npm run seed
```

This script resets the existing demo collections and creates:

- 2 demo users.
- 6 sample videos.
- Sample likes.
- Sample comments.
- Sample channel subscriptions.

**Note:** Running the seed script again deletes existing users, videos, and comments in the configured database before recreating the demo data. Do not run it against production data.

---

## 🔒 Security

- Passwords hashed with bcrypt.
- JWT authentication.
- HTTP-only authentication cookies.
- Protected backend routes.
- File upload size limits.
- Ownership verification before deleting videos.

---

## 🚀 Future Improvements

- Video streaming with adaptive bitrate.
- Cloudinary or AWS S3 video storage.
- Video playlists and watch history.
- User profiles and avatar uploads.
- Notifications system.
- Video recommendations.
- Admin dashboard and content moderation.
- Responsive mobile-first improvements.

---

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: https://github.com/ajinkya029

---

<p align="center">
  ⭐ If you like this project, consider giving it a star!
</p>

<p align="center">
  Built with ❤️ using the MERN Stack
</p>
