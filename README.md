# Executive Two-Column Personal Portfolio Website

A fully functional, responsive, and high-contrast corporate personal portfolio built with **React.js**, **Node.js / Express.js**, and **Supabase (PostgreSQL)**.

---

## 🌟 1. Project Overview

This portfolio adopts **The Executive Two-Column** design system (a 30/70 split layout):
* **Left Sidebar (30%)**: Features a deep solid navy background (`#0F172A`), high-contrast white text, contact details, core skills badges, education credentials, and a prominent "Download CV" action button.
* **Right Column (70%)**: Features a crisp clean white background (`#FFFFFF`), high-legibility typography (`Open Sans` / `Roboto`), housing the professional summary, experience timeline, key projects showcase, categorized skills matrix, and interactive contact form.

### Highlighted Projects Included:
1. **Serverless Function Execution Engine**: Isolated sandbox execution platform with sub-50ms cold starts, Docker container pooling, and gRPC/Redis task queues.
2. **Foreign Object Detection on Railway Tracks using LiDAR & ML**: Real-time 3D spatial perception system utilizing point-cloud spatial filtering, YOLO 3D CNNs, and ROS 2 hardware telemetry.
3. **Distributed State Synchronization & Supabase Engine**: Enterprise React/Express middleware syncing offline state changes to Supabase PostgreSQL.

---

## 🏗️ 2. Architecture & Workflow

```mermaid
graph TD
    A[React.js Frontend UI - Port 5173] -->|POST /api/contact Payload| B[Node.js / Express Backend - Port 5000]
    B -->|express-validator| C{Validation Pass?}
    C -->|No| D[Return 400 Bad Request JSON]
    C -->|Yes| E[Supabase JS Client]
    E -->|Async SQL Insert| F[(Supabase PostgreSQL Database)]
    F -->|Row Inserted| E
    E -->|Status 200 OK| A
    A -->|Display Success/Error Toast| G[User Notification UI]
```

1. **Client (React UI)**: Handles user interaction, smooth section navigation, resume PDF downloading, and contact form validation. When submitted, it dispatches an asynchronous `POST` request to `/api/contact`.
2. **Server (Node.js / Express)**: Sanitizes and validates inputs (`express-validator`), applies security headers (`helmet`), and manages CORS middleware.
3. **Database (Supabase PostgreSQL)**: Stores contact form submissions in a persistent `contacts` table with timestamping and Row Level Security (RLS).

---

## 🗄️ 3. Supabase Setup (SQL Script)

To configure your database backend, navigate to your [Supabase Dashboard](https://supabase.com/dashboard) -> **SQL Editor** and run the following SQL query:

```sql
-- 1. Create contacts table for portfolio form submissions
CREATE TABLE IF NOT EXISTS public.contacts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(150) DEFAULT 'Portfolio Contact Form Submission',
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS policy allowing anonymous inserts from portfolio backend
CREATE POLICY "Allow public insert to contacts table"
ON public.contacts
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- 4. Create policy restricting select queries to service role / authenticated admins only
CREATE POLICY "Allow select for authenticated admins only"
ON public.contacts
FOR SELECT
TO authenticated
USING (true);
```

---

## 🔑 4. Environment Variables (.env.example)

Create a `.env` file in the `server/` directory:

```env
# Server Configuration
PORT=5000
CLIENT_ORIGIN=http://localhost:5173

# Supabase Credentials (PostgreSQL Database)
# Found under Supabase Dashboard -> Project Settings -> API
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
```

---

## 🚀 5. Startup Commands & Local Execution

### Prerequisites
* **Node.js**: v18.0.0 or higher
* **npm**: v9.0.0 or higher

### Step 1: Install Server Dependencies & Start Backend
```bash
cd server
npm install
npm run dev
```
* The Express server will launch on `http://localhost:5000`.

### Step 2: Install Client Dependencies & Start Frontend
In a new terminal window:
```bash
cd client
npm install
npm run dev
```
* The React client will launch on `http://localhost:5173`.

---

## 🛡️ 6. API Endpoint Specification

### `POST /api/contact`
* **Request Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "System Architecture Inquiry",
  "message": "We would like to discuss a project..."
}
```
* **Success Response (200 OK)**:
```json
{
  "success": true,
  "message": "Thank you for your message! I will get back to you shortly.",
  "data": { "id": "uuid-v4", "name": "Jane Doe", "email": "jane@example.com" }
}
```
* **Validation Error Response (400 Bad Request)**:
```json
{
  "success": false,
  "message": "Validation failed. Please check your form input.",
  "errors": [{ "field": "email", "message": "Please provide a valid email address" }]
}
```
