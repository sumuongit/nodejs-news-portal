# News Portal – Frontend

This directory contains the React.js frontend application for the News Portal.

The frontend communicates with the backend REST APIs to retrieve and manage application data.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- REST API integration

## Prerequisites

- Node.js
- npm

## Installation

From the project root, navigate to the client directory:

```bash
cd client
```

Install the frontend dependencies:

```bash
npm install
```

## Environment Configuration

If the frontend uses environment variables, create a `.env` file inside the `client` directory.

For Create React App, custom frontend environment variables must use the `REACT_APP_` prefix.

Refer to the project's environment configuration requirements before adding variables.

Do not include credentials or private keys in frontend environment variables, as values embedded in a React build can be exposed to users.

## Available Scripts

### Start Development Server

```bash
npm start
```

Runs the frontend in development mode.

### Build for Production

```bash
npm run build
```

Creates an optimised production build in the `build` directory.

### Run Tests

```bash
npm test
```

Runs the configured test suite, if available.

## Backend Integration

The frontend communicates with the Node.js backend through REST APIs.

Make sure the backend server is configured and running before testing features that require API communication.

## Development

To start working on the frontend independently:

```bash
cd client
npm install
npm start
```

The development server will normally open the application in your browser.