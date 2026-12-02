# RAHAT-SETU 360 Disaster Relief Management System

## Overview

A comprehensive disaster relief management mobile application with both React Native frontend and Java Spring Boot backend. The system enables efficient disaster response, relief coordination, and resource management for emergency situations.

## Project Structure

```
/mobile
  ├── src/
  │   ├── components/           # Reusable UI components
  │   ├── context/              # React contexts (Auth, etc.)
  │   ├── hooks/                # Custom hooks
  │   ├── screens/             # App screens
  │   ├── services/            # API services and utilities
  │   ├── navigation/          # Navigation configuration
  │   └── types/               # TypeScript type definitions
  │
  ├── package.json
  │
  └── app.json (Expo config)

/backend
  ├── src/
  │   ├── main/
  │   │   ├── java/
  │   │   │   ├── com/
  │   │   │   │   ├── rahatsetu/
  │   │   │   │   │   ├── backend/
  │   │   │   │   │   │   ├── security/      # Authentication & security
  │   │   │   │   │   │   └── relief/      # Relief management modules
  │   │   │   │   │   │       ├── models/     # Database entities
  │   │   │   │   │   │       ├── repository/ # JPA repositories
  │   │   │   │   │   │       ├── service/    # Business logic services
  │   │   │   │   │   │       └── controller/ # REST API controllers
  │   │   │   │   │   └── resources/     # Database scripts
  │   │   │   └── resources/
  │   │   │       ├── db/           # Database schema
  │   │   │       └── static/       # Static resources
  │   │
  │   └── pom.xml              # Maven configuration
  │
  │
  │
  └── target/                  # Build output (generated)
```

## Technology Stack

### Frontend (Mobile)
- **React Native with Expo SDK 52**
- **TypeScript**
- **NativeWind v4** (Tailwind CSS for React Native)
- **React Navigation v7**
- **React Hook Form v7** & **Zod** (Form validation)
- **Axios** (HTTP client)
- **AsyncStorage** (Local storage)

### Backend (Java)
- **Java 21**
- **Spring Boot 3.3**
- **Spring Security** + **JWT Authentication**
- **Spring Data JPA** with **Hibernate**
- **Oracle Database** (OCI JDBC 11)
- **Maven** build system

## Core Features

### Authentication & Authorization
- User registration and login with JWT tokens
- Role-based access control (5 roles)
- Token storage and management via AsyncStorage
- Protected routes and authentication guards

### Disaster Management
- View and manage disaster incidents
- Disaster details with location and severity
- Real-time disaster status tracking
- Geographic coordinate support

### Relief Requests
- Create new relief requests
- View request status and history
- Request filtering by requester and disaster
- Request updates and status management

### Inventory Management
- Track relief supplies and equipment
- Low-stock alerts and threshold management
- Item categorization and location tracking
- Stock level updates and monitoring

### Resource Allocation
- Allocate resources to relief requests
- Track allocation status and quantities
- Filter allocations by request, item, or status
- Allocation management and updates

### Delivery Management
- Track delivery status and progress
- Assign deliveries to volunteers
- Update delivery status with proof of delivery
- Delivery tracking and monitoring

## Application Roles

1. **Administrator** (`ADMINMIN`)
   - Full system access
   - User management
   - System configuration

2. **Relief Coordinator** (`COORDINATOR`)
   - Disaster and request management
   - Resource allocation oversight
   - Delivery coordination

3. **Inventory Manager** (`INVENTORY`)
   - Inventory management
   - Stock level monitoring
   - Item allocation requests

4. **Volunteer** (`VOLUNTEER`)
   - Delivery assignments
   - Status updates
   - Field operations

5. **Request User** (`USER`)
   - Submit relief requests
   - Track request status
   - Receive updates

## Screens Implemented

### Authentication
- **Splash Screen** - App branding and loading
- **Login Screen** - User authentication
- **Registration Screen** - New user registration

### Common
- **Dashboard** - Role-based home screen
- **Profile** - User information and settings
- **Notifications** - System alerts and updates

### Disaster
- **Disaster List** - View all active disasters
- **Disaster Details** - Complete disaster information

### Relief Requests
- **Create Request** - Submit new relief requests
- **My Requests** - User request history
- **Request Details** - Request information
- **Request Status** - Real-time status tracking

### Inventory
- **Inventory List** - View all items
- **Item Details** - Item information
- **Add Inventory Item** - New item registration

### Allocation
- **Resource Allocation** - Allocate items to requests
- **Allocation Details** - Allocation information

### Delivery
- **Delivery List** - View all deliveries
- **Delivery Details** - Delivery information
- **Update Delivery Status** - Status management

## API Endpoints

### Authentication
```
POST /api/auth/login
POST /api/auth/register
GET /api/current-user
GET /api/current-user-role
```

