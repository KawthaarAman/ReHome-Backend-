# ReHome Backend API

## Overview

This repository contains the Node.js, Express and MongoDB backend for **ReHome**, a website where users exchange furniture.

Every user can post a piece of furniture and request an exchange for someone else's furniture. The owner of the requested item can accept or reject the request. When the owner accepts, the requester can see the owner's phone number to arrange the exchange. After the items are swapped, the requester marks the exchange as received, and both items are marked as sold.

## Related Links

- **Backend API:**[deploy backend URL] (https://rehome-backend-c8ub.onrender.com)
- **Frontend Application:** [deployed frontend URL] (https://rehome-frontend.netlify.app/)
- **Frontend Repository:** [Frontend Github Repository URL](https://github.com/KawthaarAman/ReHome-Frontend-)

## Technologies Used

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- dotenv
- Morgan
- Jest
- Supertest


## Features

- User registration
- User login and logout
- Authentication middleware
- Furniture listings
- CRUD API endpoints
- Exchange requests between users
- Accept or reject incoming exchange requests (owner only)
- Phone number shared with the requester only after a request is accepted
- Mark an exchange as completed, which marks both items as sold
- Favorites and reviews
- Request validation
- MongoDB relationships
- Rate Limiting
- Clear Error Handling with proper status codes
- Automated API tests
- ownership-based authorization


## Project Structure

```text
.
└── backend/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── auth.controller.js
    │   ├── dashboard.controller.js
    │   ├── exchange.controller.js
    │   ├── favorites.controller.js
    │   ├── furniture.controller.js
    │   └── reviews.controller.js
    ├── middleware/
    │   ├── rateLimiters.js
    │   ├── validateObjectId.js
    │   └── verifyToken.js
    ├── models/
    │   ├── ExchangeRequest.js
    │   ├── Favorite.js
    │   ├── furniture.js
    │   ├── Review.js
    │   └── User.js
    ├── routes/
    │   ├── auth.routes.js
    │   ├── dashboard.routes.js
    │   ├── exchange.routes.js
    │   ├── favorites.routes.js
    │   ├── furniture.routes.js
    │   └── reviews.routes.js
    ├── .gitignore
    ├── package-lock.json
    ├── package.json
    ├── README.md
    └── server.js
```

### Folder Responsibilities

| Folder        | Purpose                                         |
| ------------- | ----------------------------------------------- |
| `config`      | Database and application configuration          |
| `controllers` | HTTP request and response handling              |
| `middleware`  | Authentication, validation and error middleware |
| `models`      | Mongoose schemas and models                     |
| `routes`      | Express route definitions                       |
| `server.js`   | Database connection and server startup          |

## Getting Started

### Prerequisites

Install:

- node.js
- MongoDB locally or a MongoDB Atlas account

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/KawthaarAman/ReHome-Backend-.git
cd ReHome-Backend-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create `.env` in the root directory:

```env
PORT=3000
MONGODB_URI=your-connection-string
CLIENT_URL=http://localhost:5173
JWT_SECRET=unique-password-no-one-would-guess
```


### 4. Start the development server

```bash
npm run dev
```

The API should be available at:

```text
http://localhost:3000
```

## Database Models

### User

| Field            | Type   | Rules                                |
|------------------|--------|--------------------------------------|
| `username`       | String | Required, unique, trimmed, lowercase |
| `name`           | String | Trimmed                              |
| `profileImage`   | String | Defaults to an empty string          |
| `phone`          | String | Trimmed                              |
| `hashedPassword` | String | Required, hashed                     |
| `createdAt`      | Date   | Generated automatically              |
| `updatedAt`      | Date   | Generated automatically              |

### furniture

| Field         | Type     | Rules                                                                                                 |
|---------------|----------|-------------------------------------------------------------------------------------------------------|
| `owner`       | ObjectId | Required, references `User`                                                                           |
| `title`       | String   | Required                                                                                              |
| `description` | String   | Required                                                                                              |
| `price`       | Number   | Required                                                                                              |
| `category`    | String   | Required: Living room, Bedroom, Bathroom, Kitchen, Home office, Outdoor, Dining room, Lighting, Other |
| `condition`   | String   | Required: New, Like New, Good, Fair, Poor                                                             |
| `imageUrl`    | String   | Required                                                                                              |
| `location`    | Number   | Required                                                                                              |
| `status`      | String   | Required: `Available` or `Sold`                                                                       |
| `createdAt`   | Date     | Defaults to the current date                                                                          |

### ExchangeRequest

| Field                | Type     | Rules                                                                    |
|----------------------|----------|--------------------------------------------------------------------------|
| `sender`             | ObjectId | Required, references `User` (the requester)                              |
| `receiver`           | ObjectId | Required, references `User` (the owner of the requested furniture)       |
| `requestedFurniture` | ObjectId | Required, references `Furniture`                                         |
| `offeredFurniture`   | ObjectId | Required, references `Furniture`                                         |
| `message`            | String   | Optional, trimmed                                                        |
| `status`             | String   | `pending`, `accepted`, `rejected` or  `completed`. Defaults to `pending` |
| `createdAt`          | Date     | Generated automatically                                                  |
| `updatedAt`          | Date     | Generated automatically                                                  |

### Favorite

| Field       | Type     | Rules                            |
|-------------|----------|----------------------------------|
| `user`      | ObjectId | Required, references `User`      |
| `furniture` | ObjectId | Required, references `Furniture` |
| `createdAt` | Date     | Generated automatically          |
| `updatedAt` | Date     | Generated automatically          |

### Review

| Field          | Type     | Rules                                           |
|----------------|----------|-------------------------------------------------|
| `reviewer`     | ObjectId | Required, references `User` (the author)        |
| `reviewedUser` | ObjectId | Required, references `User` (the user reviewed) |
| `rating`       | Number   | Required, minimum 1, maximum 5                  |
| `comment`      | String   | Required, trimmed                               |
| `createdAt`    | Date     | Generated automatically                         |
| `updatedAt`    | Date     | Generated automatically                         |


## Entity Relationships

![Add your ERD image here:](ERD.png)

- A **User** lists many **Furniture** items.
- A **User** sends many **ExchangeRequests** and receives many **ExchangeRequests**.
- An **ExchangeRequest** references one requested **Furniture** and one offered **Furniture**.
- A **User** saves many **Favorites**, and each **Favorite** points to one **Furniture**.
- A **User** writes many **Reviews** and receives many **Reviews**.

## API Base URL

Local development:

```text
http://localhost:3000
```

Production:

```text
https://your-deployed-api.com
```

## Endpoints

### Exchanges

| Method   | Endpoint         | Access        | Description                                        |
|----------|------------------|---------------|----------------------------------------------------|
| `GET`    | `/exchanges`     | Authenticated | Get every exchange the user sent or received       |
| `GET`    | `/exchanges/:id` | Authenticated | Get one exchange                                   |
| `POST`   | `/exchanges`     | Authenticated | Create an exchange request                         |
| `PUT`    | `/exchanges/:id` | Authenticated | Accept, reject, or complete an exchange            |
| `DELETE` | `/exchanges/:id` | Authenticated | Delete a request that is not accepted or completed |

### Auth

| Method | Endpoint        | Access        | Description                |
|--------|-----------------|---------------|----------------------------|
| `Post` | `/auth/sign-up` | Public        | Register a user            |
| `POST` | `/auth/sign-in` | Public        | Log in and receive a token |
| `GET`  | `/auth/me`      | Authenticated | Get the dashboard page     |

### Furniture

| Method   | Endpoint               | Access        | Description               |
|----------|------------------------|---------------|---------------------------|
| `GET`    | `/furniture`           | Public        | Get all furniture         |
| `GET`    | `/furniture/:category` | Public        | Get furniture by category |
| `GET`    | `/furniture/:keyword`  | Public        | Get furniture by keyword  |
| `GET`    | `/furniture/:id`       | Public        | Get one furniture         |
| `POST`   | `/furniture`           | Authenticated | Create a furniture        |
| `PUT`    | `/furniture/:id`       | Authenticated | Update a furniture        |
| `DELETE` | `/furniture/:id`       | Authenticated | Delete a furniture        |

### Dashboard

| Method | Endpoint               | Access        | Description                   |
|--------|------------------------|---------------|-------------------------------|
| `GET`  | `/dashboard/stats`     | Authenticated | Get platform statistics       |
| `GET`  | `/dashboard/recent`    | Authenticated | Get recent furniture listings |
| `GET`  | `/dashboard/exchanges` | Authenticated | Get exchange statistics       |

### Favorites

| Method   | Endpoint                  | Access        | Description                       |
|----------|---------------------------|---------------|-----------------------------------|
| `POST`   | `/favorites`              | Authenticated | Add favorite                      |
| `GET`    | `/favorites`              | Authenticated | Get all favorites                 |
| `GET`    | `/favorites/favorite/:id` | Authenticated | Get one favorite                  |
| `GET`    | `/favorites/:userId`      | Authenticated | Get favorites for a specific user |
| `DELETE` | `/favorites/:id`          | Authenticated | Remove favorite                   |

### Reviews

| Method   | Endpoint           | Access        | Description                    |
|----------|--------------------|---------------|--------------------------------|
| `GET`    | `/reviews`         | Public        | Get all reviews                |
| `GET`    | `/reviews/users`   | Authenticated | Get users that reviewed        |
| `GET`    | `/reviews/:userid` | Public        | Get reviews of a specific user |
| `POST`   | `/reviews`         | Authenticated | Add a review                   |
| `PUT`    | `/reviews/:id`     | Authenticated | Update a review                |
| `DELETE` | `/reviews/:id`     | Authenticated | Delete a review                |

## Status Codes

| Status | Meaning in this API                |
| -----: | ---------------------------------- |
|  `200` | Successful request                 |
|  `201` | Resource created                   |
|  `400` | Invalid request                    |
|  `401` | Authentication required or invalid |
|  `403` | Authenticated but not permitted    |
|  `404` | Resource not found                 |
|  `500` | Unexpected server error            |

## Testing

Run tests:

```bash
npm test
```

Tests should use a dedicated test database or an in-memory database.

## Future Enhancements

- Notifications when a request is received, accepted or rejected
- Cancel and reopen an exchange before it is completed
- Chat between the two users instead of sharing a phone number


## Team Members

| Name            | GitHub                                                | Responsibilities                                 |
|-----------------|-------------------------------------------------------|--------------------------------------------------|
| Kawthar Aman    | [GitHub](https://github.com/KawthaarAman)             | Authentication, Dashboard, Favorites and Reviews |
| Maryam Alsubaie | [GitHub](https://github.com/mariamalihassan99-source) | Authentication and Furniture                     |
| Tuqa Ahmed      | [GitHub](https://github.com/Tuqahmed)                 | Authentication and Exchange Management           |


## Credits
