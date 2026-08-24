# RetailIQ AI – AI-Powered Retail Intelligence Platform

RetailIQ AI is a full-stack retail intelligence platform designed to help businesses manage product, sales, store, and financial data through a centralized dashboard. It combines structured business analytics with Google's Gemini LLM to generate AI-powered business insights and recommendations.

## 🚀 Features

### 🔐 Authentication

* User registration and login
* JWT-based authentication
* Secure password hashing using BCrypt
* Protected API endpoints

### 🏪 Store Management

* Create stores
* View stores
* Update store information
* Delete stores

### 📦 Product Catalog

* Add products
* Edit products
* Delete products
* Manage product details such as SKU, category, brand, pricing, barcode, and description
* Store-specific product management

### 📊 Sales & Transaction Management

* Add and manage sales transactions
* View sales records
* Upload sales data through CSV files
* Analyze sales performance

> **Note:** The current inventory module focuses on sales/transaction records and product catalog management. It does not perform real-time warehouse stock management.

### 💰 Financial Analytics

* Upload financial CSV data
* Analyze financial records
* Track revenue and expenses
* View financial performance through dashboards

### 📈 Analytics Dashboard

* Revenue metrics
* Sales trends
* Product performance
* Financial metrics
* Interactive charts and visualizations

### 🤖 AI Business Advisor

RetailIQ AI integrates Google's Gemini Large Language Model to analyze structured retail business data and generate actionable insights.

The AI advisor can provide:

* Business performance insights
* Sales observations
* Product-related recommendations
* Financial observations
* Actionable business suggestions

---

# 🏗️ System Architecture

```text
                         USER
                           │
                           ▼
                  ┌─────────────────┐
                  │  React Frontend │
                  │  TypeScript     │
                  └────────┬────────┘
                           │
                           ▼
                    Axios HTTP Client
                           │
                     JSON Request
                           │
                           ▼
                  ┌─────────────────┐
                  │ FastAPI Backend │
                  └────────┬────────┘
                           │
                           ▼
                       API Router
                           │
                           ▼
                     Service Layer
                           │
                           ▼
                   Repository Layer
                           │
                           ▼
                   SQLAlchemy ORM
                           │
                           ▼
                  PostgreSQL Database
                           │
                           ▼
                    Query Result
                           │
                           ▼
                     JSON Response
                           │
                           ▼
                       Axios
                           │
                           ▼
                  React / React Query
                           │
                           ▼
                          UI
```

---

# 🔄 Request Lifecycle

A typical request in RetailIQ AI follows this architecture:

```text
React Component
      │
      ▼
Custom React Hook
      │
      ▼
Axios
      │
      ▼
FastAPI Router
      │
      ▼
Service Layer
      │
      ▼
Repository Layer
      │
      ▼
SQLAlchemy
      │
      ▼
PostgreSQL
      │
      ▼
SQLAlchemy Result
      │
      ▼
Repository
      │
      ▼
Service
      │
      ▼
FastAPI Router
      │
      ▼
JSON Response
      │
      ▼
Axios
      │
      ▼
React Query / React State
      │
      ▼
UI Update
```

This layered architecture keeps API handling, business logic, database operations, and frontend communication separated.

---

# 🔐 Authentication Workflow

```text
User
 │
 ├── Register
 │      │
 │      ▼
 │   FastAPI
 │      │
 │      ▼
 │   Validate Input
 │      │
 │      ▼
 │   Hash Password
 │      │
 │      ▼
 │   PostgreSQL
 │
 └── Login
        │
        ▼
     FastAPI
        │
        ▼
   Verify Password
        │
        ▼
    Generate JWT
        │
        ▼
    Return Token
        │
        ▼
      React
        │
        ▼
 localStorage
        │
        ▼
Axios Authorization Header
        │
        ▼
Protected FastAPI Endpoints
```

The frontend sends the JWT as a Bearer token:

