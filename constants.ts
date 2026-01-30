
import { NavItem } from './types';

// ==================== API Configuration ====================
export const API_CONFIG = {
  BASE_URL: 'http://localhost:8000',
  POLLING_INTERVAL: 2000, // milliseconds
};

// ==================== Navigation ====================
export const NAV_ITEMS: NavItem[] = [
  { path: '/', icon: 'dashboard', label: 'Tổng quan' },
  { path: '/live', icon: 'sensors', label: 'Giám sát trực tuyến' },
  { path: '/events', icon: 'warning', label: 'Cảnh báo/Sự kiện' },
  { path: '/trips', icon: 'route', label: 'Chuyến đi' },
  { path: '/drivers', icon: 'airline_seat_recline_normal', label: 'Tài xế' },
  { path: '/vehicles', icon: 'local_shipping', label: 'Phương tiện' },
  { path: '/rules', icon: 'gavel', label: 'Quy tắc' },
  { path: '/reports', icon: 'bar_chart', label: 'Báo cáo' },
  { path: '/settings', icon: 'settings', label: 'Cài đặt' },
];

// ==================== Page Names ====================
export const PAGE_NAMES = {
  OVERVIEW: 'Bảng điều khiển Tổng quan',
  LIVE_MONITORING: 'Giám sát trực tuyến',
  EVENTS: 'Lịch sử Cảnh báo & Sự kiện',
  DRIVER_MANAGEMENT: 'Quản lý Tài xế',
  TRIPS: 'Quản lý Chuyến đi',
  VEHICLES: 'Phương tiện & Thiết bị',
  RULES: 'Cấu hình Quy tắc',
  REPORTS: 'Báo cáo & Phân tích',
  SETTINGS: 'Cài đặt Hệ thống',
};

// ==================== App Info ====================
export const APP_INFO = {
  NAME: 'VisionDrive',
  SUBTITLE: 'Giám sát doanh nghiệp',
};

// ==================== UI Texts ====================
export const UI_TEXTS = {
  SEARCH_PLACEHOLDER: 'Tìm kiếm tài xế hoặc phương tiện...',
  SEARCH_DRIVER_PLACEHOLDER: 'Tìm tài xế...',
  TIME_FILTER_DEFAULT: '24 Giờ Qua',
  
  // Live Monitoring Status
  STATUS_DISCONNECTED: 'Mất kết nối AI',
  STATUS_DANGER: 'NGUY HIỂM',
  STATUS_LIVE: 'TRỰC TIẾP',
  STATUS_STARTING: 'Đang khởi động',
  
  // Driver Status
  DRIVER_STATUS_DRIVING: 'ĐANG LÁI',
  DRIVER_STATUS_RESTING: 'ĐANG NGHỈ',
  DRIVER_STATUS_ALERT: 'NGUY HIỂM',
  DRIVER_STATUS_NORMAL: 'Bình thường',
  
  // Alert Levels
  ALERT_LEVEL_HIGH: 'Nguy hiểm',
  ALERT_LEVEL_MEDIUM: 'Cảnh báo',
  ALERT_LEVEL_HIGH_STATUS: 'Nguy hiểm cao',
  
  // Event Status
  EVENT_STATUS_NEW: 'Mới',
  EVENT_STATUS_RESOLVED: 'Đã xử lý',
  
  // Safety Status
  SAFETY_STATUS_NEED_ATTENTION: 'Cần chú ý',
  SAFETY_STATUS_SAFE: 'An toàn',
  
  // Buttons
  BTN_CONTACT: 'Liên hệ',
  BTN_CONTACT_NOW: 'Liên hệ ngay',
  BTN_PROCESS: 'Xử lý',
  BTN_VIEW_DETAILS: 'Xem chi tiết',
  BTN_VIEW_ALL_ALERTS: 'Xem tất cả cảnh báo',
  BTN_EXPORT_REPORT: 'Xuất báo cáo',
  BTN_ADD_NEW: 'Thêm mới',
  BTN_SEND_ALERT: 'Gửi lệnh cảnh báo',
  BTN_MARK_FALSE_POSITIVE: 'Đánh dấu là lỗi giả',
  BTN_HISTORY: 'Nhật ký',
  
  // Labels
  LABEL_ALL: 'Tất cả',
  LABEL_HIGH_RISK: 'Rủi ro cao',
  LABEL_TIME_RANGE: 'Khoảng thời gian',
  LABEL_STATUS_NEW: 'Trạng thái: Mới',
  LABEL_SORT_BY_DANGER: 'Sắp xếp theo mức độ nguy hiểm',
  LABEL_LATEST: 'Mới nhất',
  LABEL_LIVE_EVENT_STREAM: 'Luồng sự kiện trực tiếp',
  LABEL_ACTIVE_FLEET: 'Đội xe đang hoạt động',
  LABEL_DRIVER_LIST: 'Danh sách Tài xế',
  LABEL_EVENT_DETAILS: 'Chi tiết sự kiện',
  LABEL_SAFETY_PERFORMANCE_CHART: 'Biểu đồ hiệu suất an toàn',
  LABEL_CHART_LOADING: 'Biểu đồ chi tiết đang được tải...',
  
  // Messages
  MSG_AI_NOT_CONNECTED: 'Chưa kết nối AI service',
  MSG_AI_HINT: 'Hãy chạy FaceDetection API tại',
  MSG_NO_EVENTS: 'Chưa có sự kiện',
  MSG_MONITORING_ACTIVE: 'Hệ thống đang giám sát. Khi phát hiện buồn ngủ sẽ xuất hiện ở đây.',
  MSG_FEATURE_IN_DEVELOPMENT: 'Tính năng này hiện đang được phát triển trong phiên bản prototype này.',
  MSG_LOADING: 'Đang tải...',
  MSG_NO_DATA: 'Không có dữ liệu',
  MSG_ERROR: 'Đã xảy ra lỗi khi tải dữ liệu',
  MSG_NO_DRIVERS: 'Chưa có tài xế nào',
  MSG_SELECT_DRIVER: 'Vui lòng chọn một tài xế',
  
  // Event Details
  EVENT_DETAIL_EYE_CLOSE_DURATION: 'Thời lượng nhắm mắt',
  EVENT_DETAIL_SPEED: 'Vận tốc',
  EVENT_DETAIL_AI_ANALYSIS: 'AI Analysis',
  
  // Table Headers
  TABLE_HEADER_STATUS: 'Trạng thái',
  TABLE_HEADER_DRIVER_NAME: 'Tên tài xế',
  TABLE_HEADER_DRIVER: 'Tài xế',
  TABLE_HEADER_PLATE: 'Biển số',
  TABLE_HEADER_VEHICLE: 'Xe',
  TABLE_HEADER_LAST_ALERT: 'Cảnh báo cuối',
  TABLE_HEADER_CONTINUOUS_DRIVING: 'Lái xe liên tục',
  TABLE_HEADER_CONNECTION: 'Kết nối',
  TABLE_HEADER_TIME: 'Thời gian',
  TABLE_HEADER_LEVEL: 'Mức độ',
  TABLE_HEADER_EVENT: 'Sự kiện',
  TABLE_HEADER_QUICK_ACTIONS: 'Hành động nhanh',
};

