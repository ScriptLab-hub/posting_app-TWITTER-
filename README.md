# 🚀 Tribe - Social Media Platform

![Tribe Banner](public/tribe-logo.png)

> **"Connect, Share, and Grow with your Tribe."**

Welcome to **Tribe**, a modern, full-stack social media application built with **React** and **Supabase**. This project is designed to be a perfect learning resource for beginners while showcasing professional-grade architecture for experienced developers.

---

## 🌟 Features

### 👤 User Profiles
- **Authentication**: Secure Sign Up & Login (Email/Password).
- **Profile Customization**: Edit profile details (Bio, Location, Website).
- **Image Uploads**: Upload Profile Pictures and Cover Banners.
- **Stats**: Real-time follower/following counts.

### 🏠 Home Feed
- **Create Posts**: Share your thoughts with the world.
- **Rich Media**: Support for image/video links (and uploads coming soon!).
- **Real-time Updates**: See new posts instantly without refreshing.

### ❤️ Interactions
- **Likes**: Double-tap or click to like posts.
- **Comments**: Engage with discussions in real-time.
- **Follow System**: Follow users to see their content in your feed.

### 🔔 Notifications
- **Activity Feed**: Get notified when someone likes your post or follows you.

---

## 🛠️ Tech Stack (For Geeks & Learners)

We used the latest and greatest tools to build this app. Here's what makes it tick:

| Category | Technology | Why we used it? |
|----------|------------|-----------------|
| **Frontend** | [React.js](https://react.dev/) | The most popular library for building user interfaces. |
| **Build Tool** | [Vite](https://vitejs.dev/) | Lightning-fast development server and bundler. |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS for rapid and beautiful UI design. |
| **Backend** | [Supabase](https://supabase.com/) | An open-source Firebase alternative. Handles Database, Auth, & Storage. |
| **Icons** | [Lucide React](https://lucide.dev/) | Beautiful, consistent icons. |
| **Routing** | [React Router](https://reactrouter.com/) | Standard routing library for React. |

---

## 🚀 Getting Started (For Beginners)

Want to run this app on your computer? Follow these simple steps!

### Prerequisites
- **Node.js**: Download and install from [nodejs.org](https://nodejs.org/).
- **Git**: Download from [git-scm.com](https://git-scm.com/).

### 1. Clone the Repository
Open your terminal (Command Prompt or PowerShell) and run:
```bash
git clone https://github.com/ScriptLab-hub/posting_app-TWITTER-.git
cd posting_app-TWITTER-
```

### 2. Install Dependencies
Install the necessary code libraries:
```bash
npm install
```

### 3. Setup Environment Variables
1. Create a new file named `.env` in the root folder.
2. Copy the contents from `.env.example` into `.env`.
3. Fill in your Supabase keys (see "Supabase Setup" below).

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the App
Start the development server:
```bash
npm run dev
```
Open your browser and go to `http://localhost:5175`. You're live! 🎉

---

## 🗄️ Supabase Setup (The Backend)

To make the app fully functional, you need your own backend. Don't worry, it's free and easy!

1.  **Create a Project**: Go to [Supabase](https://supabase.com/), sign up, and create a new project.
2.  **Database Schema**:
    - Go to the **SQL Editor** in your Supabase dashboard.
    - Copy the contents of `supabase_schema.sql` from this repository.
    - Paste it into the SQL Editor and run it.
3.  **Storage Buckets**:
    - Go to **Storage**.
    - Create two public buckets: `avatars` and `covers`.
4.  **Get Keys**:
    - Go to **Project Settings** -> **API**.
    - Copy the `Project URL` and `anon public` key.
    - Paste them into your `.env` file.

---

## 📂 Project Structure

Here is how the code is organized:

```
src/
├── components/      # Reusable UI parts (Buttons, PostCards, etc.)
├── contexts/        # Global state (like User Authentication)
├── lib/             # Helper functions & API calls (Supabase connection)
├── pages/           # Full pages (Home, Profile, Login)
├── App.jsx          # Main application component
└── main.jsx         # Entry point
```

---

## 🤝 Contributing

Got an idea to make Tribe better? We'd love your help!
1.  Fork the repo.
2.  Create a new branch (`git checkout -b feature-amazing-idea`).
3.  Commit your changes (`git commit -m 'Add amazing idea'`).
4.  Push to the branch (`git push origin feature-amazing-idea`).
5.  Open a Pull Request.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with 💙 by ScriptLab Hub**
