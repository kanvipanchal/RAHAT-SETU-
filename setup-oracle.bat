@echo off
REM Oracle Database Setup Script for RAHAT-SETU 360
REM This script sets up the database user and schema

echo ============================================
echo Oracle Database Setup for RAHAT-SETU 360
echo ============================================

REM Set Oracle environment
set ORACLE_HOME=C:\app\admin\product\26ai\dbhomeFree
set PATH=%ORACLE_HOME%\bin;%PATH%

echo.
echo 1. Starting Oracle database...
net start OracleServiceFREE
if %ERRORLEVEL% NEQ 0 (
    echo Oracle service already running or failed to start
)

echo.
echo 2. Waiting for database to be ready...
timeout /t 5 /nobreak >nul

echo.
echo 3. Creating database user and schema...
cd /d %ORACLE_HOME%\bin

REM Create user and grant privileges using SQL*Plus
sqlplus /nolog <<EOF
CONNECT / AS SYSDBA
ALTER DATABASE OPEN;
CREATE USER rahat_setu_user IDENTIFIED BY your_secure_password;
GRANT CONNECT, RESOURCE, DBA TO rahat_setu_user;
GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE SEQUENCE, CREATE TRIGGER TO rahat_setu_user;
ALTER USER rahat_setu_user DEFAULT TABLESPACE USERS QUOTA UNLIMITED ON USERS;
COMMIT;
EXIT
EOF

if %ERRORLEVEL% EQU 0 (
    echo User 'rahat_setu_user' created successfully!
) else (
    echo Warning: User creation may have failed. Trying alternative method...
)

echo.
echo 4. Testing connection with new user...
sqlplus -s rahat_setu_user/your_secure_password@localhost:1521/FREE <<EOF2
WHENEVER SQLERROR EXIT FAILURE
SET HEADING OFF
SET FEEDBACK OFF
SELECT 'Connection successful!' FROM dual;
EXIT
EOF2

if %ERRORLEVEL% EQU 0 (
    echo Oracle database is ready!
    echo.
    echo You can now run: cd backend ^>^> mvn clean compile ^>^&^> mvn spring-boot:run
) else (
    echo Connection test failed. Check Oracle service status.
)

echo.
echo Setup complete!
pause