// ==================== Overview Labels ====================
export const OVERVIEW_LABELS = {
  STATS: [
    { key: 'activeDrivers', label: 'Tài xế đang hoạt động', icon: 'groups', color: 'text-primary' },
    { key: 'alertsToday', label: 'Cảnh báo hôm nay', icon: 'notification_important', color: 'text-amber-500' },
    { key: 'criticalAlerts', label: 'Cảnh báo nguy hiểm chưa xử lý', icon: 'priority_high', color: 'text-red-500', highlight: true },
    { key: 'devicesOnline', label: '% Thiết bị trực tuyến', icon: 'sensors', color: 'text-emerald-500' },
  ],
  CHART_TITLES: {
    TREND: 'Cảnh báo theo thời gian (Xu hướng 24h)',
    TREND_SUBTITLE: 'Tổng số cảnh báo được ghi nhận hôm nay',
    TOP_DRIVERS: 'Top 10 tài xế có nhiều cảnh báo',
    TOP_DRIVERS_SUBTITLE: 'Xếp hạng theo tần suất cảnh báo trong tuần này',
    RECENT_ALERTS: 'Cảnh báo nguy hiểm gần đây',
  },
};

// ==================== Events Labels ====================
export const EVENTS_LABELS = {
  STATS: [
    { key: 'alertsToday', label: 'Cảnh báo hôm nay', color: 'text-slate-900' },
    { key: 'criticalLevel', label: 'Mức nguy hiểm', color: 'text-red-600' },
    { key: 'avgResponse', label: 'Phản hồi TB', color: 'text-slate-900' },
  ],
  PAGE_SUBTITLE: 'Quản lý và giám sát các sự cố an toàn giao thông theo thời gian thực.',
};

// ==================== Driver Stats Labels ====================
export const DRIVER_STATS_LABELS = [
  { key: 'avgResponseTime', label: 'Thời gian phản hồi TB', color: 'text-red-500', icon: 'schedule' },
  { key: 'alerts30Days', label: 'Cảnh báo (30 ngày)', color: 'text-yellow-500', icon: 'warning' },
  { key: 'distance', label: 'Quãng đường', color: 'text-emerald-500', icon: 'distance' },
  { key: 'complianceScore', label: 'Điểm tuân thủ', color: 'text-emerald-500', icon: 'verified_user' },
];

// ==================== Risk Score Thresholds ====================
export const RISK_THRESHOLDS = {
  HIGH: 70,
  MEDIUM: 30,
};

// ==================== Chart Colors ====================
export const CHART_COLORS = {
  PRIMARY: '#1152d4',
  AXIS_STROKE: '#94a3b8',
  TOOLTIP_BG: '#1e293b',
};

// ==================== Default User (fallback khi chưa có API) ====================
export const DEFAULT_USER = {
  name: 'Đang tải...',
  role: '',
  avatar: '',
};
