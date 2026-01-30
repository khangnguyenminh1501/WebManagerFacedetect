
import { Driver, SafetyEvent } from './types';
import { API_CONFIG } from './constants';

// ==================== API Response Types ====================
export interface ApiStatus {
  state: 'starting' | 'ok' | 'alert' | 'error' | string;
  countClose: number;
  alarmThreshold: number;
  updatedAt: string | null;
  lastEventTs: string | null;
}

export interface OverviewStats {
  activeDrivers: { value: string; change: string; trend: 'up' | 'down' };
  alertsToday: { value: string; change: string; trend: 'up' | 'down' };
  criticalAlerts: { value: string; change: string; trend: 'up' | 'down' };
  devicesOnline: { value: string; change: string; trend: 'up' | 'down' };
}

export interface TrendDataPoint {
  time: string;
  count: number;
}

export interface DriverAlertCount {
  name: string;
  count: number;
}

export interface RecentAlert {
  name: string;
  img: string;
  vehicle: string;
  time: string;
}

export interface EventsStats {
  alertsToday: { value: string; change: string };
  criticalLevel: { value: string; change: string };
  avgResponse: { value: string; change: string };
}

export interface CurrentUser {
  name: string;
  role: string;
  avatar: string;
}

export interface DriverStats {
  avgResponseTime: { value: string; change: string };
  alerts30Days: { value: string; status: string };
  distance: { value: string; change: string };
  complianceScore: { value: string; status: string };
}

export interface DriverFilters {
  total: number;
  highRisk: number;
}

export interface FooterStats {
  dangerCount: number;
  warningCount: number;
  normalCount: number;
  serverLatency: string;
  uptime: string;
}

// ==================== API Functions ====================

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  return response.json();
};

// Status API
export const fetchApiStatus = async (): Promise<ApiStatus> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/status`);
  return handleResponse<ApiStatus>(response);
};

// Events API
export const fetchEvents = async (): Promise<SafetyEvent[]> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/events`);
  return handleResponse<SafetyEvent[]>(response);
};

// Drivers API
export const fetchDrivers = async (): Promise<Driver[]> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/drivers`);
  return handleResponse<Driver[]>(response);
};

export const fetchDriverById = async (id: string): Promise<Driver> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/drivers/${id}`);
  return handleResponse<Driver>(response);
};

export const fetchDriverStats = async (driverId: string): Promise<DriverStats> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/drivers/${driverId}/stats`);
  return handleResponse<DriverStats>(response);
};

export const fetchDriverFilters = async (): Promise<DriverFilters> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/drivers/filters`);
  return handleResponse<DriverFilters>(response);
};

// Overview API
export const fetchOverviewStats = async (): Promise<OverviewStats> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/overview/stats`);
  return handleResponse<OverviewStats>(response);
};

export const fetchTrendData = async (): Promise<TrendDataPoint[]> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/overview/trend`);
  return handleResponse<TrendDataPoint[]>(response);
};

export const fetchTopDriversAlerts = async (): Promise<DriverAlertCount[]> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/overview/top-drivers`);
  return handleResponse<DriverAlertCount[]>(response);
};

export const fetchRecentAlerts = async (): Promise<RecentAlert[]> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/overview/recent-alerts`);
  return handleResponse<RecentAlert[]>(response);
};

// Events Page API
export const fetchEventsStats = async (): Promise<EventsStats> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/events/stats`);
  return handleResponse<EventsStats>(response);
};

// User API
export const fetchCurrentUser = async (): Promise<CurrentUser> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/user/current`);
  return handleResponse<CurrentUser>(response);
};

// Live Monitoring API
export const fetchFleetCount = async (): Promise<number> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/fleet/count`);
  const data = await handleResponse<{ count: number }>(response);
  return data.count;
};

export const fetchFooterStats = async (): Promise<FooterStats> => {
  const response = await fetch(`${API_CONFIG.BASE_URL}/monitoring/footer-stats`);
  return handleResponse<FooterStats>(response);
};

