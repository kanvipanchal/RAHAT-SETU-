import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, { AxiosAdapter } from "axios";

/**
 * RAHAT-SETU 360
 * UI-ONLY / LOCAL DEMO MODE
 *
 * No Spring Boot connection.
 * No Oracle connection.
 * No HTTP requests.
 *
 * Data is stored in memory for the current app session.
 */

// --------------------------------------------------
// LOCAL STORAGE
// --------------------------------------------------

const PREVIEW_SESSION_KEY = "rahat_setu_ui_preview_role";
const PREVIEW_TOKEN = "UI_PREVIEW_ONLY";

// --------------------------------------------------
// AXIOS COMPATIBILITY
// --------------------------------------------------
// Kept exported in case other files import `api`.
//
// Its adapter prevents real network requests.

const localAdapter: AxiosAdapter = async (config) => ({
  data: [],
  status: 200,
  statusText: "OK",
  headers: {},
  config,
});

// --------------------------------------------------
// LOCAL DATA STORES
// --------------------------------------------------
// These arrays are intentionally local.
// Add your demo records here as needed.

type LocalRecord = {
  id?: string | number;
  [key: string]: any;
};

let disasters: LocalRecord[] = [];
let reliefRequests: LocalRecord[] = [];
let inventory: LocalRecord[] = [];
let allocations: LocalRecord[] = [];
let deliveries: LocalRecord[] = [];
let notifications: LocalRecord[] = [];

// Helpers

const clone = <T,>(data: T): T =>
  JSON.parse(JSON.stringify(data));

const findById = (
  records: LocalRecord[],
  id: string
) => records.find((item) => String(item.id) === String(id)) || null;

