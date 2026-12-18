# Backend Practice Projects

A collection of small backend projects built to strengthen my understanding of backend development through hands-on practice.

## Projects

| # | Project | Status |
|---|---|---|
| 1 | Notes API | Completed |
| 2 | URL Shortener | Completed |
| 3 | Authentication API | Completed |
| 4 | File Storage Service | Completed |
| 5 | Booking System | Completed |
| 6 | Real-Time Chat Backend | Completed |

## Goals

- Practice REST API development and CRUD operations
- Understand database design and validation
- Learn authentication and authorization
- Handle file uploads and real-time communication
- Improve error handling and API testing

Each project will have its own folder and README with setup instructions and API documentation.

**Note:** These projects are intended for local development and learning.

## Project 1 — Notes API

A RESTful API for creating, retrieving, updating, and deleting notes. Built to practice backend fundamentals using Node.js, Express, and MongoDB.

### Tech Stack

- **Node.js** — JavaScript runtime
- **Express.js** — REST API and routing
- **MongoDB** — Database
- **Mongoose** — MongoDB object modeling
- **dotenv** — Environment variable configuration
- **nodemon** — Automatic server restarts during development

### Features

- Create a note
- Retrieve all notes
- Retrieve a single note by ID
- Update an existing note
- Delete a note
- Validate required fields
- Handle missing notes and invalid IDs
- Automatically maintain creation and update timestamps

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Retrieve all notes |
| GET | `/api/notes/:id` | Retrieve a note by ID |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

### Learning Outcomes

- Understood REST API fundamentals and HTTP methods.
- Implemented CRUD operations using Express.js.
- Organized backend code using routes, controllers, and models.
- Used Mongoose to interact with MongoDB.
- Practiced asynchronous operations using `async/await`.
- Implemented error handling and appropriate HTTP status codes.
- Used environment variables for configuration.
- Tested API endpoints and debugged routing and module import issues.

### Future Improvements

- Add search and filtering for notes.
- Implement authentication so users can manage their own notes.
- Deploy the API and use a hosted MongoDB database.

These are potential extensions and are not part of the current implementation.

**Status:** Completed — core CRUD operations implemented and tested locally.


## Project 2 — URL Shortener API

### Project Overview
A REST API that converts long URLs into short links and redirects users to their original destinations. Built to practise backend CRUD operations, URL validation, and persistent database storage.

### Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

### Features
- Generate unique six-character short codes.
- Create short URLs with HTTP/HTTPS validation.
- Retrieve all URLs and individual URL details.
- Redirect short URLs to their original destinations.
- Delete URLs by short code.
- Store URL records and creation timestamps in MongoDB.
- Handle invalid input and missing URLs.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/urls` | Create a short URL |
| GET | `/api/urls` | Retrieve all URLs |
| GET | `/api/urls/:code` | Retrieve URL details |
| GET | `/:code` | Redirect to the original URL |
| DELETE | `/api/urls/:code` | Delete a short URL |

### Learning Outcomes
- REST API design and Express routing.
- Controller and model separation.
- CRUD operations using Mongoose.
- URL validation and short-code generation.
- HTTP redirects and status codes.
- Asynchronous database operations and error handling.

### Future Improvements
- Click tracking and basic URL analytics.
- URL expiration and custom short aliases.
- Deployment to make the API publicly accessible.

### Status
**Completed** — Core endpoints, MongoDB persistence, validation, redirects, and edge cases implemented and tested.


## Project 3 — Authentication API

### Project Overview
A REST API that supports user registration and login using password hashing and JSON Web Tokens (JWT) for authentication.

### Tech Stack
- Node.js
- Express.js
- MongoDB and Mongoose
- bcryptjs
- JSON Web Tokens (JWT)
- dotenv

### Features
- User registration with required-field validation.
- Password hashing using bcryptjs before storing credentials.
- Duplicate email detection.
- User login with credential verification.
- JWT generation after successful login.
- Authentication middleware for verifying JWTs.
- Protected profile endpoint accessible with a valid token.
- Error responses for missing or invalid authentication tokens.

### API Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/` | Register a user | Public |
| POST | `/api/auth/login` | Log in and receive a JWT | Public |
| GET | `/api/auth/profile` | Test authenticated access | JWT required |

