# Fullstack Template

A full-stack application template with Go backend and React frontend, both containerized with Docker. Perfect starting point for building modern web applications.

## 🏗️ Architecture

- **Backend**: Go with Gorilla Mux router
- **Frontend**: React with TypeScript and Vite
- **Containerization**: Docker and Docker Compose
- **Reverse Proxy**: Nginx (production)

## 📁 Project Structure

```
fullstack-template/
├── backend/                 # Go backend service
│   ├── main.go             # Main application file
│   ├── go.mod              # Go module definition
│   ├── go.sum              # Go dependencies
│   └── Dockerfile          # Backend Docker configuration
├── frontend/               # React frontend application
│   ├── src/                # Source code
│   │   ├── App.tsx         # Main React component
│   │   ├── App.css         # Application styles
│   │   ├── main.tsx        # React entry point
│   │   └── index.css       # Global styles
│   ├── public/             # Static assets
│   ├── package.json        # Node.js dependencies
│   ├── vite.config.ts      # Vite configuration
│   ├── tsconfig.json       # TypeScript configuration
│   ├── Dockerfile          # Production frontend Docker config
│   ├── Dockerfile.dev      # Development frontend Docker config
│   └── nginx.conf          # Nginx configuration
├── docker-compose.yml      # Development environment
├── docker-compose.prod.yml # Production environment
├── .env.example            # Environment variables template
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Git (for cloning)

### Development Setup

1. **Clone and setup the project:**
   ```bash
   git clone <your-repo-url>
   cd fullstack-template
   cp .env.example .env
   ```

2. **Start the development environment:**
   ```bash
   docker-compose up --build
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Health check: http://localhost:8080/api/health

### Production Setup

1. **Build and run production containers:**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build -d
   ```

2. **Stop the production environment:**
   ```bash
   docker-compose -f docker-compose.prod.yml down
   ```

## 🛠️ Development

### Backend Development

The Go backend provides:
- RESTful API endpoints
- CORS configuration for frontend integration
- Health check endpoint
- JSON response handling

**Key endpoints:**
- `GET /api/health` - Service health status
- `GET /api/hello` - Test endpoint

### Frontend Development

The React frontend features:
- TypeScript support
- Modern React with hooks
- Axios for API communication
- Responsive design with CSS
- Hot reloading in development

### Docker Configuration

**Development:**
- Frontend runs with Vite dev server for hot reloading
- Backend rebuilds on code changes
- Volume mounting for live code updates

**Production:**
- Frontend built and served via Nginx
- Optimized multi-stage builds
- Health checks and restart policies

## 📝 API Documentation

### Health Check
```http
GET /api/health
```

Response:
```json
{
  "status": "healthy",
  "service": "fullstack-template-backend",
  "version": "1.0.0"
}
```

### Hello Endpoint
```http
GET /api/hello
```

Response:
```json
{
  "message": "Hello from Go backend!",
  "status": "success"
}
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and modify as needed:

- `PORT`: Backend server port (default: 8080)
- `VITE_API_BASE_URL`: Frontend API base URL
- `COMPOSE_PROJECT_NAME`: Docker Compose project name

### Customization

1. **Add new API endpoints**: Edit `backend/main.go`
2. **Add new React components**: Create files in `frontend/src/`
3. **Modify styling**: Edit CSS files in `frontend/src/`
4. **Update dependencies**: Modify `go.mod` or `package.json`

## 🐳 Docker Commands

```bash
# Development
docker-compose up --build          # Start with rebuild
docker-compose up -d               # Start in background
docker-compose down                # Stop and remove containers
docker-compose logs -f             # Follow logs

# Production
docker-compose -f docker-compose.prod.yml up -d --build
docker-compose -f docker-compose.prod.yml down

# Individual services
docker-compose up backend          # Start only backend
docker-compose up frontend         # Start only frontend
```

## 🧪 Testing

### Backend Testing
```bash
# Test API endpoints
curl http://localhost:8080/api/health
curl http://localhost:8080/api/hello
```

### Frontend Testing
```bash
# Access the React application
open http://localhost:3000
```

## 🚀 Deployment

This template is ready for deployment to:
- Docker Swarm
- Kubernetes
- Cloud platforms (AWS, GCP, Azure)
- VPS with Docker

For production deployment:
1. Use `docker-compose.prod.yml`
2. Configure environment variables
3. Set up reverse proxy (if needed)
4. Configure SSL certificates
5. Set up monitoring and logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Port conflicts**: Change ports in docker-compose.yml
2. **Permission issues**: Check Docker permissions
3. **Build failures**: Clear Docker cache with `docker system prune`
4. **API connection issues**: Verify backend is running and accessible

### Logs

```bash
# View all logs
docker-compose logs

# View specific service logs
docker-compose logs backend
docker-compose logs frontend

# Follow logs in real-time
docker-compose logs -f
```

