# RAHAT-SETU 360 - Development Guidelines

## Project Overview
RAHAT-SETU 360 is a disaster relief management mobile application with both React Native frontend and Java Spring Boot backend. The system enables efficient disaster response, relief coordination, and resource management.

## Development Guidelines

### Frontend Development (React Native)

#### Core Technologies
- React Native with Expo SDK 52
- TypeScript
- NativeWind v4 (Tailwind CSS)
- React Navigation v7
- React Hook Form v7 + Zod
- Axios for HTTP calls
- AsyncStorage for local storage

#### Development Principles
1. **Component-Based Architecture**
   - Create reusable UI components
   - Maintain consistent styling with NativeWind
   - Implement proper TypeScript interfaces

2. **Navigation Structure**
   - Use React Navigation v7 for app navigation
   - Implement proper stack navigation
   - Add authentication guards

3. **Form Validation**
   - Use React Hook Form v7 with Zod schemas
   - Implement proper TypeScript typing
   - Add client-side validation

4. **API Integration**
   - Use the services layer in `src/services/api.ts`
   - Implement proper error handling
   - Add loading states and progress indicators

5. **State Management**
   - Use React Context API for authentication
   - Implement proper state lifting
   - Add error boundaries

#### Build Order (Priority)
1. Theme and reusable components
2. Navigation and authentication screens
3. Role-based dashboards
4. Disaster screens
5. Relief request screens
6. Inventory and allocation screens
7. Delivery screens
8. Notifications, profile and reports
9. Final testing and UI corrections

### Backend Development (Java Spring Boot)

#### Core Technologies
- Java 21
- Spring Boot 3.3
- Spring Security + JWT Authentication
- Spring Data JPA with Hibernate
- Oracle Database (OCI JDBC 11)
- Maven build system

#### Architecture
1. **Security Module**
   - User, Role entities
   - JWT authentication and authorization
   - Password hashing (BCrypt)

2. **Relief Management Module**
   - Disaster management with location tracking
   - Relief request system with categories and priorities
   - Inventory management with stock levels
   - Resource allocation and delivery tracking

3. **API Design**
   - RESTful endpoints with proper HTTP methods
   - Request/response DTOs
   - Error handling and validation
   - Security constraints

#### Database Schema
- Oracle Database compatible (IDENTITY columns)
- Foreign key constraints and relationships
- Sample data for development
- Proper indexing for performance

### Project Structure Guidelines

#### Frontend Structure
```
src/
├── components/           # Reusable UI components
│   ├── CommonComponents.tsx
│   └── UIComponents.tsx
├── context/              # React contexts
│   └── AuthContext.tsx
├── hooks/                # Custom hooks
├── screens/             # App screens
├── services/            # API services
│   └── api.ts           # Main API service layer
├── navigation/          # Navigation configuration
└── types/               # TypeScript interfaces
```

#### Backend Structure
```
src/main/java/com/rahatsetu/backend/
├── security/            # Authentication and security
│   ├── models/         # User, Role entities
│   ├── jwt/            # JWT utilities
│   ├── service/        # Security services
│   ├── controller/     # Auth endpoints
│   └── repository/     # User repository
├── relief/              # Relief management
│   ├── models/         # All business entities
│   ├── repository/     # JPA repositories
│   ├── service/        # Business logic services
│   └── controller/     # REST API controllers
└── resources/           # Database scripts
    ├── db/             # Schema definition
    └── static/         # Static resources
```

### Design Guidelines

#### Color Scheme
- Primary: Orange
- Secondary: Dark navy
- Background: White and light grey
- Success: Green
- Critical: Red

#### UI Components
- Use reusable components
- Implement proper spacing and layout
- Follow NativeWind conventions
- Ensure accessibility

### Authentication Flow

1. **Login/Register**
   - Email and password authentication
   - Role-based access control
   - JWT token storage in AsyncStorage

2. **Protected Routes**
   - Authentication guard
   - Role-based access control
   - Session management

3. **User Roles**
   - Administrator
   - Relief Coordinator
   - Inventory Manager
   - Volunteer
   - Request User

### API Integration Pattern

The frontend uses a services layer in `src/services/api.ts`:

1. **Authentication Services**
   - Login and register endpoints
   - Token management
   - Session persistence

2. **Data Services**
   - CRUD operations for all entities
   - Proper error handling
   - Loading states

3. **Demo Data Mode**
   - Local demo data for initial development
   - Easy to switch to real backend
   - API separation for future integration

### Development Workflow

1. **Frontend First**
   - Complete frontend implementation
   - Use demo data initially
   - Implement all required screens

2. **Backend Implementation**
   - Create all REST endpoints
   - Implement business logic
   - Add proper error handling

3. **Integration Testing**
   - Test all API calls
   - Verify authentication flow
   - Test role-based access

### Code Quality Standards

1. **TypeScript**
   - Strict type checking
   - Proper interface definitions
   - No implicit any types

2. **Error Handling**
   - Try-catch blocks in services
   - User-friendly error messages
   - Logging for debugging

3. **Testing**
   - Component testing
   - Integration testing
   - API testing

### Important Notes

1. **Frontend Backend Separation**
   - Clear separation between demo data and APIs
   - Easy to replace demo data with real backend
   - Maintainable codebase

2. **Performance**
   - Lazy load screens
   - Optimize API calls
   - Proper caching strategies

3. **Security**
   - Secure token storage
   - HTTPS for production
   - Input validation

4. **Mobile Optimization**
   - Responsive design
   - Touch-friendly interfaces
   - Offline capabilities planning

### Next Steps

1. Complete frontend implementation
2. Implement all backend endpoints
3. Add comprehensive testing
4. Set up CI/CD pipeline
5. Deploy to production

### Troubleshooting

- **TypeScript Errors**: Fix all compilation errors
- **Navigation Issues**: Check stack configuration
- **API Calls**: Verify endpoint URLs
- **Authentication**: Check token storage
- **Database**: Verify connection strings

---

*Follow these guidelines for consistent, high-quality development of RAHAT-SETU 360.*