### Learning Outcomes
- Implementing authentication in an Express API.
- Hashing and comparing passwords securely.
- Generating and verifying JWTs.
- Creating authentication middleware.
- Protecting API routes using middleware.
- Managing environment variables and database connections.

### Future Improvements
- Add role-based authorization and user-specific resources.
- Add token refresh and logout functionality.
- Deploy the API to a hosting platform.

### Status
Completed — core registration, login, JWT verification, and protected-route flows implemented and tested locally.

## Project 4 — File Storage Service

### Project Overview
A RESTful API for uploading, storing, retrieving, downloading, and deleting files. File metadata is stored in MongoDB, while the actual files are stored locally using Multer.

### Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- JavaScript (CommonJS)

### Features
- Upload PDF, JPG, and PNG files.
- Maximum upload size of 5 MB.
- Generate unique filenames for uploaded files.
- Store file metadata in MongoDB.
- Retrieve all uploaded files.
- Retrieve file metadata by ID.
- Download files using their IDs.
- Delete files from local storage and MongoDB.
- Validate file types, file sizes, and MongoDB IDs.
- Handle missing files and upload errors.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/files/upload` | Upload a file |
| GET | `/api/files` | Retrieve all files |
| GET | `/api/files/:id` | Retrieve file metadata |
| GET | `/api/files/:id/download` | Download a file |
| DELETE | `/api/files/:id` | Delete a file |

### Learning Outcomes
- File uploads and handling using Multer.
- Working with Node.js `fs` and `path` modules.
- Storing and retrieving file metadata using MongoDB and Mongoose.
- Implementing file download and deletion.
- Handling middleware errors and file validation.
- Managing files across local storage and a database.

### Future Improvements
- Implement stronger file validation and authentication-based access control.
- Integrate cloud storage for scalable file management.
- Deploy the API to a cloud platform.

### Status
Completed — Core API functionality implemented and tested locally.

## Project 5 — Booking System API

### Overview

A RESTful API for managing meeting room resources and customer bookings. The system supports resource management, booking creation, cancellation, date validation, and overlapping booking detection to prevent conflicting reservations during sequential requests.

### Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon

### Features Implemented

- Resource creation, retrieval, updating, and soft deletion.
- Booking creation, retrieval, and cancellation.
- Resource availability and active status validation.
- Customer email and booking date validation.
- Overlapping booking detection.
- Support for back-to-back bookings.
- Rebooking of cancelled time slots.
- Resource and booking relationships using MongoDB ObjectId references.
- Retrieval of referenced resource details using Mongoose `populate()`.
- Input validation and error handling.

### API Endpoints

#### Resource APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/resources` | Create a new resource |
| GET | `/api/resources` | Retrieve all resources |
| GET | `/api/resources/:id` | Retrieve a resource by ID |
| PATCH | `/api/resources/:id` | Update resource details |
| DELETE | `/api/resources/:id` | Deactivate a resource |

#### Booking APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create a new booking |
| GET | `/api/bookings` | Retrieve all bookings |
| GET | `/api/bookings/:id` | Retrieve a booking by ID |
| PATCH | `/api/bookings/:id/cancel` | Cancel a booking |

### Learning Outcomes

- Understanding relationships between MongoDB collections using ObjectId references.
- Using Mongoose `populate()` to retrieve related documents.
- Implementing custom schema validators and enum validation.
- Working with JavaScript Date objects and UTC timestamps.
- Using MongoDB comparison operators (`$lt` and `$gt`).
- Implementing overlapping time-slot detection.
- Understanding soft deletion and booking status management.
- Implementing business logic and appropriate HTTP status codes.

