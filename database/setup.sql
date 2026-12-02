-- RAHAT-SETU 360 Database Initialization Script
-- This script creates the required user and schema for the application

-- Connect as SYSDBA
CONNECT / AS SYSDBA;

-- Open the database if it's mounted
ALTER DATABASE OPEN;

-- Create the application user (if not exists)
BEGIN
    EXECUTE IMMEDIATE 'CREATE USER rahat_setu_user IDENTIFIED BY your_secure_password';
    EXECUTE IMMEDIATE 'GRANT CONNECT TO rahat_setu_user';
    EXECUTE IMMEDIATE 'GRANT RESOURCE TO rahat_setu_user';
    EXECUTE IMMEDIATE 'GRANT DBA TO rahat_setu_user';
    EXECUTE IMMEDIATE 'ALTER USER rahat_setu_user DEFAULT TABLESPACE USERS';
EXCEPTION
    WHEN OTHERS THEN
        IF SQLCODE = -1443 THEN
            DBMS_OUTPUT.PUT_LINE('User rahat_setu_user already exists');
            EXECUTE IMMEDIATE 'ALTER USER rahat_setu_user IDENTIFIED BY your_secure_password';
        ELSE
            RAISE;
        END IF;
END;
/

-- Grant additional privileges
GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE SEQUENCE, CREATE TRIGGER TO rahat_setu_user;
GRANT SELECT ANY TABLE TO rahat_setu_user;

-- Set quota
ALTER USER rahat_setu_user QUOTA UNLIMITED ON USERS;

-- Make sure we have the required tablespaces
SELECT tablespace_name FROM dba_tablespaces WHERE tablespace_name = 'USERS';

-- Test connection
CONNECT rahat_setu_user/your_secure_password;

-- Exit
EXIT;