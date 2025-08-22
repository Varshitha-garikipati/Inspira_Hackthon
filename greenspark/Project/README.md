# GreenSpark - Agricultural Technology Platform

A comprehensive platform connecting farmers, investors, and agricultural experts with modern technology solutions.

## 🚀 Features

- **User Authentication & Authorization**
  - Secure user registration and login
  - Role-based access control (Farmer, Investor, Expert, Admin)
  - JWT token-based authentication
  - Password hashing with bcrypt

- **Crop Management**
  - Comprehensive crop database
  - Growing season information
  - Pest and disease management
  - Soil and climate requirements

- **Investment Platform**
  - Agricultural project funding
  - Investment tracking
  - Risk assessment
  - Milestone management

- **AI Integration**
  - OpenAI GPT integration for agricultural advice
  - Smart crop recommendations
  - Weather-based insights

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT, bcrypt
- **Security**: Helmet, Rate Limiting, CORS
- **Frontend**: HTML5, Tailwind CSS, JavaScript
- **AI**: OpenAI GPT-3.5 Turbo

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- OpenAI API key

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
cd Project
npm install
```

### 2. Environment Configuration

Copy `config.env.example` to `config.env` and update the values:

```bash
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/greenspark

# JWT Secret (generate a strong random string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key_here

# Server Configuration
PORT=3000
NODE_ENV=development
```

### 3. Database Setup

#### Local MongoDB
```bash
# Install MongoDB locally
# Start MongoDB service
mongod

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string and update `MONGODB_URI`

### 4. Start the Application

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The application will be available at `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Crops
- `GET /api/crops` - Get all crops
- `GET /api/crops/:id` - Get specific crop
- `POST /api/crops` - Create new crop (Admin/Expert)
- `PUT /api/crops/:id` - Update crop (Owner/Admin)
- `DELETE /api/crops/:id` - Delete crop (Owner/Admin)

### Investments
- `GET /api/investments` - Get all investments
- `GET /api/investments/:id` - Get specific investment
- `POST /api/investments` - Create investment (Farmer/Admin)
- `PUT /api/investments/:id` - Update investment (Owner/Admin)
- `POST /api/investments/:id/invest` - Invest in project

### AI Chat
- `POST /api/chat` - AI-powered agricultural advice

## 🗄️ Database Models

### User Model
- Personal information (name, email, phone)
- Role-based permissions
- Authentication details
- Preferences and settings

### Crop Model
- Crop information and characteristics
- Growing requirements
- Pest and disease data
- Market information

### Investment Model
- Project details and funding goals
- Investment tracking
- Milestone management
- Investor relationships

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: API request throttling
- **CORS Protection**: Cross-origin request security
- **Input Validation**: Request data sanitization
- **Role-based Access**: Granular permission control

## 🚀 Deployment

### 1. Production Environment Variables

```bash
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/greenspark
JWT_SECRET=your_production_jwt_secret
OPENAI_API_KEY=your_openai_api_key
```

### 2. Hosting Platforms

#### Heroku
```bash
# Install Heroku CLI
heroku create greenspark-app
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
git push heroku main
```

#### Railway
```bash
# Connect your GitHub repository
# Set environment variables in Railway dashboard
# Deploy automatically on push
```

#### DigitalOcean App Platform
```bash
# Connect your GitHub repository
# Configure environment variables
# Set build command: npm install
# Set run command: npm start
```

#### Vercel
```bash
# Install Vercel CLI
vercel --prod
# Configure environment variables in Vercel dashboard
```

### 3. MongoDB Atlas Setup

1. **Create Cluster**
   - Choose cloud provider and region
   - Select cluster tier (M0 for free tier)

2. **Database Access**
   - Create database user with read/write permissions
   - Use strong password

3. **Network Access**
   - Add IP address (0.0.0.0/0 for all IPs in production)
   - Or specific IP addresses for security

4. **Connection String**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/greenspark
   ```

## 📱 Frontend Integration

The HTML files are updated to work with the API:

- **Login**: `login.html` - User authentication
- **Signup**: `signup.html` - User registration
- **Dashboard**: `dashboard.html` - Main application interface

### JavaScript API Calls

```javascript
// Example: Login
const response = await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});

// Example: Get crops
const crops = await fetch('/api/crops').then(res => res.json());
```

## 🔧 Development

### Project Structure
```
Project/
├── models/          # Database models
├── controllers/     # Business logic
├── routes/          # API endpoints
├── middleware/      # Authentication & validation
├── config/          # Database configuration
├── public/          # Static files
├── server.js        # Main server file
├── package.json     # Dependencies
└── config.env       # Environment variables
```

### Adding New Features

1. **Create Model**: Define database schema
2. **Create Controller**: Implement business logic
3. **Create Routes**: Define API endpoints
4. **Update Frontend**: Add UI components

### Testing

```bash
# Test API endpoints
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Test User","email":"test@example.com","password":"password123","confirmPassword":"password123","role":"farmer"}'
```

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify connection string
   - Check network access (for Atlas)

2. **JWT Token Issues**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Ensure proper Authorization header

3. **CORS Errors**
   - Verify CORS configuration
   - Check allowed origins
   - Ensure credentials are properly set

### Logs

```bash
# View application logs
npm run dev

# Check MongoDB logs
tail -f /var/log/mongodb/mongod.log
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**GreenSpark** - Empowering Agriculture Through Technology 🌱
