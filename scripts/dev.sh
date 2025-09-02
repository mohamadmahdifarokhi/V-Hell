#!/bin/bash

# V-Hell Development Setup Script

echo "🔥 Setting up V-Hell development environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your configuration before continuing."
    echo "   Especially update JWT_SECRET and TELEGRAM_BOT_TOKEN"
    read -p "Press Enter to continue after editing .env file..."
fi

# Start MongoDB
echo "🗄️  Starting MongoDB..."
docker-compose up -d mongodb

# Wait for MongoDB to be ready
echo "⏳ Waiting for MongoDB to be ready..."
sleep 10

# Install dependencies
echo "📦 Installing dependencies..."
npm run install:all

# Start development servers
echo "🚀 Starting development servers..."
echo "   Backend: http://localhost:3001"
echo "   Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all services"

# Start both backend and frontend
npm run dev
