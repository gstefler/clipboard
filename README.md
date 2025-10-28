# 📋 Shared Clipboard

A modern, real-time shared clipboard web application built with Node.js, Express, and Socket.IO. Share text across multiple devices instantly with a beautiful, responsive interface.

## ✨ Features

- 🔄 **Real-time synchronization** - Changes sync instantly across all connected devices
- 🎨 **Modern UI** - Beautiful dark theme with smooth animations
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🚀 **Live Status** - See connection status and active users in real-time
- 📊 **Character Counter** - Track your text length
- 🐳 **Docker Ready** - Easy deployment with Docker and Docker Compose
- ⌨️ **Keyboard Shortcuts** - Ctrl/Cmd + K to clear

## 🚀 Quick Start

### Option 1: Docker (Recommended)

```bash
# Using Docker Compose
docker-compose up -d

# Or using Docker directly
docker build -t shared-clipboard .
docker run -p 3000:3000 shared-clipboard
```

Access the application at `http://localhost:3000`

### Option 2: Local Development

```bash
# Install dependencies
npm install

# Start the server
npm start

# Or for development with auto-reload
npm run dev
```

Access the application at `http://localhost:3000`

## 📦 Project Structure

```
clipboard/
├── server.js              # Express & Socket.IO server
├── public/
│   ├── index.html        # Main HTML page
│   ├── styles.css        # Modern CSS styling
│   └── app.js            # Client-side JavaScript
├── package.json          # Dependencies
├── Dockerfile            # Docker configuration
├── docker-compose.yml    # Docker Compose setup
└── README.md            # This file
```

## 🛠️ Technologies Used

- **Backend**: Node.js, Express
- **Real-time**: Socket.IO
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Deployment**: Docker

## 🔧 Configuration

### Environment Variables

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment (production/development)

### Custom Port

```bash
# Local
PORT=8080 npm start

# Docker
docker run -p 8080:8080 -e PORT=8080 shared-clipboard
```

## 🐳 Docker Deployment

### Build and Run

```bash
# Build the image
docker build -t shared-clipboard .

# Run the container
docker run -d -p 3000:3000 --name clipboard shared-clipboard

# View logs
docker logs clipboard

# Stop the container
docker stop clipboard
```

### Docker Compose

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild and restart
docker-compose up -d --build
```

## 🌐 Production Deployment

For production deployment, consider:

1. **Reverse Proxy**: Use Nginx or Traefik
2. **SSL/TLS**: Enable HTTPS with Let's Encrypt
3. **Environment**: Set `NODE_ENV=production`
4. **Persistence**: Add volume for data if needed
5. **Scaling**: Use Redis for Socket.IO adapter for multiple instances

### Example Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 🎯 Usage

1. Open the application in your browser
2. Type or paste text in the text area
3. Text automatically syncs to all connected devices
4. Use the "Copy to Clipboard" button to copy text
5. Use the "Clear" button to clear all text
6. Keyboard shortcut: `Ctrl/Cmd + K` to clear

## 🔒 Security Notes

This is a simple shared clipboard application. For production use, consider:

- Adding authentication
- Implementing rate limiting
- Adding input sanitization
- Using HTTPS
- Implementing access control
- Adding data encryption

## 📝 License

MIT License - feel free to use this project for any purpose.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 🆘 Support

If you encounter any issues:

1. Check if Node.js is installed: `node --version`
2. Verify dependencies are installed: `npm install`
3. Check if port 3000 is available
4. Review Docker logs: `docker logs clipboard`

---

Made with ❤️ using Node.js and Socket.IO
