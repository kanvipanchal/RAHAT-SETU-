# Windows Setup Guide for RAHAT-SETU 360 Backend

## Prerequisites

1. **Java JDK 21** - Download and install from Oracle's official website
2. **Maven 3.9+** - Download and install from Apache Maven website
3. **Oracle Database 23ai Free** or compatible Oracle XE/XE Classic

## Environment Configuration

### 1. Set Environment Variables (Recommended Method)

Copy `.env.example` to `.env` and update with your actual values:

```bash
copy .env.example .env
```

Or create a `.env` file in the project root with:

```properties
# Database Configuration
SPRING_DATASOURCE_URL=jdbc:oracle:thin:@//localhost:1521/FREEPDB1
SPRING_DATASOURCE_USERNAME=rahat_setu
SPRING_DATASOURCE_PASSWORD=your_oracle_password_here

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_minimum_256_characters_for_security

# Server Port (optional)
SERVER_PORT=8080
```

### 2. Set JAVA_HOME

Open Command Prompt as Administrator and run:

```cmd
setx JAVA_HOME "C:\Program Files\Java\jdk-21" /M
setx M2_HOME "C:\Program Files\Apache\maven" /M
setx PATH "%PATH%;%JAVA_HOME%\bin;%M2_HOME%\bin" /M
```

Then restart your command prompt.

## Database Setup

### Option A: Create Oracle User First (Recommended)

Connect to Oracle as SYSDBA and run:

```sql
-- Create the application user
CREATE USER rahat_setu IDENTIFIED BY Kanvi@2004;
GRANT CONNECT, RESOURCE, DBA TO rahat_setu;
ALTER USER rahat_setu DEFAULT TABLESPACE USERS;
ALTER USER rahat_setu GRANTED ROLE CONNECT GRANTED ROLE RESOURCE;
```

Then run the application - Hibernate will auto-create tables:
```cmd
cd "D:\MCA\MINI PROJECT\rahat-setu\backend"
mvn spring-boot:run
```

### Option B: Pre-create Database Schema

1. Connect to Oracle as SYSDBA
2. Execute the schema.sql:
   ```sql
   @D:\MCA\MINI PROJECT\rahat-setu\backend\src\main\resources\db\schema.sql
   ```
3. Execute the data.sql:
   ```sql
   @D:\MCA\MINI PROJECT\rahat-setu\backend\src\main\resources\data.sql
   ```
4. Run the application:

## Building and Running the Application

### Using Maven (Recommended)

```cmd
cd "D:\MCA\MINI PROJECT\rahat-setu\backend"
mvn clean compile
mvn spring-boot:run
```

### Setting Environment Variables for Testing

```cmd
set SPRING_DATASOURCE_PASSWORD=your_oracle_password
mvn spring-boot:run
```

### Using an IDE (IntelliJ IDEA/VS Code/Eclipse)

1. Import the project as a Maven project
2. Configure the run configuration with environment variables
3. Run the `RahatSetuBackendApplication` main class

## Application Endpoints

For complete API endpoint documentation, see API_TESTING.md

## Troubleshooting

### ORA-01017: Invalid Username/Password

- Verify the `SPRING_DATASOURCE_USERNAME` and `SPRING_DATASOURCE_PASSWORD` values
- Ensure the Oracle user `rahat_setu` exists
- Check if the password contains special characters that need escaping

### Connection Refused

- Ensure Oracle Database is running: `lsnrctl status`
- Verify the port 1521 is open: `telnet localhost 1521`
- Check if the SID/SERVICE name is correct

### ClassNotFoundException: oracle.jdbc.OracleDriver

- Ensure Oracle JDBC driver (ojdbc11.jar) is in Maven repository
- Run `mvn dependency:resolve` to download missing dependencies

### Port 8080 Already in Use

- Change the port in `application.properties`:
  ```
  server.port=8081
  ```
- Or find and kill the process using port 8080

## Useful Maven Commands

```cmd
# Clean and compile
mvn clean compile

# Run tests
mvn test

# Package as JAR
mvn package

# Run with specific profile
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/rahatsetu/backend/
│   │   │   ├── security/           # Authentication & security
│   │   │   ├── relief/             # Relief management
│   │   │   └── RahatSetuBackendApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── db/
│   │       │   ├── schema.sql
│   │       │   └── data.sql
│   │       └── data.sql
│   └── test/
└── pom.xml
```