🥩 Khan DevLab - BBQ Restaurant & Online Ordering System
A modern, full-stack web application for a BBQ restaurant featuring interactive table reservations, online food ordering, and a sleek dark-themed glassmorphism UI built with React, Node.js, Express, and MySQL.
✨ Features
Dual-Action Interface: Seamlessly switch between "Book a Table" and "Order Online".
Interactive UI/UX: Dark glassmorphism aesthetics with dynamic neon/orange glow effects.
RESTful API Backend: Express.js server handling orders and table reservation requests.
Automatic Database Initialization: Tables are created automatically on server startup if they do not exist.
Database Integration: Real-time data storage in MySQL.
🛠️ Tech Stack
Frontend: React, Vite, Tailwind CSS, JavaScript (JSX)
Backend: Node.js, Express.js, CORS, dotenv
Database: MySQL (mysql2 package)
📁 Project Structure
Plaintext

khan-devlab-bbq/
├── server/
│   ├── .env
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   │   └── BookingAndOrderSection.jsx
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
🚀 Getting Started Locally
Prerequisites
Make sure you have installed:
Node.js
MySQL Server / XAMPP
1. Clone the Repository
Bash

git clone https://github.com/YOUR_USERNAME/khan-devlab-bbq.gitcd khan-devlab-bbq
2. Setup the Backend
Navigate to the server directory, install dependencies, and configure environment variables:
Bash

cd server
npm install
Create a .env file inside the server/ folder and add your credentials:
Code snippet

PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=khan_devlab_bbq
Run the backend server:
Bash

node server.js
3. Setup the Frontend
Open a new terminal window in the root project directory, install dependencies, and run the development server:
Bash

npm install
npm run dev
📌 API Endpoints
MethodEndpointDescriptionRequest BodyPOST/api/reserve-tableBook a dining table{ name, email, date, guests, requests }POST/api/place-orderPlace an online delivery order{ name, phone, orderDetails, address }
📄 License
This project is open-source and available under the MIT License.