import {
  User,
  UserRole,
  Disaster,
  ReliefRequest,
  InventoryItem,
  Allocation,
  Delivery,
  Notification,
} from "@/types";

export const demoUsers: User[] = [
  { id: "1", name: "Admin User", email: "admin@rahatsetu.org", role: "administrator", phone: "+91-9876543210" },
  { id: "2", name: "Rajesh Kumar", email: "Acoordinator@rahatsetu.org", role: "relief_coordinator", phone: "+91-9876543211" },
  { id: "3", name: "Priya Sharma", email: "inventory@rahatsetu.org", role: "inventory_manager", phone: "+91-9876543212" },
  { id: "4", name: "Arjun Singh", email: "volunteer@rahatsetu.org", role: "volunteer", phone: "+91-9876543213" },
  { id: "5", name: "Meera Patel", email: "user@rahatsetu.org", role: "request_user", phone: "+91-9876543214" },
];

export const demoDisasters: Disaster[] = [
  {
    id: "D001",
    name: "Kerala Floods 2024",
    type: "flood",
    severity: "critical",
    location: "Kerala, India",
    coordinates: { lat: 10.8505, lng: 76.2711 },
    startDate: "2024-07-15",
    description: "Severe flooding across multiple districts in Kerala due to heavy monsoon rains",
    affectedPopulation: 2500000,
    status: "active",
    createdAt: "2024-07-15T08:00:00Z",
  },
  {
    id: "D002",
    name: "Gujarat Cyclone Biparjoy",
    type: "cyclone",
    severity: "high",
    location: "Gujarat, India",
    coordinates: { lat: 23.0225, lng: 72.5714 },
    startDate: "2024-06-10",
    endDate: "2024-06-16",
    description: "Cyclone Biparjoy made landfall causing widespread damage",
    affectedPopulation: 800000,
    status: "resolved",
    createdAt: "2024-06-10T06:00:00Z",
  },
  {
    id: "D003",
    name: "Uttarakhand Landslide",
    type: "landslide",
    severity: "high",
    location: "Uttarakhand, India",
    coordinates: { lat: 30.0668, lng: 79.0193 },
    startDate: "2024-08-05",
    description: "Major landslide blocking highways and affecting remote villages",
    affectedPopulation: 15000,
    status: "active",
    createdAt: "2024-08-05T10:30:00Z",
  },
  {
    id: "D004",
    name: "Delhi Fire Incident",
    type: "fire",
    severity: "medium",
    location: "Delhi, India",
    coordinates: { lat: 28.7041, lng: 77.1025 },
    startDate: "2024-05-20",
    endDate: "2024-05-21",
    description: "Industrial fire in Okhla area affecting nearby residential areas",
    affectedPopulation: 5000,
    status: "resolved",
    createdAt: "2024-05-20T14:00:00Z",
  },
];

export const demoRequests: ReliefRequest[] = [
  {
    id: "REQ001",
    userId: "5",
    disasterId: "D001",
    title: "Emergency Food Supply for Alappuzha",
    description: "Families in relief camps need immediate food supplies for 500 people",
    category: "food",
    priority: "critical",
    status: "pending",
    location: "Alappuzha Relief Camp",
    quantity: 500,
    createdAt: "2024-07-16T09:00:00Z",
    updatedAt: "2024-07-16T09:00:00Z",
  },
  {
    id: "REQ002",
    userId: "5",
    disasterId: "D001",
    title: "Medical Supplies for Wayanad",
    description: "Urgent need for antibiotics, painkillers, and first aid kits",
    category: "medical",
    priority: "high",
    status: "verified",
    location: "Wayanad District Hospital",
    quantity: 200,
    createdAt: "2024-07-17T10:30:00Z",
    updatedAt: "2024-07-17T14:00:00Z",
  },
  {
    id: "REQ003",
    userId: "5",
    disasterId: "D003",
    title: "Temporary Shelter Materials",
    description: "Tarpaulins and tents for 100 displaced families",
    category: "shelter",
    priority: "high",
    status: "approved",
    location: "Rudraprayag, Uttarakhand",
    quantity: 100,
    createdAt: "2024-08-06T08:00:00Z",
    updatedAt: "2024-08-06T12:00:00Z",
  },
  {
    id: "REQ004",
    userId: "5",
    disasterId: "D001",
    title: "Clean Drinking Water",
    description: "Water purification tablets and bottled water for affected areas",
    category: "water",
    priority: "critical",
    status: "allocated",
    location: "Ernakulam District",
    quantity: 1000,
    createdAt: "2024-07-18T07:00:00Z",
    updatedAt: "2024-07-18T15:00:00Z",
  },
];