```text
Authorization: Bearer <access_token>
```

---

# 📦 Product Workflow

```text
User
 │
 ▼
Product Form
 │
 ▼
React
 │
 ▼
Axios POST Request
 │
 ▼
FastAPI Router
 │
 ▼
Product Service
 │
 ▼
Product Repository
 │
 ▼
SQLAlchemy
 │
 ▼
PostgreSQL
 │
 ▼
Product Created
 │
 ▼
JSON Response
 │
 ▼
React Query
 │
 ▼
Product List Updated
```

The same layered flow is used for updating and deleting products.

---

# 📊 Sales CSV Workflow

```text
Sales CSV
    │
    ▼
React Upload
    │
    ▼
FastAPI
    │
    ▼
CSV Processing
    │
    ▼
Pandas
    │
    ▼
Data Validation
    │
    ▼
Database Operations
    │
    ▼
SQLAlchemy
    │
    ▼
PostgreSQL
    │
    ▼
Sales Records
    │
    ▼
Analytics Dashboard
```

---

# 💰 Financial CSV Workflow

```text
Financial CSV
      │
      ▼
Frontend Upload
      │
      ▼
FastAPI
      │
      ▼
Pandas
      │
      ▼
Validation & Processing
      │
      ▼
PostgreSQL
      │
      ▼
Financial Analytics
      │
      ▼
Dashboard
```

---

# 🤖 AI Advisor Workflow

The AI component operates on structured retail information rather than a RAG/document-retrieval pipeline.

```text
                  PostgreSQL
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
       Products      Sales     Financial Data
          │           │           │
          └───────────┼───────────┘
                      ▼
               Business Metrics
                      │
                      ▼
                Prompt Creation
                      │
                      ▼
             Google Gemini API
                      │
                      ▼
             AI Business Insights
                      │
                      ▼
               React Dashboard
```

Gemini is used as the reasoning/generation layer. The application provides structured business information as context and asks the model to generate useful retail recommendations.

---

# 🧠 How the AI Component Works

The basic AI flow is:

```text
Structured Retail Data
        │
        ▼
Business Context
        │
        ▼
Prompt
        │
        ▼
Gemini LLM
        │
        ▼
Generated Analysis
        │
        ▼
Business Recommendation
```

RetailIQ AI therefore uses an **LLM-based AI approach**, rather than RAG.

---

# 🗄️ Database Architecture

PostgreSQL is used as the primary relational database.

The application stores structured business information such as:

```text
Users
Stores
Products
Sales / Transactions
Financial Records
```

Relationships between entities are handled using primary keys and foreign keys.

Conceptually:

```text
User
 │
 │ owns
 ▼
Store
 │
 ├──────────────► Products
 │
 ├──────────────► Sales / Transactions
 │
 └──────────────► Financial Records
```

The exact relationships depend on the implemented database models.

---

# 🧩 Why These Technologies?

| Technology           | Purpose                              |
| -------------------- | ------------------------------------ |
| **React**            | Builds the interactive frontend      |
| **TypeScript**       | Provides static type checking        |
| **Tailwind CSS**     | Frontend styling                     |
| **React Router**     | Client-side navigation               |
| **React Query**      | Server-state and API data management |
| **Axios**            | HTTP communication with FastAPI      |
| **FastAPI**          | Python REST API backend              |
| **Pydantic**         | Request/response validation          |
| **SQLAlchemy**       | ORM for database operations          |
| **PostgreSQL**       | Relational data storage              |
| **Alembic**          | Database migrations                  |
| **JWT**              | Authentication                       |
| **Passlib / BCrypt** | Password hashing                     |
| **Pandas**           | CSV data processing                  |
| **OpenPyXL**         | Spreadsheet processing               |
| **Gemini**           | AI-powered business analysis         |
| **Docker**           | Containerized local development      |
| **Vercel**           | Frontend deployment                  |
| **Render**           | Backend and PostgreSQL deployment    |

---

