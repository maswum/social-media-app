# SocialApp - React Social Media News Feed

A responsive, feature-rich social media news feed application built with **ReactJS** and **Vanilla CSS**. This project demonstrates dynamic single-page application (SPA) architecture, state management using React hooks, array-based data persistence, and secure client-side user authentication with SHA-256 password encryption.

---

## 🌟 Key Features

### 1. Full CRUD Operations

- **CREATE**: Create and publish new posts with author details, titles, categories, and optional image attachments.
- **READ**: View a dynamic news feed with real-time counters, like buttons, and comment indicators.
- **UPDATE**: Edit existing post content, headlines, categories, and media via an interactive modal.
- **DELETE**: Remove posts from the feed with confirmation prompts.

### 2. User Authentication & Password Encryption

- **Encrypted Storage**: Passwords are securely hashed using the browser's built-in **Web Crypto API (`crypto.subtle`)** with **SHA-256 encryption**. Plaintext passwords are never stored.
- **User Sessions**: Active user session state persists across page refreshes via `localStorage`.
- **User Registration**: Register new accounts with full names, handles, email addresses, and avatar customization.
- **Permissions**: Post editing and deletion are scoped to the active account session.

### 3. News Feed Customization & Tweaks

- **Keyword Search**: Instant search filtering across authors, handles, post titles, and content.
- **Topic Filters**: Category pills to filter posts by _Tech_, _Design_, _Lifestyle_, or _Ideas_.
- **Sorting Options**: Sort the feed by _Latest First_, _Oldest First_, or _Most Liked_.
- **Layout Modes**: Toggle between **Full Card View** and **Compact View**.

---

## 🔑 Demo Login Credentials

For testing purposes, you can log in using any of the pre-seeded demo accounts or register a new account:

| Character / Name | Handle / Email | Password | Theme |
| :--- | :--- | :--- | :--- |
| **Nyx T** | `@nyx_dev` / `nyx@example.com` | `password123` | Valorant (Jett) |
| **Desmond Miles** | `@desmond_miles` / `desmond@example.com` | `password123` | Assassin's Creed |
| **Ezio Auditore** | `@ezio_auditore` / `ezio@example.com` | `password123` | Assassin's Creed |
| **Reyna** | `@reyna_val` / `reyna@example.com` | `password123` | Valorant (Reyna) |

_(Or click any of the **"Quick Demo Login"** buttons inside the Login Modal!)_

---

## 🚀 How to Run the Project Locally

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.0.0 or higher recommended)
- `npm` or `yarn` package manager

### Steps to Run

1. **Clone the Repository**

   ```bash
   git clone https://github.com/maswum/social-media-app.git
   cd social-media-app
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Start the Local Development Server**

   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:5173` in your web browser.

---

## 🛠️ Built With

- **Library**: React 19
- **Build Tool**: Vite
- **Styling**: Vanilla CSS (Custom Design System, Facebook Aesthetic)
- **Icons**: Lucide React
- **Cryptography**: Web Crypto API (`crypto.subtle` SHA-256)
- **Storage**: JavaScript Arrays synced with `localStorage`

---

## 📁 Project Structure

```
social-media-app/
├── public/
├── src/
│   ├── components/
│   │   ├── AuthModal.jsx        # Login & Signup modal with SHA-256 auth
│   │   ├── CreatePostForm.jsx   # Post creation card
│   │   ├── EditPostModal.jsx    # Post editing modal (UPDATE)
│   │   ├── FeedControls.jsx     # Search, filter, sort, & layout controls
│   │   ├── Navbar.jsx           # Top header & session status
│   │   └── PostCard.jsx         # Post feed item display
│   ├── data/
│   │   └── initialPosts.js      # Initial seed posts (Valorant & AC characters)
│   ├── utils/
│   │   └── crypto.js            # SHA-256 password hashing utility
│   ├── App.jsx                  # Main App state & CRUD business logic
│   ├── index.css                # Global Facebook theme CSS system
│   └── main.jsx                 # Application entry point
├── package.json
├── vite.config.js
└── README.md
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