const createRecord = (
  records: LocalRecord[],
  data: LocalRecord
) => {
  const newRecord = {
    ...data,
    id: data.id || `demo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };

  records.unshift(newRecord);
  return clone(newRecord);
};

const updateRecord = (
  records: LocalRecord[],
  id: string,
  updates: LocalRecord
) => {
  const index = records.findIndex(
    (item) => String(item.id) === String(id)
  );

  if (index === -1) {
    return null;
  }

  records[index] = {
    ...records[index],
    ...updates,
  };

  return clone(records[index]);
};

const filterRecords = (
  records: LocalRecord[],
  field: string,
  value: string
) =>
  clone(
    records.filter(
      (item) =>
        String(item[field] ?? "") ===
        String(value).toLowerCase()
    )
  );

// --------------------------------------------------
// AUTH SERVICE - LOCAL ONLY
// --------------------------------------------------

export const authService = {
  async login(email: string, password: string) {
    if (!email || password !== "password123") {
      throw new Error("Invalid demo credentials.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    const demoAccounts: Record<string, string> = {
      "admin@rahatsetu.org": "administrator",
      "coordinator@rahatsetu.org": "relief_coordinator",
      "acoordinator@rahatsetu.org": "relief_coordinator",
      "inventory@rahatsetu.org": "inventory_manager",
      "volunteer@rahatsetu.org": "volunteer",
      "user@rahatsetu.org": "request_user",
    };

    const role = demoAccounts[normalizedEmail];

    if (!role) {
      throw new Error("Demo account not found.");
    }

    await AsyncStorage.setItem("auth_token", PREVIEW_TOKEN);
    await AsyncStorage.setItem("user_role", role);
    await AsyncStorage.setItem(PREVIEW_SESSION_KEY, role);

    return {
      token: PREVIEW_TOKEN,
      role,
    };
  },

  async register(data: {
    name: string;
    email: string;
    password: string;
    role: string;
    phone?: string;
  }) {
    if (!data.name || !data.email || !data.password) {
      throw new Error("Please complete all required fields.");
    }

    const role = data.role || "request_user";

    await AsyncStorage.setItem("auth_token", PREVIEW_TOKEN);
    await AsyncStorage.setItem("user_role", role);
    await AsyncStorage.setItem(PREVIEW_SESSION_KEY, role);

    return {
      token: PREVIEW_TOKEN,
      role,
    };
  },

  async logout() {
    await AsyncStorage.multiRemove([
      "auth_token",
      "user_role",
      PREVIEW_SESSION_KEY,
    ]);
  },

  async getStoredRole() {
    return AsyncStorage.getItem(PREVIEW_SESSION_KEY);
  },

  async getStoredToken() {
    const role = await AsyncStorage.getItem(PREVIEW_SESSION_KEY);
    return role ? PREVIEW_TOKEN : null;
  },
};

// --------------------------------------------------
// DISASTER SERVICE
// --------------------------------------------------

export const disasterService = {
  async getAll() {
    return clone(disasters);
  },

  async getById(id: string) {
    return clone(findById(disasters, id));
  },

  async create(data: any) {
    return createRecord(disasters, data);
  },

  async update(id: string, data: any) {
    return updateRecord(disasters, id, data);
  },
};

// --------------------------------------------------
// RELIEF REQUEST SERVICE
// --------------------------------------------------

export const requestService = {
  async getAll() {
    return clone(reliefRequests);
  },

  async getById(id: string) {
    return clone(findById(reliefRequests, id));
  },

  async create(data: any) {
    return createRecord(reliefRequests, data);
  },

  async update(id: string, data: any) {
    return updateRecord(reliefRequests, id, data);
  },

  async updateStatus(
    id: string,
    status: string,
    notes?: string
  ) {
    return updateRecord(reliefRequests, id, {
      status,
      notes,
    });
  },

  async getByRequester(requesterId: string) {
    return filterRecords(
      reliefRequests,
      "requesterId",
      requesterId
    );
  },

  async getByDisaster(disasterId: string) {
    return filterRecords(
      reliefRequests,
      "disasterId",
      disasterId
    );
  },
};

// --------------------------------------------------
// INVENTORY SERVICE
// --------------------------------------------------

export const inventoryService = {
  async getAll() {
    return clone(inventory);
  },

  async getById(id: string) {
    return clone(findById(inventory, id));
  },

  async create(data: any) {
    return createRecord(inventory, data);
  },

  async update(id: string, data: any) {
    return updateRecord(inventory, id, data);
  },

  async updateStock(id: string, quantity: number) {
    return updateRecord(inventory, id, { currentStock: quantity });
  },

  async getByCategory(category: string) {
    return filterRecords(inventory, "category", category);
  },

  async getByLocation(location: string) {
    return filterRecords(inventory, "location", location);
  },

  async getLowStock() {
    return clone(
      inventory.filter(
        (item) =>
          typeof item.currentStock === "number" &&
          typeof item.minStock === "number" &&
          item.currentStock <= item.minStock
      )
    );
  },
};

// --------------------------------------------------
// ALLOCATION SERVICE
// --------------------------------------------------

export const allocationService = {
  async getAll() {
    return clone(allocations);
  },

  async getById(id: string) {
    return clone(findById(allocations, id));
  },

  async create(data: any) {
    return createRecord(allocations, data);
  },

  async update(id: string, data: any) {
    return updateRecord(allocations, id, data);
  },

  async updateStatus(
    id: string,
    status: string,
    notes?: string
  ) {
    return updateRecord(allocations, id, {
      status,
      notes,
    });
  },

  async getByRequest(requestId: string) {
    return filterRecords(
      allocations,
      "requestId",
      requestId
    );
  },

  async getByItem(itemId: string) {
    return filterRecords(allocations, "itemId", itemId);
  },

  async getByStatus(status: string) {
    return filterRecords(allocations, "status", status);
  },
};

// --------------------------------------------------
// DELIVERY SERVICE
// --------------------------------------------------

export const deliveryService = {
  async getAll() {
    return clone(deliveries);
  },

  async getById(id: string) {
    return clone(findById(deliveries, id));
  },

  async create(data: any) {
    return createRecord(deliveries, data);
  },

  async update(id: string, data: any) {
    return updateRecord(deliveries, id, data);
  },

  async updateStatus(
    id: string,
    status: string,
    proofOfDelivery?: string,
    notes?: string
  ) {
    return updateRecord(deliveries, id, {
      status,
      proofOfDelivery,
      notes,
    });
  },

  async getByVolunteer(volunteerId: string) {
    return filterRecords(
      deliveries,
      "volunteerId",
      volunteerId
    );
  },

  async getByStatus(status: string) {
    return filterRecords(deliveries, "status", status);
  },
};

// --------------------------------------------------
// NOTIFICATION SERVICE
// --------------------------------------------------

export const notificationService = {
  async getAll() {
    return clone(notifications);
  },

  async markAsRead(id: string) {
    return updateRecord(notifications, id, {
      read: true,
      isRead: true,
    });
  },

  async create(data: any) {
    return createRecord(notifications, data);
  },
};

// --------------------------------------------------
// LOCAL PREVIEW DATA HELPERS
// --------------------------------------------------

export const resetPreviewData = () => {
  disasters = [];
  reliefRequests = [];
  inventory = [];
  allocations = [];
  deliveries = [];
  notifications = [];
};

export const loadPreviewData = (data: {
  disasters?: LocalRecord[];
  reliefRequests?: LocalRecord[];
  inventory?: LocalRecord[];
  allocations?: LocalRecord[];
  deliveries?: LocalRecord[];
  notifications?: LocalRecord[];
}) => {
  disasters = clone(data.disasters || []);
  reliefRequests = clone(data.reliefRequests || []);
  inventory = clone(data.inventory || []);
  allocations = clone(data.allocations || []);
  deliveries = clone(data.deliveries || []);
  notifications = clone(data.notifications || []);
};

// Load demo data on module import
import {
  demoDisasters,
  demoRequests,
  demoInventory,
  demoAllocations,
  demoDeliveries,
  demoNotifications,
} from "@/data/demoData";

loadPreviewData({
  disasters: demoDisasters as any,
  reliefRequests: demoRequests as any,
  inventory: demoInventory as any,
  allocations: demoAllocations as any,
  deliveries: demoDeliveries as any,
  notifications: demoNotifications as any,
});

export { demoNotifications };