# 📂 Project Structure

```text
RetailIQ-AI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   └── ...
│   │
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── database/
│   │   └── ...
│   │
│   ├── alembic/
│   ├── requirements.txt
│   └── ...
│
├── docker-compose.yml
└── README.md
```

---

# 🔌 API Architecture

The backend exposes RESTful API endpoints through FastAPI routers.

Typical operations include:

```text
POST    /auth/register
POST    /auth/login

GET     /stores
POST    /stores
PUT     /stores/{id}
DELETE  /stores/{id}

GET     /products
POST    /products
PUT     /products/{id}
DELETE  /products/{id}

GET     /transactions
POST    /transactions
DELETE  /transactions/{id}

POST    /sales/upload
POST    /financial/upload

GET     /analytics/...
```

> Endpoint names may vary based on the final implementation.

---

# 📈 Frontend Data Flow

React Query is used to manage server-side data.

```text
React Component
       │
       ▼
Custom Hook
       │
       ▼
React Query
       │
       ▼
Axios
       │
       ▼
FastAPI
       │
       ▼
JSON Response
       │
       ▼
React Query Cache
       │
       ▼
Component
       │
       ▼
UI
```

For example, after creating a product:

```text
Create Product
      │
      ▼
POST API
      │
      ▼
Database
      │
      ▼
Success
      │
      ▼
Invalidate Products Query
      │
      ▼
Fetch Updated Products
      │
      ▼
UI Updates
```

---

# 🐳 Docker

Docker is used for local development, particularly for running PostgreSQL and pgAdmin in containers.

Conceptually:

```text
Docker
 │
 ├── PostgreSQL Container
 │
 └── pgAdmin Container
```

This allows the development database environment to be reproduced without requiring PostgreSQL to be installed directly on the host machine.

---

# ☁️ Deployment Architecture

```text
                    GitHub
                      │
          ┌───────────┴───────────┐
          │                       │
          ▼                       ▼
       Vercel                   Render
          │                       │
          ▼                       ├── FastAPI Backend
   React Frontend                 │
                                  └── PostgreSQL
                                        │
                                        ▼
                                  Retail Data
                                        │
                                        ▼
                                  Gemini API
```

The frontend communicates with the deployed FastAPI backend using the configured API base URL.

---

# ⚙️ Local Development

## Backend

Create and activate a Python virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run FastAPI:

```bash
uvicorn app.main:app --reload
```

---

## Frontend

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

# 🔑 Environment Variables

### Backend

```env
DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

### Frontend

```env
VITE_API_BASE_URL=your_backend_url
```

Never commit real credentials, API keys, database passwords, or secret keys to GitHub.

---

# 🧪 Development & Testing

The application can be tested locally by running:

```text
Frontend
    │
    ▼
FastAPI
    │
    ▼
Docker PostgreSQL
```

The deployed configuration uses:

```text
Vercel
    │
    ▼
Render FastAPI
    │
    ▼
Render PostgreSQL
```

---

# 🚀 Future Enhancements

Potential future improvements include:

* Real-time inventory/stock management
* Demand forecasting
* Low-stock alerts
* Sales forecasting
* Customer analytics
* Role-based access control
* Automated business reports
* Advanced AI forecasting
* Multi-store comparative analytics

---

# 🎯 Project Highlights

RetailIQ AI demonstrates practical experience with:

* Full-stack application development
* REST API design
* Layered backend architecture
* Relational database design
* Authentication and authorization
* CSV data processing
* Interactive data visualization
* LLM integration
* Docker-based development
* Cloud deployment

---

# 📌 Project Status

**Version:** 1.0.0

**Status:** Deployed

RetailIQ AI is a portfolio project demonstrating the integration of modern web technologies, relational databases, cloud deployment, and LLM-powered business intelligence into a single retail application.

---

# 👨‍💻 Author

**Sathvik Immadi**

Computer Science & Engineering (AI & ML)
