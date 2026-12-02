-- Sample Data for RAHAT-SETU 360 System
-- These will be inserted on application startup (using import.sql or Flyway)

-- Insert default roles
INSERT ALL
    INTO roles (name, description) VALUES ('ADMINMIN', 'System Administrator')
    INTO roles (name, description) VALUES ('COORDINATOR', 'Relief Coordinator')
    INTO roles (name, description) VALUES ('INVENTORY', 'Inventory Manager')
    INTO roles (name, description) VALUES ('VOLUNTEER', 'Volunteer')
    INTO roles (name, description) VALUES ('USER', 'Request User')
SELECT * FROM dual;

-- Insert default lookup data
INSERT ALL
    INTO disaster_types (name, description) VALUES ('Earthquake', 'Tectonic plate movement causing ground shaking')
    INTO disaster_types (name, description) VALUES ('Flood', 'Excess water covering normally dry land')
    INTO disaster_types (name, description) VALUES ('Cyclone', 'Tropical storm with strong winds')
    INTO disaster_types (name, description) VALUES ('Wildfire', 'Uncontrolled fire in natural areas')
    INTO disaster_types (name, description) VALUES ('Landslide', 'Downward movement of soil and rock')
SELECT * FROM dual;

INSERT ALL
    INTO severity_levels (name, priority) VALUES ('LOW', 1)
    INTO severity_levels (name, priority) VALUES ('MEDIUM', 3)
    INTO severity_levels (name, priority) VALUES ('HIGH', 5)
    INTO severity_levels (name, priority) VALUES ('CRITICAL', 10)
SELECT * FROM dual;

INSERT ALL
    INTO request_categories (name, description) VALUES ('Food', 'Food and nutrition supplies')
    INTO request_categories (name, description) VALUES ('Water', 'Clean water and hydration')
    INTO request_categories (name, description) VALUES ('Medical', 'Medical supplies and equipment')
    INTO request_categories (name, description) VALUES ('Shelter', 'Temporary shelter and bedding')
    INTO request_categories (name, description) VALUES ('Equipment', 'Rescue and relief equipment')
    INTO request_categories (name, description) VALUES ('Clothing', 'Clothing and personal items')
SELECT * FROM dual;

INSERT ALL
    INTO request_priorities (name, priority_number) VALUES ('LOW', 1)
    INTO request_priorities (name, priority_number) VALUES ('MEDIUM', 3)
    INTO request_priorities (name, priority_number) VALUES ('HIGH', 5)
SELECT * FROM dual;

INSERT ALL
    INTO request_statuses (name, description) VALUES ('PENDING', 'Request submitted, awaiting review')
    INTO request_statuses (name, description) VALUES ('APPROVED', 'Request approved for processing')
    INTO request_statuses (name, description) VALUES ('PROCESSING', 'Request being processed')
    INTO request_statuses (name, description) VALUES ('DELIVERED', 'Relief delivered successfully')
    INTO request_statuses (name, description) VALUES ('CLOSED', 'Request closed/resolved')
SELECT * FROM dual;

INSERT ALL
    INTO allocation_statuses (name, description) VALUES ('PENDING', 'Allocation pending approval')
    INTO allocation_statuses (name, description) VALUES ('ALLOCATED', 'Resources allocated')
    INTO allocation_statuses (name, description) VALUES ('DELIVERED', 'Resources delivered')
    INTO allocation_statuses (name, description) VALUES ('CANCELLED', 'Allocation cancelled')
SELECT * FROM dual;

-- Insert sample user (password is hashed - this is a demo, use proper hashing)
-- Note: In production, use BCryptPasswordEncoder or similar
INSERT ALL
    INTO users (username, email, password, full_name, phone, role, is_active)
    VALUES ('admin', 'admin@rahatsetu.org', 'password123', 'System Administrator', '+1234567890', 'ADMINMIN', 1)
    INTO users (username, email, password, full_name, phone, role, is_active)
    VALUES ('coordinator', 'coordinator@rahatsetu.org', 'password123', 'Relief Coordinator', '+1234567891', 'COORDINATOR', 1)
    INTO users (username, email, password, full_name, phone, role, is_active)
    VALUES ('inventory', 'inventory@rahatsetu.org', 'password123', 'Inventory Manager', '+1234567892', 'INVENTORY', 1)
    INTO users (username, email, password, full_name, phone, role, is_active)
    VALUES ('volunteer', 'volunteer@rahatsetu.org', 'password123', 'Volunteer', '+1234567893', 'VOLUNTEER', 1)
    INTO users (username, email, password, full_name, phone, role, is_active)
    VALUES ('requester', 'user@rahatsetu.org', 'password123', 'Request User', '+1234567894', 'USER', 1)
SELECT * FROM dual;

-- Assign user-role mappings
INSERT ALL
    INTO user_roles (user_id, role_id) VALUES (1, 1) -- admin -> ADMINMIN
    INTO user_roles (user_id, role_id) VALUES (2, 2) -- coordinator -> COORDINATOR
    INTO user_roles (user_id, role_id) VALUES (3, 3) -- inventory -> INVENTORY
    INTO user_roles (user_id, role_id) VALUES (4, 4) -- volunteer -> VOLUNTEER
    INTO user_roles (user_id, role_id) VALUES (5, 5) -- requester -> USER
SELECT * FROM dual;

-- Insert sample disaster data
INSERT ALL
    INTO disasters (name, type_id, severity_id, location, description, affected_population, status, start_date, end_date)
    VALUES ('2024 Earthquake in Region A', 1, 5, 'Region A', 'Devastating earthquake with significant ground shaking', 50000, 'ACTIVE', TO_DATE('2024-01-15', 'YYYY-MM-DD'), NULL)
    INTO disasters (name, type_id, severity_id, location, description, affected_population, status, start_date, end_date)
    VALUES ('2024 Flood in Region B', 2, 3, 'Region B', 'Severe flooding affecting agricultural lands', 25000, 'ACTIVE', TO_DATE('2024-06-20', 'YYYY-MM-DD'), NULL)
    INTO disasters (name, type_id, severity_id, location, description, affected_population, status, start_date, end_date)
    VALUES ('2023 Cyclone in Region C', 3, 4, 'Region C', 'Cyclone caused widespread damage', 15000, 'CLOSED', TO_DATE('2023-10-10', 'YYYY-MM-DD'), TO_DATE('2023-10-25', 'YYYY-MM-DD'))
SELECT * FROM dual;

-- Insert sample inventory items
INSERT ALL
    INTO inventory_items (name, category_id, unit_id, current_stock, min_stock, max_stock, location, expiry_date, batch_number)
    VALUES ('Biscuit Packs', 1, 1, 500, 100, 5000, 'Warehouse A', TO_DATE('2025-12-31', 'YYYY-MM-DD'), 'BATCH-001')
    INTO inventory_items (name, category_id, unit_id, current_stock, min_stock, max_stock, location, expiry_date, batch_number)
    VALUES ('Water Bottles', 2, 1, 2000, 500, 10000, 'Warehouse B', NULL, 'BATCH-002')
    INTO inventory_items (name, category_id, unit_id, current_stock, min_stock, max_stock, location, expiry_date, batch_number)
    VALUES ('First Aid Kit', 3, 1, 150, 50, 1000, 'Medical Center', NULL, 'BATCH-003')
    INTO inventory_items (name, category_id, unit_id, current_stock, min_stock, max_stock, location, expiry_date, batch_number)
    VALUES ('Blankets', 4, 1, 300, 100, 2000, 'Warehouse A', TO_DATE('2026-06-30', 'YYYY-MM-DD'), 'BATCH-004')
    INTO inventory_items (name, category_id, unit_id, current_stock, min_stock, max_stock, location, expiry_date, batch_number)
    VALUES ('Tent', 4, 1, 50, 20, 500, 'Warehouse B', NULL, 'BATCH-005')
SELECT * FROM dual;

-- Insert sample relief requests
INSERT ALL
    INTO relief_requests (disaster_id, requester_id, title, description, category_id, priority_id, status_id, location, quantity, verification_notes)
    VALUES (1, 5, 'Food Relief for Earthquake Victims', 'Emergency food supplies needed', 1, 5, 1, 'Region A', 1000, 'Initial distribution planned')
    INTO relief_requests (disaster_id, requester_id, title, description, category_id, priority_id, status_id, location, quantity, verification_notes)
    VALUES (2, 5, 'Water Purification Tablets', 'Clean water needed for flood victims', 2, 3, 1, 'Region B', 500, 'Water sources contaminated')
    INTO relief_requests (disaster_id, requester_id, title, description, category_id, priority_id, status_id, location, quantity, verification_notes)
    VALUES (1, 5, 'Medical Supplies', 'First aid and medical equipment', 3, 5, 1, 'Region A', 1, 'URGENT - Critical shortage')
    INTO relief_requests (disaster_id, requester_id, title, description, category_id, priority_id, status_id, location, quantity, verification_notes)
    VALUES (1, 5, 'Shelter Materials', 'Tents and blankets for displaced families', 4, 4, 2, 'Region A', 200, 'Distribution started')
    INTO relief_requests (disaster_id, requester_id, title, description, category_id, priority_id, status_id, location, quantity, verification_notes)
    VALUES (2, 5, 'Emergency Medical Kit', 'Medical supplies for flood response', 3, 4, 2, 'Region B', 50, 'High priority')
SELECT * FROM dual;

-- Insert sample allocations
INSERT ALL
    INTO allocations (request_id, inventory_item_id, allocated_quantity, allocated_by, status_id)
    VALUES (1, 1, 500, 'admin', 1) -- Request 1 -> 500 biscuit packs allocated
    INTO allocations (request_id, inventory_item_id, allocated_quantity, allocated_by, status_id)
    VALUES (2, 2, 1000, 'coordinator', 1) -- Request 2 -> 1000 water bottles allocated
    INTO allocations (request_id, inventory_item_id, allocated_quantity, allocated_by, status_id)
    VALUES (3, 3, 100, 'inventory', 1) -- Request 3 -> 100 first aid kits allocated
    INTO allocations (request_id, inventory_item_id, allocated_quantity, allocated_by, status_id)
    VALUES (4, 4, 200, 'admin', 2) -- Request 4 -> 200 blankets allocated
SELECT * FROM dual;

-- Insert sample deliveries
INSERT ALL
    INTO deliveries (allocation_id, volunteer_id, vehicle_id, status_id, start_location, end_location, estimated_arrival)
    VALUES (1, 4, 'TRUCK-001', 1, 'Warehouse A', 'Region A', SYSTIME + 1/24) -- Delivery 1 assigned
    INTO deliveries (allocation_id, volunteer_id, vehicle_id, status_id, start_location, end_location, estimated_arrival)
    VALUES (2, NULL, 'TRUCK-002', 1, 'Warehouse B', 'Region B', SYSTIME + 1/24) -- Delivery 2 assigned
    INTO deliveries (allocation_id, volunteer_id, vehicle_id, status_id, start_location, end_location, estimated_arrival)
    VALUES (3, 4, 'AMBULANCE-001', 1, 'Medical Center', 'Region A', SYSTIME + 1/24) -- Delivery 3 assigned
SELECT * FROM dual;