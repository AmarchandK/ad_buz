#!/bin/bash

# AdBuz Deployment Script
# This script deploys the AdBuz application to production

set -e

echo "🚀 Starting AdBuz deployment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    print_warning ".env file not found. Creating from template..."
    cp env.production .env
    print_warning "Please update .env file with your production values before continuing."
    exit 1
fi

# Create SSL certificates directory if it doesn't exist
mkdir -p nginx/ssl

# Check if SSL certificates exist
if [ ! -f nginx/ssl/cert.pem ] || [ ! -f nginx/ssl/key.pem ]; then
    print_warning "SSL certificates not found. Generating self-signed certificates..."
    openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
        -keyout nginx/ssl/key.pem \
        -out nginx/ssl/cert.pem \
        -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"
    print_warning "Self-signed certificates generated. For production, use proper SSL certificates."
fi

# Stop existing containers
print_status "Stopping existing containers..."
docker-compose -f docker-compose.prod.yml down

# Build and start services
print_status "Building and starting services..."
docker-compose -f docker-compose.prod.yml up -d --build

# Wait for services to be healthy
print_status "Waiting for services to be healthy..."
sleep 30

# Check if backend is responding
print_status "Checking backend health..."
if curl -f http://localhost/api/health > /dev/null 2>&1; then
    print_status "✅ Backend is healthy"
else
    print_error "❌ Backend health check failed"
    print_status "Checking logs..."
    docker-compose -f docker-compose.prod.yml logs backend
    exit 1
fi

# Run database migrations
print_status "Running database migrations..."
docker-compose -f docker-compose.prod.yml exec backend npm run migration:run

print_status "🎉 Deployment completed successfully!"
print_status "Your AdBuz application is now running at:"
print_status "  - API: https://localhost/api"
print_status "  - API Docs: https://localhost/api/docs"
print_status "  - Health Check: https://localhost/health"

print_warning "Remember to:"
print_warning "  1. Update DNS records to point to your server"
print_warning "  2. Replace self-signed SSL certificates with proper ones"
print_warning "  3. Configure firewall rules"
print_warning "  4. Set up monitoring and logging"
print_warning "  5. Configure backup strategies"
