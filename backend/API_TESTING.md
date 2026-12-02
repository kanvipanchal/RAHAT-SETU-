# API Testing Guide for RAHAT-SETU 360 Backend

## Base URL

```
http://localhost:8080/api
```

## Authentication Endpoints

### User Registration

**POST** `/api/auth/register`

**Request Body:**
```json
{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "password123",
    "role": "USER",
    "phone": "+1234567890"
}
```

**Response:**
```json
{
    "message": null,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "USER",
    "phone": "+1234567890"
}
```

### User Login

**POST** `/api/auth/login`

**Request Body:**
```json
{
    "email": "admin@rahatsetu.org",
    "password": "password123"
}
```

**Response:**
```json
{
    "message": null,
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "id": 1,
    "name": "System Administrator",
    "email": "admin@rahatsetu.org",
    "role": "ADMINMIN",
    "phone": "+1234567890"
}
```

## Default Users (from data.sql)

| Username | Email | Password | Role |
|----------|-------|----------|------|
| admin | admin@rahatsetu.org | password123 | ADMINMIN |
| coordinator | coordinator@rahatsetu.org | password123 | COORDINATOR |
| inventory | inventory@rahatsetu.org | password123 | INVENTORY |
| volunteer | volunteer@rahatsetu.org | password123 | VOLUNTEER |
| requester | user@rahatsetu.org | password123 | USER |

## Role-Based Endpoints

### Disasters

**GET** `/api/disasters` - Get all disasters (ADMIN, COORDINATOR)

**GET** `/api/disasters/active` - Get active disasters only (All roles)

**GET** `/api/disasters/{id}` - Get specific disaster (All roles)

**POST** `/api/disasters` - Create new disaster (COORDINATOR, ADMINMIN)
```json
{
    "name": "New Disaster Event",
    "type": "EARTHQUAKE",
    "severity": "HIGH",
    "location": "Region D",
    "description": "Description of the disaster",
    "affectedPopulation": 10000,
    "status": "ACTIVE"
}
```

**PUT** `/api/disasters/{id}` - Update disaster

**DELETE** `/api/disasters/{id}` - Delete disaster

### Relief Requests

**GET** `/api/relief-requests` - Get all requests (Admin, Coordinator)

**GET** `/api/relief-requests/status/{status}` - Get requests by status (PENDING, APPROVED, PROCESSING, DELIVERED, CLOSED)

**GET** `/api/relief-requests/requester/{requesterId}` - Get requests by requester

**GET** `/api/relief-requests/disaster/{disasterId}` - Get requests by disaster

**POST** `/api/relief-requests` - Create new request
```json
{
    "title": "Food Relief Request",
    "description": "Need emergency food supplies",
    "category": "FOOD",
    "priority": "HIGH",
    "location": "Region A",
    "quantity": 500
}
```

**PUT** `/api/relief-requests/{id}/status?newStatus=APPROVED&notes=Verified` - Update status

### Inventory

**GET** `/api/inventory` - Get all items (All roles)

**GET** `/api/inventory/low-stock` - Get low stock items

**GET** `/api/inventory/category/{category}` - Get items by category

**GET** `/api/inventory/location/{location}` - Get items by location

**POST** `/api/inventory` - Create inventory item
```json
{
    "name": "Bottled Water",
    "category": "WATER",
    "unit": "ITEM",
    "currentStock": 1000,
    "minStock": 100,
    "maxStock": 5000,
    "location": "Warehouse A",
    "batchNumber": "BATCH-001"
}
```

**PUT** `/api/inventory/{id}` - Update item

**PUT** `/api/inventory/{id}/stock?quantity=800` - Update stock level

**DELETE** `/api/inventory/{id}` - Delete item

### Allocations

**GET** `/api/allocations` - Get all allocations

**GET** `/api/allocations/request/{requestId}` - Get allocations for a request

**GET** `/api/allocations/item/{itemId}` - Get allocations for an item

**GET** `/api/allocations/status/{status}` - Get allocations by status (PENDING, ALLOCATED, DELIVERED, CANCELLED)

**POST** `/api/allocations` - Create allocation
```json
{
    "request": { "id": 1 },
    "inventoryItem": { "id": 1 },
    "allocatedQuantity": 100,
    "allocatedBy": "admin"
}
```

**PUT** `/api/allocations/{id}/status?newStatus=ALLOCATED&notes=Approved` - Update status

### Deliveries

**GET** `/api/deliveries` - Get all deliveries

**GET** `/api/deliveries/volunteer/{volunteerId}` - Get deliveries by volunteer

**GET** `/api/deliveries/status/{status}` - Get deliveries by status (ASSIGNED, IN_TRANSIT, DELIVERED, DELAYED, CANCELLED)

**POST** `/api/deliveries` - Create delivery
```json
{
    "allocation": { "id": 1 },
    "volunteer": { "id": 4 },
    "vehicleId": "TRUCK-001",
    "startLocation": "Warehouse A",
    "endLocation": "Region A"
}
```

**PUT** `/api/deliveries/{id}/status?newStatus=DELIVERED&proofOfDelivery=proof.png&notes=Delivered successfully`

### Notifications

**GET** `/api/notifications` - Get user notifications

**POST** `/api/notifications` - Create notification
```json
{
    "user": { "id": 1 },
    "title": "New Request",
    "message": "A new relief request has been submitted",
    "type": "REQUEST"
}
```

**PUT** `/api/notifications/{id}/read` - Mark as read

**DELETE** `/api/notifications/{id}` - Delete notification

## Testing with curl

### Login Example
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@rahatsetu.org","password":"password123"}'
```

### Get Disasters Example (with token)
```bash
curl -X GET http://localhost:8080/api/disasters \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create Relief Request Example
```bash
curl -X POST http://localhost:8080/api/relief-requests \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Medical Supplies Needed",
    "description": "Emergency medical kits required",
    "category": "MEDICAL",
    "priority": "HIGH",
    "location": "Region A",
    "quantity": 50
  }'
```

## Testing with Postman

1. Create a new collection for RAHAT-SETU 360 API
2. Set base URL as `http://localhost:8080/api`
3. Create a login request and save the token from the response
4. Use the token in the Authorization header for subsequent requests

### Postman Environment Setup

Create an environment with these variables:
- `baseUrl`: `http://localhost:8080/api`
- `authToken`: (leave empty, will be set from login response)

## Response Codes

| Code | Description |
|------|-------------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |