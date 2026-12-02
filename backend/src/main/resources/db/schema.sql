-- RAHAT-SETU 360 Database Schema
-- Oracle Database Schema for Disaster Relief Management System

-- Users table (security schema)
CREATE TABLE users (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR2(50) NOT NULL UNIQUE,
    email VARCHAR2(100) NOT NULL UNIQUE,
    password VARCHAR2(255) NOT NULL,
    full_name VARCHAR2(100),
    phone VARCHAR2(20),
    role VARCHAR2(50) NOT NULL,
    is_active NUMBER(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Roles table
CREATE TABLE roles (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- User roles junction table
CREATE TABLE user_roles (
    user_id NUMBER NOT NULL,
    role_id NUMBER NOT NULL,
    CONSTRAINT pk_user_roles PRIMARY KEY (user_id, role_id),
    CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- Disaster Types lookup
CREATE TABLE disaster_types (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Severity levels lookup
CREATE TABLE severity_levels (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    priority NUMBER(1) -- 1 = LOW, 5 = CRITICAL
);

-- Disasters table
CREATE TABLE disasters (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(100) NOT NULL,
    type_id NUMBER NOT NULL,
    severity_id NUMBER NOT NULL,
    location VARCHAR2(200) NOT NULL,
    coordinates VARCHAR2(100),
    description CLOB,
    affected_population NUMBER,
    status VARCHAR2(20) DEFAULT 'ACTIVE',
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_disaster_type FOREIGN KEY (type_id) REFERENCES disaster_types(id),
    CONSTRAINT fk_disaster_severity FOREIGN KEY (severity_id) REFERENCES severity_levels(id)
);

-- Request Categories lookup
CREATE TABLE request_categories (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Request Priorities lookup
CREATE TABLE request_priorities (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    priority_number NUMBER(1) -- 1 = LOW, 3 = MEDIUM, 5 = HIGH
);

-- Request Statuses lookup
CREATE TABLE request_statuses (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Relief Requests table
CREATE TABLE relief_requests (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    disaster_id NUMBER NOT NULL,
    requester_id NUMBER NOT NULL,
    title VARCHAR2(100) NOT NULL,
    description CLOB,
    category_id NUMBER NOT NULL,
    priority_id NUMBER NOT NULL,
    status_id NUMBER NOT NULL,
    location VARCHAR2(200) NOT NULL,
    quantity NUMBER,
    verification_notes CLOB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_request_disaster FOREIGN KEY (disaster_id) REFERENCES disasters(id),
    CONSTRAINT fk_request_requester FOREIGN KEY (requester_id) REFERENCES users(id),
    CONSTRAINT fk_request_category FOREIGN KEY (category_id) REFERENCES request_categories(id),
    CONSTRAINT fk_request_priority FOREIGN KEY (priority_id) REFERENCES request_priorities(id),
    CONSTRAINT fk_request_status FOREIGN KEY (status_id) REFERENCES request_statuses(id)
);

-- Item Categories lookup
CREATE TABLE item_categories (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Units lookup
CREATE TABLE units (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Inventory Items table
CREATE TABLE inventory_items (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(100) NOT NULL,
    category_id NUMBER NOT NULL,
    unit_id NUMBER NOT NULL,
    current_stock NUMBER DEFAULT 0,
    min_stock NUMBER DEFAULT 100,
    max_stock NUMBER DEFAULT 10000,
    location VARCHAR2(200) NOT NULL,
    expiry_date DATE,
    batch_number VARCHAR2(100),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_inventory_category FOREIGN KEY (category_id) REFERENCES item_categories(id),
    CONSTRAINT fk_inventory_unit FOREIGN KEY (unit_id) REFERENCES units(id)
);

-- Allocation Statuses lookup
CREATE TABLE allocation_statuses (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Allocations table
CREATE TABLE allocations (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    request_id NUMBER NOT NULL,
    inventory_item_id NUMBER NOT NULL,
    allocated_quantity NUMBER NOT NULL,
    allocated_by VARCHAR2(100),
    status_id NUMBER NOT NULL,
    notes CLOB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_allocation_request FOREIGN KEY (request_id) REFERENCES relief_requests(id),
    CONSTRAINT fk_allocation_item FOREIGN KEY (inventory_item_id) REFERENCES inventory_items(id),
    CONSTRAINT fk_allocation_status FOREIGN KEY (status_id) REFERENCES allocation_statuses(id)
);

-- Delivery Statuses lookup
CREATE TABLE delivery_statuses (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR2(50) NOT NULL UNIQUE,
    description VARCHAR2(255)
);

-- Deliveries table
CREATE TABLE deliveries (
    id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    allocation_id NUMBER NOT NULL,
    volunteer_id NUMBER,
    vehicle_id VARCHAR2(100),
    status_id NUMBER NOT NULL,
    start_location VARCHAR2(200) NOT NULL,
    end_location VARCHAR2(200) NOT NULL,
    estimated_arrival TIMESTAMP,
    actual_arrival TIMESTAMP,
    proof_of_delivery CLOB,
    notes CLOB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_delivery_allocation FOREIGN KEY (allocation_id) REFERENCES allocations(id),
    CONSTRAINT fk_delivery_volunteer FOREIGN KEY (volunteer_id) REFERENCES users(id),
    CONSTRAINT fk_delivery_status FOREIGN KEY (status_id) REFERENCES delivery_statuses(id)
);

-- Create sequences for Oracle sequences if needed
-- (Oracle uses IDENTITY columns, so this is optional)
-- CREATE SEQUENCE users_seq START WITH 1 INCREMENT BY 1;
-- CREATE SEQUENCE disasters_seq START WITH 1 INCREMENT BY 1;