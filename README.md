# News Portal

A full-stack news portal built with Node.js, Express.js, React.js and MongoDB. The application provides a web-based platform for publishing and managing news content.

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- REST APIs

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

## Project Structure

## Project Structure

```text
nodejs-news-portal/
│
├── client/                  # React frontend application
│
├── controllers/             # Request handling and business logic
│
├── data/                    # Data files and related resources
│
├── middleware/              # Authentication and other middleware
│
├── models/                  # MongoDB data models
│
├── routes/                  # Backend API routes
│
├── services/                # Application services
│
├── .gitignore               # Git ignore configuration
├── .env.example             # Environment variable template
├── package.json             # Backend dependencies and scripts
├── package-lock.json        # Dependency lock file
├── README.md                # Project documentation
└── server.js                # Backend entry point
```

## Prerequisites

Before running the application, make sure you have installed:

- Node.js (use a compatible version; Node.js 20 is recommended for this project)
- npm
- MongoDB database

## Installation

Clone the repository:

```bash
git clone https://github.com/sumuongit/nodejs-news-portal.git
cd nodejs-news-portal
```

Install the backend dependencies:

```bash
npm install
```

Install the frontend dependencies:

```bash
cd client
npm install
cd ..
```

## Environment Configuration

Create a `.env` file in the project root and configure the required environment variables.

Use `.env.example` as a reference.

Do not commit actual environment files, passwords, database credentials, JWT secrets or other sensitive information to GitHub.

If the frontend requires its own environment variables, configure them separately in the `client` directory.

## Running the Application

Start the application from the project root:

```bash
npm start
```

The start command runs the configured build, backend server and React development server concurrently.

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Runs the configured application processes |
| `npm run build` | Builds the React frontend |
| `npm run server` | Starts the backend server |
| `npm run client` | Starts the React development server |

## Application Features

- News content presentation
- Backend REST API development
- MongoDB-based data management
- JWT-based authentication
- React-based user interface
- Backend and frontend integration

## License

This project is provided for demonstration and educational purposes. Please contact the repository owner regarding reuse or redistribution.