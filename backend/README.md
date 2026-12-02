# RAHAT-SETU 360 Backend

A Spring Boot backend API for the RAHAT-SETU 360 Disaster Relief Management System.

## Features

- **User Authentication**: JWT-based authentication with role-based access control
- **Disaster Management**: Create, read, update, and delete disaster events
- **Relief Requests**: Manage relief requests with categories and priorities
- **Inventory Management**: Track inventory items with stock levels
- **Resource Allocation**: Allocate resources from inventory to relief requests
- **Delivery Tracking**: Track delivery of allocated resources
- **Notifications**: User-specific notifications for updates

## Technologies Used

- Java 21
- Spring Boot 3.3
- Spring Security with JWT
- Spring Data JPA
- Oracle Database 23ai
- Maven

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/rahatsetu/backend/
│   │   │   ├── security/           # Authentication & security
│   │   │   │   ├── config/         # Security configuration
│   │   │   │   ├── controller/     # Auth endpoints
│   │   │   │   ├── jwt/            # JWT utilities
│   │   │   │   ├── models/         # User, Role entities
│   │   │   │   ├── repository/     # User repository
│   │   │   │   └── service/        # Security services
│   │   │   ├── relief/             # Relief management
│   │   │   │   ├── controller/     # Relief APIs
│   │   │   │   ├── models/         # Business entities
│   │   │   │   ├── repository/     # JPA repositories
│   │   │   │   └── service/        # Business logic
│   │   │   └── RahatSetuBackendApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── db/
│   │       │   ├── schema.sql      # Database schema
│   │       │   └── data.sql        # Sample data
│   │       └── data.sql
│   └── test/
└── pom.xml
```

## Database Schema

The application uses Oracle Database with the following main tables:

- `users` - User accounts with email, password, role
- `roles` - Available user roles
- `user_roles` - Many-to-many relationship between users and roles
- `disasters` - Disaster events
- `relief_requests` - Relief requests
- `inventory_items` - Inventory tracking
- `allocations` - Resource allocations
- `deliveries` - Delivery tracking

## User Roles

| Role | Description |
|------|-------------|
| ADMINMIN | System Administrator - Full access |
| COORDINATOR | Relief Coordinator - Manage disasters and requests |
| INVENTORY | Inventory Manager - Manage inventory and allocations |
| VOLUNTEER | Volunteer - Assign deliveries |
| USER | Request User - Submit relief requests |

## Setup Instructions

1. **Install Prerequisites**
   - Java 21 JDK
   - Maven 3.9+
   - Oracle Database 23ai Free

2. **Configure Database**
   ```bash
   # Set environment variables
   export SPRING_DATASOURCE_URL=jdbc:oracle:thin:@//localhost:1521/FREEPDB1
   export SPRING_DATASOURCE_USERNAME=rahat_setu
   export SPRING_DATASOURCE_PASSWORD=your_password
   export JWT_SECRET=your_jwt_secret_key_minimum_256_characters
   ```

3. **Build and Run**
   ```bash
   mvn clean compile
   mvn spring-boot:run
   ```

4. **Verify Database Initialization**
   The application will automatically:
   - Create tables via Hibernate DDL
   - Insert sample data from `data.sql`

## API Endpoints

See [API_TESTING.md](API_TESTING.md) for complete API documentation.

### Authentication

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/login` | POST | User login |
| `/api/auth/register` | POST | User registration |

### Disasters

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/disasters` | GET | Get all disasters |
| `/api/disasters/active` | GET | Get active disasters |
| `/api/disasters/{id}` | GET | Get disaster by ID |
| `/api/disasters` | POST | Create disaster |
| `/api/disasters/{id}` | PUT | Update disaster |
| `/api/disasters/{id}` | DELETE | Delete disaster |

### Relief Requests

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/relief-requests` | GET | Get all requests |
| `/api/relief-requests/status/{status}` | GET | Get requests by status |
| `/api/relief-requests/{id}` | GET | Get request by ID |
| `/api/relief-requests` | POST | Create request |
| `/api/relief-requests/{id}/status` | PUT | Update request status |

### Inventory

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/inventory` | GET | Get all items |
| `/api/inventory/low-stock` | GET | Get low stock items |
| `/api/inventory/category/{category}` | GET | Get items by category |
| `/api/inventory/location/{location}` | GET | Get items by location |
| `/api/inventory` | POST | Create item |
| `/api/inventory/{id}` | PUT | Update item |
| `/api/inventory/{id}/stock` | PUT | Update stock level |

### Allocations

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/allocations` | GET | Get all allocations |
| `/api/allocations/request/{requestId}` | GET | Get by request |
| `/api/allocations/item/{itemId}` | GET | Get by inventory item |
| `/api/allocations/status/{status}` | GET | Get by status |
| `/api/allocations` | POST | Create allocation |
| `/api/allocations/{id}/status` | PUT | Update status |

### Deliveries

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/deliveries` | GET | Get all deliveries |
| `/api/deliveries/volunteer/{volunteerId}` | GET | Get by volunteer |
| `/api/deliveries/status/{status}` | GET | Get by status |
| `/api/deliveries` | POST | Create delivery |
| `/api/deliveries/{id}/status` | PUT | Update status |

## Default Users

After database initialization, use these credentials:

| Email | Password | Role |
|-------|----------|------|
| admin@rahatsetu.org | password123 | ADMINMIN |
| coordinator@rahatsetu.org | password123 | COORDINATOR |
| inventory@rahatsetu.org | password123 | INVENTORY |
| volunteer@rahatsetu.org | password123 | VOLUNTEER |
| user@rahatsetu.org | password123 | USER |

## Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SPRING_DATASOURCE_URL` | Yes | `jdbc:oracle:thin:@//localhost:1521/FREEPDB1` | Oracle JDBC URL |
| `SPRING_DATASOURCE_USERNAME` | Yes | `rahat_setu` | Database username |
| `SPRING_DATASOURCE_PASSWORD` | Yes | None | Database password |
| `JWT_SECRET` | Yes | None | JWT secret key (min 256 bits) |
| `SERVER_PORT` | No | `8080` | Server port |

## Development Guidelines

Follow these principles for consistent development:

1. **Code Quality**
   - Strict TypeScript/JavaScript not applicable - Java with Spring Boot
   - Use Lombok for boilerplate reduction
   - Follow existing naming conventions

2. **Security**
   - Never hardcode credentials
   - Use environment variables for secrets
   - Password hashing with BCrypt
   - JWT token-based authentication

3. **Database**
   - Use IDENTITY columns for primary keys
   - Oracle-compatible SQL syntax
   - Foreign key constraints for data integrity

4. **Testing**
   - Write unit tests for services
   - Write integration tests for APIs
   - Test database connectivity

## Troubleshooting

### ORA-01017: Invalid Username/Password
- Verify `SPRING_DATASOURCE_USERNAME` and `SPRING_DATASOURCE_PASSWORD`
- Ensure Oracle user `rahat_setu` exists

### Connection Refused
- Check if Oracle Database is running: `lsnrctl status`
- Verify port 1521 is open

### Build Failures
- Run `mvn clean compile` to rebuild
- Check Java version: `java -version` (should be 21)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `mvn test`
5. Submit a pull request

## License

This project is for educational purposes.

## References

- [Spring Boot Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Oracle JDBC Documentation](https://docs.oracle.com/en/database/oracle/oracle-database/23/jjdbc/index.html)
- [JWT.io](https://jwt.io/)

---

**Project Maintained by**: RAHAT-SETU Development Team  
**Version**: 0.0.1-SNAPSHOT