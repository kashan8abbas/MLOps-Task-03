# Microservices Full-Stack Application

A minimal, clean, and user-friendly microservices-based full-stack application with React frontend, FastAPI backend, and MySQL database.

## Architecture

- **Frontend Microservice 1**: Data entry form (React + Tailwind CSS) - `frontend/form/`
- **Frontend Microservice 2**: Data list display (React + Tailwind CSS) - `frontend/list/`
- **Frontend Compose**: `frontend/docker-compose.yml`
- **Backend Microservice 1**: Write API (FastAPI) - `backend/write/`
- **Backend Microservice 2**: Read API (FastAPI) - `backend/read/`
- **Backend Compose**: `backend/docker-compose.yml`
- **Database**: MySQL with persistent storage - `database/`
- **Database Compose**: `database/docker-compose.yml`

## Quick Start

1. **Start all services:**
   ```bash
   docker-compose up --build
   ```

2. **Access the applications:**
   - Form: http://localhost:3000
   - List: http://localhost:3001
   - Write API: http://localhost:8001/docs
   - Read API: http://localhost:8002/docs

## Individual Service Management

### Frontend Services
```bash
# Start frontend services
cd frontend
docker-compose up --build

# Stop frontend services
cd frontend
docker-compose down
```

### Backend Services
```bash
# Start backend services
cd backend
docker-compose up --build

# Stop backend services
cd backend
docker-compose down
```

### Database
```bash
# Start database
cd database
docker-compose up --build

# Stop database
cd database
docker-compose down
```

## Environment Variables

Copy the sample environment files and modify as needed:

```bash
cp frontend/form/env.sample frontend/form/.env
cp frontend/list/env.sample frontend/list/.env
cp backend/write/env.sample backend/write/.env
cp backend/read/env.sample backend/read/.env
cp database/env.sample database/.env
```

## Features

- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Form Validation**: Client-side validation with clear error messages
- **Real-time Updates**: Automatic data refresh every 5 seconds
- **Data Persistence**: MySQL database with Docker volumes
- **Hot Reloading**: Development mode with live code updates
- **API Documentation**: Automatic Swagger UI for backend services
- **Health Checks**: Service health monitoring endpoints

## API Endpoints

### Write API (Port 8001)
- `POST /api/entries` - Create new entry
- `GET /health` - Health check

### Read API (Port 8002)
- `GET /api/entries` - Get all entries
- `GET /api/entries/{id}` - Get specific entry
- `GET /health` - Health check

## Development

The application supports hot reloading for both frontend and backend services. Changes to source code will automatically restart the services in development mode.

## Data Persistence

Data is persisted using Docker volumes. The MySQL data will survive container rebuilds and removals.
