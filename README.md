# 🚀 Collaborative Workspace Platform - Real-Time Frontend Interface

A **production-ready**, **responsive**, and **real-time collaborative frontend** built with **React**, **Vite**, and **TypeScript**. The application provides an intuitive workspace experience with live messaging, collaborative document editing, and adaptive layouts optimized for desktop and mobile devices.

Styled with **Tailwind CSS**, the frontend communicates with a NestJS backend over both **REST APIs** and **Socket.io WebSockets** to deliver seamless real-time collaboration.

---

# ✨ Features

* 🔐 JWT-based Authentication
* ⚡ Real-time messaging using Socket.io
* 📝 Live collaborative document editing
* 👥 Multi-workspace support
* 📱 Fully responsive mobile-first UI
* 🎨 Modern Tailwind CSS design system
* 🔄 Automatic reconnection for WebSocket sessions
* 🚀 Lightning-fast development powered by Vite

---

# 🏗️ Frontend Architecture

The application follows a **component-driven architecture** with global Context providers responsible for authentication and real-time communication.

## UI Layer

* Responsive dashboard layout
* Chat interface
* Collaborative document editor
* Sidebar navigation
* Typing indicators

## State Layer

* Global authentication context
* Persistent WebSocket context
* Shared application state

## Communication Layer

* REST API for authentication and data retrieval
* Socket.io for real-time collaboration
* JWT token authorization

---

# 📱 Responsive Layout

The interface automatically adapts to different screen sizes.

### 📲 Mobile Devices (<768px)

* Single-column layout
* Toggleable navigation drawer
* Optimized for one-handed interaction
* Fullscreen chat/editor experience

### 💻 Tablets & Desktop

* Persistent sidebar
* Split-view collaborative editor
* Dedicated chat timeline
* Multi-panel workspace layout

---

# 🏛️ Component Architecture

```text
Client Browser
        │
        ▼
React Application
        │
        ▼
Context Providers
(Auth + Socket)
        │
        ▼
Feature Components
(Chat, Editor, Sidebar)
        │
        ├────────► REST API
        │
        └────────► Socket.io Gateway
```

---

# 📦 Technology Stack

| Layer                   | Technology        |
| ----------------------- | ----------------- |
| Framework               | React 19          |
| Build Tool              | Vite              |
| Language                | TypeScript        |
| Styling                 | Tailwind CSS      |
| Routing                 | React Router      |
| State Management        | React Context API |
| Real-Time Communication | Socket.io Client  |
| HTTP Client             | Axios             |
| Authentication          | JWT               |
| Package Manager         | pnpm              |

---

# 📂 Project Structure

```text
src/
├── components/
│   ├── ChatFeed.tsx
│   ├── DocEditor.tsx
│   ├── Sidebar.tsx
│   └── TypingIndicator.tsx
│
├── context/
│   ├── AuthContext.tsx
│   └── SocketContext.tsx
│
├── pages/
│   ├── Dashboard.tsx
│   ├── Login.tsx
│   └── Register.tsx
│
├── services/
│   ├── api.ts
│   └── socket.ts
│
├── hooks/
│
├── types/
│
├── App.tsx
└── main.tsx
```

---

# 🧩 Core Modules

## 🔐 AuthContext

* Stores JWT authentication state
* Automatically restores sessions
* Handles login/logout operations
* Protects authenticated routes

---

## 🔌 SocketContext

* Maintains a single Socket.io connection
* Automatically reconnects when disconnected
* Shares socket instance globally
* Handles room subscriptions

---

## 📝 DocEditor

* Live collaborative markdown editor
* Patch synchronization
* Instant updates between users
* Conflict-friendly editing workflow

---

## 💬 ChatFeed

* Real-time channel messaging
* Auto-scroll behavior
* Typing notifications
* Message history rendering

---

## 👀 TypingIndicator

Displays low-latency typing notifications from remote collaborators through Socket.io events.

---

# 🔄 Frontend Data Flow

```text
User Interaction
        │
        ▼
React Component
        │
        ▼
Context Provider
(Auth / Socket)
        │
        ├────────► REST API Request
        │
        ▼
Socket.io Event
        │
        ▼
NestJS Backend
        │
        ▼
Redis Pub/Sub
        │
        ▼
Other Connected Clients
```

---

# 🛠️ Installation

## Prerequisites

* Node.js 18+
* pnpm

---

## Install Dependencies

```bash
pnpm install
```

---

## Configure Environment

Create a local environment file:

```bash
cp .env.example .env
```

Example configuration:

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

---

## Start Development Server

```bash
pnpm run dev
```

The Vite development server will start with hot module replacement enabled.

---

# 🌐 Application URL

Open your browser and navigate to:

```text
http://localhost:5173
```

to access the collaborative workspace application.

---

# 🔒 Authentication Flow

```text
User Login
      │
      ▼
React Login Page
      │
      ▼
POST /auth/login
      │
      ▼
JWT Token Received
      │
      ▼
Stored in Context
      │
      ▼
Authenticated API & Socket Requests
```

---

# ⚡ Real-Time Collaboration Flow

```text
User Types
      │
      ▼
DocEditor / ChatFeed
      │
      ▼
Socket.io Client
      │
      ▼
NestJS Gateway
      │
      ▼
Redis Pub/Sub
      │
      ▼
Connected Clients
      │
      ▼
UI Updates Instantly
```

---

---

# 🔗 Backend Repository

This frontend application is designed to work with the **Collaborative Workspace Platform Backend Engine**.

Backend source code:

**GitHub Repository:**
https://github.com/rizwan-amir123/collaborative-workspace-backend

The backend provides:

* 🔐 JWT Authentication
* ⚡ Socket.io real-time messaging
* 📝 Collaborative document synchronization
* 🗄️ PostgreSQL + Prisma persistence layer
* 📡 Redis Pub/Sub for multi-instance WebSocket scaling
* 📚 Swagger/OpenAPI documentation

Clone and run the backend before starting the frontend to enable full real-time collaboration functionality.


