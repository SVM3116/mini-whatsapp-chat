# Mini WhatsApp Chat App

A simple chat application built with Express.js and MongoDB for learning full-stack development.

## Features
- View all chats
- Create new messages
- Edit messages
- Delete messages

## Tech Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Frontend**: EJS, CSS
- **ORM**: Mongoose
- **Middleware**: method-override

## Setup

### Prerequisites
- Node.js installed
- MongoDB running locally on port 27017

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running
4. Start the server:
   ```bash
   node index.js
   ```
5. Open your browser and navigate to:
   ```
   http://localhost:5000/chats
   ```

## Project Structure
```
.
├── index.js              # Main server file with all routes
├── init.js               # Database initialization (sample data)
├── package.json          # Project dependencies
├── models/
│   └── chat.js           # Chat schema definition
├── views/
│   ├── index.ejs         # Display all chats
│   ├── new.ejs           # Create new chat form
│   └── edit.ejs          # Edit chat form
└── public/
    └── style.css         # Styling
```

## Routes
- `GET /chats` - View all chats
- `GET /chats/new` - Show new chat form
- `POST /chats` - Create new chat
- `GET /chats/:id/edit` - Show edit form for specific chat
- `PUT /chats/:id` - Update a chat
- `DELETE /chats/:id` - Delete a chat

## Author
MANOJ KUMAR V

## License
ISC