### Disaster Management
```
GET /api/disasters
GET /api/disasters/{id}
POST /api/disasters
PUT /api/disasters/{id}
DELETE /api/disasters/{id}
GET /api/disasters/active
```

### Relief Requests
```
GET /api/relief-requests
GET /api/relief-requests/{id}
POST /api/relief-requests
PUT /api/relief-requests/{id}/status
DELETE /api/relief-requests/{id}
GET /api/relief-requests/status/{status}
GET /api/relief-requests/requester/{requesterId}
GET /api/relief-requests/disaster/{disasterId}
```

### Inventory
```
GET /api/inventory
GET /api/inventory/{id}
POST /api/inventory
PUT /api/inventory/{id}
DELETE /api/inventory/{id}
GET /api/inventory/category/{category}
GET /api/inventory/location/{location}
GET /api/inventory/low-stock
```

### Allocation
```
GET /api/allocations
GET /api/allocations/{id}
POST /api/allocations
PUT /api/allocations/{id}/status
DELETE /api/allocations/{id}
GET /api/allocations/request/{requestId}
GET /api/allocations/item/{itemId}
GET /api/allocations/status/{status}
```

### Delivery
```
GET /api/deliveries
GET /api/deliveries/{id}
POST /api/deliveries
PUT /api/deliveries/{id}/status
DELETE /api/deliveries/{id}
GET /api/deliveries/volunteer/{volunteerId}
GET /api/deliveries/status/{status}
```

## Database Schema

### Tables
- **Users** - User accounts and authentication
- **Roles** - User roles and permissions
- **User_Roles** - Role assignments
- **Disaster_Types** - Disaster classification
- **Severity_Levels** - Severity ratings
- **Disasters** - Active disaster incidents
- **Request_Categories** - Request categorization
- **Request_Priorities** - Request priority levels
- **Request_Statuses** - Request status tracking
- **Relief_Requests** - User relief requests
- **Item_Categories** - Inventory item categories
- **Units** - Measurement units
- **Inventory_Items** - Relief supplies tracking
- **Allocation_Statuses** - Allocation status tracking
- **Allocations** - Resource allocations
- **Delivery_Statuses** - Delivery status tracking
- **Deliveries** - Delivery tracking

## Database Setup

### Prerequisites
1. **Oracle Database** must be installed and running
2. **Oracle JDBC Driver** (ojdbc11) is included in pom.xml

### Connection Configuration
Update `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=${SPRING_DATASOURCE_URL:jdbc:oracle:thin:@localhost:1521:XE}
spring.datasource.username=${SPRING_DATASOURCE_USERNAME:rahat_setu_user}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD:your_secure_password}
```

### Database Initialization
1. Run the application with `spring.jpa.hibernate.ddl-auto=update`
2. Automatically runs `schema.sql` and `data.sql` from resources
3. Creates all tables and inserts sample data

## Frontend Setup

### Dependencies Installation
```bash
cd mobile
npm install
```

### Environment Configuration
The frontend uses local demo data for initial development. To connect to the backend:

1. Ensure the backend server is running on `http://localhost:8080`
2. Update API base URL in `mobile/src/services/api.ts` if needed:
```typescript
const API_BASE_URL = "http://localhost:8080/api";
```

### Starting the Application
```bash
# From mobile directory
cd mobile
npm start  # Start Metro bundler
# In another terminal, run the React Native app using:
# npx expo start
```

## Deployment Instructions

### Backend Deployment
```bash
cd backend
mvn clean package
java -jar target/rahat-setu-backend-0.0.1-SNAPSHOT.jar
```

### Database Migration
For production deployments, ensure proper database backups and consider using Flyway or Liquibase for schema migrations.

## Build and Test

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd mobile
npm test
```

## Important Notes

1. **Security**: JWT tokens are stored in AsyncStorage. Consider adding encryption for production.
2. **Error Handling**: Proper error handling is implemented throughout the application.
3. **Role-Based Access**: Screens are protected based on user roles.
4. **Demo Mode**: The frontend currently uses demo data. Connect to actual backend APIs for production.
5. **Responsive Design**: NativeWind ensures consistent styling across devices.

## Future Enhancements

1. **Backend API Integration**: Connect frontend to actual backend REST APIs
2. **Real-time Updates**: Implement WebSocket or GraphQL for real-time data
3. **Advanced Reporting**: Add comprehensive reporting and analytics
4. **Mobile Features**: Add offline support, push notifications, and GPS integration
5. **Admin Panel**: Enhanced administrative features and user management

## Support

For issues and support, please refer to the project documentation and API endpoints above.

---

*Generated with Claude Code - RAHAT-SETU 360 Disaster Relief Management System*





SELECT * FROM RAHAT_INVENTORY
SELECT * FROM RAHAT_USERS
SELECT * FROM RAHAT_STOCKS
SELECT * FROM RAHAT_RELIEF_RECORDS
SELECT * FROM RAHAT_DELIVERIES