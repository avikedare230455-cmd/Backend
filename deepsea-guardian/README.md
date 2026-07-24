# CodePair - Real-Time Collaborative Code Editor

CodePair is a premium, real-time collaborative coding environment built for developers. It features a VS Code-inspired interface, instant code synchronization, WebRTC video calling, AI assistant integrations, and native code execution across multiple languages.

## 📸 Screenshots

![Login Screen](screenshots/Login.png)
> **Login Screen**: Secure authentication to access the platform.

![Dashboard](screenshots/Dashboard.png)
> **Dashboard**: Manage and join your active coding rooms.

![Workspace](screenshots/Workspace.png)
> **Workspace**: The core collaborative environment featuring the code editor, file explorer, output terminal, and AI/Chat panel.

---

## ✨ Features

- **Real-Time Collaboration**: Edit files simultaneously with team members using WebSockets.
- **Native Code Execution**: Instantly run JavaScript, Python, C++, and Java via a secure code execution API.
- **Integrated Video/Audio Calls**: Communicate with your team via WebRTC directly in the editor.
- **AI Assistant**: Get intelligent code suggestions, complexity analysis, and chat with an AI model.
- **VS Code Aesthetics**: A beautifully designed, dark-mode premium UI that feels familiar and professional.
- **File Management**: Create, rename, edit, and delete files within the room's workspace.

---

## 🚀 Getting Started

Follow these steps to set up CodePair on your local machine.

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd "Code Editor"
```

### 2. Configure Environment Variables
You will need to create a `.env` file in both the `server` and `client` directories based on the provided examples.

**Server (`server/.env`)**:
Create a new file named `.env` in the `server` folder and fill it with your credentials:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/codeeditor
SMTP_PASS=your_smtp_password
SMTP_USER=your_email@gmail.com
GEMINI_API_KEY=your_google_gemini_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=openrouter/free
```

**Client (`client/.env`)**:
Create a new file named `.env` in the `client` folder:
```env
VITE_SERVER_URL=http://localhost:5000
```

### 3. Install Dependencies
Open two terminals, one for the server and one for the client, and install the dependencies.

**In Terminal 1 (Server):**
```bash
cd server
npm install
```

**In Terminal 2 (Client):**
```bash
cd client
npm install
```

### 4. Run the Application

Start the development servers for both the frontend and the backend.

**Start the Backend (Terminal 1):**
```bash
npm start
```
*The server should now be running on `http://localhost:5000`.*

**Start the Frontend (Terminal 2):**
```bash
npm run dev
```
*The client should now be running on `http://localhost:5173`.*

---


## 🛠 Tech Stack

- **Frontend**: React, Vite, TailwindCSS, Socket.io-client, WebRTC
- **Backend**: Node.js, Express, Socket.io, MongoDB (Mongoose)
- **Code Execution**: Railway-hosted isolated API
- **AI Integrations**: OpenRouter, Google Gemini

## 🤝 Contributing
Contributions, issues, and feature requests are welcome. Feel free to check the issues page if you want to contribute.