export const demoInventory: InventoryItem[] = [
  {
    id: "INV001",
    name: "Rice (50kg bags)",
    category: "food",
    unit: "packs",
    currentStock: 500,
    minStock: 100,
    maxStock: 1000,
    location: "Kochi Warehouse",
    lastUpdated: "2024-07-20T10:00:00Z",
    expiryDate: "2025-01-15",
    batchNumber: "RICE-2024-001",
  },
  {
    id: "INV002",
    name: "Bottled Water (1L)",
    category: "water",
    unit: "units",
    currentStock: 10000,
    minStock: 2000,
    maxStock: 20000,
    location: "Kochi Warehouse",
    lastUpdated: "2024-07-20T10:00:00Z",
    expiryDate: "2025-06-01",
    batchNumber: "WATER-2024-005",
  },
  {
    id: "INV003",
    name: "Antibiotics (Amoxicillin)",
    category: "medical",
    unit: "packs",
    currentStock: 50,
    minStock: 100,
    maxStock: 500,
    location: "Bangalore Medical Depot",
    lastUpdated: "2024-07-19T14:00:00Z",
    expiryDate: "2024-12-31",
    batchNumber: "MED-2024-012",
  },
  {
    id: "INV004",
    name: "Tarpaulins (4x6m)",
    category: "shelter",
    unit: "units",
    currentStock: 200,
    minStock: 50,
    maxStock: 500,
    location: "Delhi Warehouse",
    lastUpdated: "2024-08-01T09:00:00Z",
    batchNumber: "SHELTER-2024-003",
  },
  {
    id: "INV005",
    name: "Blankets",
    category: "clothing",
    unit: "units",
    currentStock: 800,
    minStock: 200,
    maxStock: 1500,
    location: "Mumbai Warehouse",
    lastUpdated: "2024-07-25T11:00:00Z",
    batchNumber: "CLOTH-2024-008",
  },
];

export const demoAllocations: Allocation[] = [
  {
    id: "ALLOC001",
    requestId: "REQ004",
    inventoryItemId: "INV002",
    allocatedQuantity: 1000,
    allocatedBy: "2",
    status: "dispatched",
    createdAt: "2024-07-18T16:00:00Z",
    dispatchedAt: "2024-07-19T08:00:00Z",
  },
  {
    id: "ALLOC002",
    requestId: "REQ003",
    inventoryItemId: "INV004",
    allocatedQuantity: 100,
    allocatedBy: "2",
    status: "confirmed",
    createdAt: "2024-08-06T13:00:00Z",
  },
];

export const demoDeliveries: Delivery[] = [
  {
    id: "DEL001",
    allocationId: "ALLOC001",
    volunteerId: "4",
    status: "in_transit",
    startLocation: "Kochi Warehouse",
    endLocation: "Ernakulam District",
    estimatedArrival: "2024-07-19T18:00:00Z",
    notes: "Route via NH66, expect 3 hours",
    createdAt: "2024-07-19T08:30:00Z",
    updatedAt: "2024-07-19T12:00:00Z",
  },
  {
    id: "DEL002",
    allocationId: "ALLOC002",
    volunteerId: "4",
    status: "assigned",
    startLocation: "Delhi Warehouse",
    endLocation: "Rudraprayag, Uttarakhand",
    estimatedArrival: "2024-08-08T10:00:00Z",
    notes: "Mountain route, weather dependent",
    createdAt: "2024-08-07T09:00:00Z",
    updatedAt: "2024-08-07T09:00:00Z",
  },
];

export const demoNotifications: Notification[] = [
  {
    id: "NOT001",
    userId: "2",
    title: "New Request Pending Verification",
    message: "Emergency Food Supply for Alappuzha (REQ001) requires verification",
    type: "warning",
    isRead: false,
    createdAt: "2024-07-16T09:15:00Z",
    relatedEntity: { type: "request", id: "REQ001" },
  },
  {
    id: "NOT002",
    userId: "4",
    title: "Delivery Assigned",
    message: "You have been assigned delivery DEL001 to Ernakulam District",
    type: "info",
    isRead: true,
    createdAt: "2024-07-19T08:45:00Z",
    relatedEntity: { type: "delivery", id: "DEL001" },
  },
  {
    id: "NOT003",
    userId: "3",
    title: "Low Stock Alert",
    message: "Antibiotics (Amoxicillin) stock below minimum threshold",
    type: "error",
    isRead: false,
    createdAt: "2024-07-19T14:30:00Z",
    relatedEntity: { type: "inventory", id: "INV003" },
  },
];

export const getCurrentUser = (role: UserRole = "request_user"): User => {
  return demoUsers.find(u => u.role === role) || demoUsers[4];
};

export const getDashboardStats = (role: UserRole) => {
  switch (role) {
    case "administrator":
      return {
        totalIncidents: demoDisasters.filter(d => d.status === "active").length,
        totalRequests: demoRequests.length,
        pendingRequests: demoRequests.filter(r => r.status === "pending").length,
        volunteers: demoUsers.filter(u => u.role === "volunteer").length,
      };
    case "relief_coordinator":
      return {
        pendingVerification: demoRequests.filter(r => r.status === "pending" || r.status === "verified").length,
        approvedRequests: demoRequests.filter(r => r.status === "approved").length,
        pendingAllocations: demoAllocations.filter(a => a.status === "pending" || a.status === "confirmed").length,
        activeDeliveries: demoDeliveries.filter(d => d.status === "assigned" || d.status === "in_transit").length,
      };
    case "inventory_manager":
      return {
        availableItems: demoInventory.length,
        totalStock: demoInventory.reduce((sum, item) => sum + item.currentStock, 0),
        lowStockItems: demoInventory.filter(item => item.currentStock <= item.minStock).length,
      };
    case "volunteer":
      return {
        assignedDeliveries: demoDeliveries.filter(d => d.volunteerId === "4" && (d.status === "assigned" || d.status === "in_transit")).length,
        pendingDeliveries: demoDeliveries.filter(d => d.volunteerId === "4" && d.status === "assigned").length,
        completedDeliveries: demoDeliveries.filter(d => d.volunteerId === "4" && d.status === "delivered").length,
      };
    case "request_user":
      return {
        myActiveRequests: demoRequests.filter(r => r.userId === "5" && ["pending", "verified", "approved", "allocated"].includes(r.status)).length,
        requestHistory: demoRequests.filter(r => r.userId === "5" && ["delivered", "rejected"].includes(r.status)).length,
      };
    default:
      return {};
  }
};