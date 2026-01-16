# Task Management Frontend

This is a [Next.js](https://nextjs.org) project for Task Management, built with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app) and styled with [TailwindCSS](https://tailwindcss.com).

Frontend communicates with the backend via REST API.

---

## Environment Variables

Create a `.env.local` file in the root folder:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_FRONTEND_PORT=3001
NEXT_PUBLIC_API_URL – the URL where your backend is running

NEXT_PUBLIC_FRONTEND_PORT – optional, for local development

Getting Started
Install dependencies:

bash
Copy code
npm install
# or
yarn
# or
pnpm install
Run the development server:

bash
Copy code
npm run dev
# or
yarn dev
# or
pnpm dev
By default, the app runs on http://localhost:3001 (you can change port with --port if needed).

Available Pages
/login – Login page

/register – Registration page

/tasks – Task management page (protected)

Features:

Add, edit, delete tasks

Task status: OPEN, IN_PROGRESS, DONE

Modal confirmation after adding task

Filter by status

Protected route (redirect to login if not authenticated)

Logout button

Responsive and minimal UI with TailwindCSS

Running with Backend
Make sure your backend is running on the URL defined in .env.local (default: http://localhost:3000)

Frontend will use the token stored in localStorage for authenticated requests

API endpoints used:

Method	Endpoint	Description
POST	/auth/login	Login and get token
POST	/auth/register	Register new user
GET	/tasks	Get all tasks
POST	/tasks	Add a task
PUT	/tasks/:id	Update task status
DELETE	/tasks/:id	Delete task
```
