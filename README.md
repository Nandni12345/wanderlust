<div>
  <h1>Wanderlust</h1>
  <h2>The Ultimate Travel Blog 🌍✈️ for You </h2>
</div>

![Wanderlust Preview](./preview.png)

<hr>

<div>
  <h2>🚀 Project Vision</h2>
</div>

Wanderlust is a high-performance, full-stack travel blog application built using the MERN stack. It was developed with a focus on:
1. **Seamless User Experience**: An intuitive and responsive UI for discovering and sharing travel stories.
2. **Performance & Scalability**: Optimized with Redis caching to ensure lightning-fast data retrieval.
3. **Security**: Robust authentication using JWT and Google OAuth, with detailed role-based access control.

<hr>

<div>
  <h2>🛠️ Tech Stack</h2>
</div>

- **Frontend**: React, Vite, TailwindCSS
- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)
- **Caching**: Redis
- **Authentication**: Passport.js (Google OAuth & JWT)

<hr>

<div>
  <h2>📋 Database Schemas</h2>
</div>

### 1. User Schema
| Field | Type | Description |
| :--- | :--- | :--- |
| `userName` | String | Unique username (required) |
| `fullName` | String | User's display name |
| `email` | String | Unique email address (required) |
| `password` | String | Hashed password (selected: false) |
| `role` | String | `USER` or `ADMIN` |
| `posts` | Array | References to Post ObjectIds |

### 2. Post Schema
| Field | Type | Description |
| :--- | :--- | :--- |
| `title` | String | Title of the blog post |
| `authorName`| String | Name of the author |
| `imageLink` | String | URL to the cover image |
| `categories`| Array | List of categories (max 3) |
| `description`| String | Detailed content of the post |
| `isFeaturedPost`| Boolean | Whether to highlight on homepage |
| `authorId` | ObjectId | Reference to the User who created it |

<hr>

<div>
  <h2>🔗 API Endpoints</h2>
</div>

### Authentication
- `POST /api/auth/email-password/signup` - Register a new user
- `POST /api/auth/email-password/signin` - Login with credentials
- `GET /api/auth/google` - Initiate Google OAuth
- `POST /api/auth/signout` - Clear session cookies

### Posts
- `GET /api/posts` - Fetch all posts (Cached)
- `GET /api/posts/featured` - Fetch featured posts
- `POST /api/posts` - Create a new post (Auth required)
- `PATCH /api/posts/:id` - Update a post (Author or Admin)
- `DELETE /api/posts/:id` - Remove a post (Author or Admin)

<hr>

<div>
  <h2>🏁 Getting Started</h2>
</div>

### 1. Clone the Repository
```bash
git clone https://github.com/Nandni12345/wanderlust.git
cd wanderlust
```

### 2. Install Dependencies
```bash
npm run installer
```

### 3. Environment Setup
Create `.env` files in both `frontend` and `backend` folders using the provided `.env.sample` files as templates.

### 4. Seed the Database
To populate your local environment with sample travel stories:
```bash
cd backend
npx tsx seed.ts
```

### 5. Run the Application
From the root directory:
```bash
npm start
```
The frontend will be accessible at `http://localhost:5173` and the backend at `http://localhost:8080`.
