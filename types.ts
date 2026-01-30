
export enum AlertLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface Driver {
  id: string;
  name: string;
  code: string;
  avatar: string;
  active: boolean;
  shiftHours: string;
  riskScore: number;
  vehicleId: string;
  status: 'active' | 'resting' | 'alert';
}

export interface SafetyEvent {
  id: string;
  timestamp: string;
  level: AlertLevel;
  driverName: string;
  driverId: string;
  vehiclePlate: string;
  eventType: string;
  duration?: string;
  speed?: number;
  status: 'new' | 'resolved' | 'processing';
}

export interface NavItem {
  path: string;
  icon: string;
  label: string;
}