### Future Improvements

- **Concurrency Control:** Prevent potential double bookings caused by simultaneous booking requests.
- **Automatic Booking Completion:** Automatically update booking status to `completed` after the reservation ends.
- **Deployment:** Deploy the API to a cloud platform.

### Status

Completed — Core API functionality implemented and tested locally using Thunder Client. 


---

## Project 6: Real-Time Chat Backend

### Overview

A real-time chat backend built using Node.js, Express, MongoDB, and Socket.IO. The application supports user management, one-to-one conversations, real-time messaging, persistent message storage, message history retrieval, and online/offline user presence tracking.

The project focuses on understanding event-driven communication, WebSocket-based messaging, room management, and socket connection lifecycle management.

### Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- dotenv
- Nodemon
- HTML and JavaScript (Testing Client)
- Thunder Client (API Testing)

### Features Implemented

- User creation and retrieval
- Username validation and duplicate prevention
- One-to-one conversation creation
- Duplicate conversation prevention
- Conversation membership validation
- Socket.IO connection management
- User registration through socket events
- Conversation room creation and management
- Real-time message sending and receiving
- Persistent message storage in MongoDB
- Message content validation
- Message history retrieval with pagination
- Online/offline user presence tracking
- Multiple socket connections per user
- Automatic presence updates on connection and disconnection
- REST API and Socket.IO error handling
- Browser-based testing interface

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create a new user |
| GET | `/api/users` | Retrieve all users |
| GET | `/api/users/:id` | Retrieve a specific user |
| POST | `/api/conversations` | Create a conversation |
| GET | `/api/conversations/user/:userId` | Retrieve all conversations of a user |
| GET | `/api/conversations/:id` | Retrieve a specific conversation |
| GET | `/api/messages/:conversationId` | Retrieve conversation message history |

The message history endpoint supports the following query parameters:

- `userId` — Required user ID for membership validation
- `page` — Page number (default: 1)
- `limit` — Messages per page (default: 20, maximum: 100)

### Socket.IO Events

#### Client to Server

| Event | Description |
|-------|-------------|
| `register_user` | Associate a user with a socket connection |
| `join_room` | Join a conversation room |
| `leave_room` | Leave a conversation room |
| `send_message` | Send a message to a conversation |
| `get_online_users` | Request the list of online users |

#### Server to Client

| Event | Description |
|-------|-------------|
| `user_registered` | Confirm successful user registration |
| `room_joined` | Confirm successful room joining |
| `room_left` | Confirm successful room leaving |
| `receive_message` | Receive a real-time message |
| `online_users` | Receive the list of online users |
| `user_online` | Notify when a user becomes online |
| `user_offline` | Notify when a user becomes offline |
| `chat_error` | Receive socket-related error messages |

### Learning Outcomes

- Integrating Socket.IO with an Express HTTP server
- Understanding real-time and event-driven communication
- Managing socket connections and disconnections
- Creating and managing conversation rooms
- Broadcasting events to specific rooms and connected clients
- Combining REST APIs with real-time communication
- Designing relationships between MongoDB models
- Implementing persistent message storage
- Implementing pagination and database indexing
- Managing online user presence using Map and Set
- Handling multiple socket connections for a single user
- Implementing input validation and error handling

### Limitations

- No authentication or secure user identity verification
- Only one-to-one conversations are supported
- Messages are limited to text content
- User presence is stored in memory and limited to a single server instance
- Users must manually register and rejoin rooms after reconnection
- No message delivery acknowledgements or read receipts
- No rate limiting for API requests or socket events
- Offset-based pagination may shift when new messages arrive
- The testing client provides only basic chat functionality

### Future Improvements

- JWT-based authentication and secure authorization
- Group chat support and enhanced messaging features
- Deployment

### Status

Completed
