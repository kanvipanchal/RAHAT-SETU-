-- RAHAT-SETU 360 Database Initialization Script
-- This script should be run as SYSDBA to set up the database

-- Connect as SYSDBA: sqlplus / as sysdba

-- Open the database if it's mounted
ALTER DATABASE OPEN;

-- Create the application user
CREATE USER rahat_setu_user IDENTIFIED BY your_secure_password;

-- Grant necessary privileges
GRANT CONNECT, RESOURCE, DBA TO rahat_setu_user;
GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE SEQUENCE, CREATE TRIGGER TO rahat_setu_user;
GRANT UNLIMITED TABLESPACE TO rahat_setu_user;
GRANT SELECT ANY TABLE TO rahat_setu_user;
GRANT CREATE VIEW TO rahat_setu_user;

-- Set default tablespace
ALTER USER rahat_setu_user DEFAULT TABLESPACE USERS;
ALTER USER rahat_setu_user QUOTA UNLIMITED ON USERS;

-- Verify user exists
SELECT username, account_status FROM dba_users WHERE username = 'RAHAT_SETU_USER';

-- Exit
EXIT;