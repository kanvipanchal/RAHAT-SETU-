export type UserRole = 'administrator' | 'relief_coordinator' | 'inventory_manager' | 'volunteer' | 'request_user';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
}

export interface Disaster {
  id: string;
  name: string;
  type: 'flood' | 'earthquake' | 'cyclone' | 'fire' | 'landslide' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  coordinates?: { lat: number; lng: number };
  startDate: string;
  endDate?: string;
  description: string;
  affectedPopulation: number;
  status: 'active' | 'monitoring' | 'resolved';
  createdAt: string;
}

export interface ReliefRequest {
  id: string;
  userId: string;
  disasterId: string;
  title: string;
  description: string;
  category: 'food' | 'water' | 'medical' | 'shelter' | 'clothing' | 'other';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'verified' | 'approved' | 'allocated' | 'delivered' | 'rejected';
  location: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: 'food' | 'water' | 'medical' | 'shelter' | 'clothing' | 'tools' | 'other';
  unit: 'kg' | 'liters' | 'units' | 'boxes' | 'packs';
  currentStock: number;
  minStock: number;
  maxStock: number;
  location: string;
  lastUpdated: string;
  expiryDate?: string;
  batchNumber?: string;
}

export interface Allocation {
  id: string;
  requestId: string;
  inventoryItemId: string;
  allocatedQuantity: number;
  allocatedBy: string;
  status: 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled';
  createdAt: string;
  dispatchedAt?: string;
  deliveredAt?: string;
}

export interface Delivery {
  id: string;
  allocationId: string;
  volunteerId: string;
  vehicleId?: string;
  status: 'assigned' | 'in_transit' | 'arrived' | 'delivered' | 'failed';
  startLocation: string;
  endLocation: string;
  estimatedArrival?: string;
  actualArrival?: string;
  proofOfDelivery?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  isRead: boolean;
  createdAt: string;
  relatedEntity?: { type: string; id: string };
}

export interface Report {
  id: string;
  title: string;
  type: 'disaster_summary' | 'request_status' | 'inventory_level' | 'delivery_performance' | 'volunteer_activity';
  generatedAt: string;
  generatedBy: string;
  data: any;
}