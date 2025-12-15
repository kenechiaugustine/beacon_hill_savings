# Beacon Hill Banking App

A modern, secure, and user-friendly banking application simulation built with React, TypeScript, and Tailwind CSS.

## 🌟 Features

### 🏠 Landing Pages
- **Home**: Engaging landing page with hero section and feature highlights.
- **About Us**: Information about the bank's mission and values.
- **Contact Us**: User-friendly contact form for inquiries.

### 🏦 User Application
- **Secure Authentication**: Registration and Login with JWT support (Access & Refresh tokens).
- **Dashboard**: Real-time overview of account balance and quick actions.
- **Transactions**: Detailed history of deposits and withdrawals with status tracking.
- **Deposit & Withdraw**: Simulate financial transactions instantly.
- **Responsive Design**: Mobile-first approach ensuring a seamless experience on all devices.
- **Dark Mode**: Fully supported dark mode for better visual comfort.

### 🛡️ Admin Panel
- **Admin Login**: Dedicated secure portal for administrators.
- **User Management**: View all registered users and their account details.
- **Credit Accounts**: Ability to manually credit user accounts for testing or support purposes.

## 🛠️ Tech Stack

- **Frontend Framework**: [React](https://react.dev/) (v19)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (v4)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & RTK Query
- **Routing**: [React Router](https://reactrouter.com/) (v7)
- **Icons**: [Lucide React](https://lucide.dev/) (or similar if used)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/kenechiaugustine/beacon_hill_savings.git
    cd beacon_hill_savings/app
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory (or copy `.env.example`) and add your API base URL:
    ```env
    VITE_HIVE_API_BASE_URL=http://your-api-url.com/api/v1
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```

5.  **Build for production**
    ```bash
    npm run build
    ```

## 📂 Project Structure

```
src/
├── layout/             # Layout components (App, Admin, Landing)
├── pages/
│   ├── Landing/        # Public landing pages (Home, About, Contact)
│   ├── App/            # Authenticated user pages (Dashboard, Transactions)
│   └── Admin/          # Admin portal pages
├── redux/
│   ├── apis/           # RTK Query API definitions
│   └── store.ts        # Redux store configuration
├── router/             # Route definitions and PrivateRoutes component
├── utils/              # Helper functions (Token management, etc.)
└── App.tsx             # Main application entry point
```

## 🔐 Authentication

The app uses a dual-token system (Access Token & Refresh Token) for secure authentication.
- **Access Token**: Used for authorizing API requests.
- **Refresh Token**: Used to obtain a new access token when the current one expires, ensuring a seamless user session.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
