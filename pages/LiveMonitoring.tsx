
import React, { useEffect, useMemo, useState } from 'react';
import {
  API_CONFIG,
  UI_TEXTS,
  RISK_THRESHOLDS,
} from '../constants';
import {
  fetchApiStatus,
  fetchEvents,
  fetchDrivers,
  fetchFleetCount,
  fetchFooterStats,
  ApiStatus,
  FooterStats,
} from '../api';
import type { SafetyEvent, Driver } from '../types';

const LiveMonitoring: React.FC = () => {
  const [events, setEvents] = useState<SafetyEvent[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [apiStatus, setApiStatus] = useState<ApiStatus | null>(null);
  const [apiOnline, setApiOnline] = useState<boolean>(true);
  const [fleetCount, setFleetCount] = useState<number>(0);
  const [footerStats, setFooterStats] = useState<FooterStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    const fetchAll = async () => {
      try {
        const [statusRes, eventsRes, driversRes, fleetRes, footerRes] = await Promise.allSettled([
          fetchApiStatus(),
          fetchEvents(),
          fetchDrivers(),
          fetchFleetCount(),
          fetchFooterStats(),
        ]);

        if (!alive) return;

        if (statusRes.status === 'fulfilled') {
          setApiStatus(statusRes.value);
        }
        
        if (eventsRes.status === 'fulfilled') {
          setEvents(Array.isArray(eventsRes.value) ? eventsRes.value : []);
        }
        
        if (driversRes.status === 'fulfilled') {
          setDrivers(Array.isArray(driversRes.value) ? driversRes.value : []);
        }
        
        if (fleetRes.status === 'fulfilled') {
          setFleetCount(fleetRes.value);
        }
        
        if (footerRes.status === 'fulfilled') {
          setFooterStats(footerRes.value);
        }

        setApiOnline(true);
        setLoading(false);
      } catch {
        if (!alive) return;
        setApiOnline(false);
        setLoading(false);
      }
    };

    fetchAll();
    const id = window.setInterval(fetchAll, API_CONFIG.POLLING_INTERVAL);

    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);

  const liveBadge = useMemo(() => {
    if (!apiOnline) return { text: UI_TEXTS.STATUS_DISCONNECTED, cls: 'bg-slate-500/10 text-slate-500', dot: 'bg-slate-500' };
    if (apiStatus?.state === 'alert') return { text: UI_TEXTS.STATUS_DANGER, cls: 'bg-red-500/10 text-red-500', dot: 'bg-red-500' };
    if (apiStatus?.state === 'ok') return { text: UI_TEXTS.STATUS_LIVE, cls: 'bg-emerald-500/10 text-emerald-500', dot: 'bg-emerald-500' };
    return { text: UI_TEXTS.STATUS_STARTING, cls: 'bg-amber-500/10 text-amber-500', dot: 'bg-amber-500' };
  }, [apiOnline, apiStatus]);

  return (
    <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e5e7eb] dark:border-[#232f48] bg-background-light dark:bg-background-dark px-6 py-3">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4 text-primary">
            <span className="material-symbols-outlined text-3xl">monitoring</span>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight">Giám sát trực tuyến</h2>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${liveBadge.cls}`}>
            <span className={`size-2 rounded-full ${liveBadge.dot} ${apiOnline ? 'animate-pulse' : ''}`}></span>
            <span className="text-xs font-bold uppercase">{liveBadge.text}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
             <div className="relative w-64">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                <input className="w-full bg-slate-200 dark:bg-[#232f48] border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary text-sm" placeholder={UI_TEXTS.SEARCH_DRIVER_PLACEHOLDER} />
            </div>
        </div>
      </header>
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-[2] overflow-y-auto border-r border-slate-200 dark:border-[#232f48] p-6 custom-scrollbar">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold dark:text-white">{UI_TEXTS.LABEL_ACTIVE_FLEET} ({fleetCount || drivers.length})</h2>
            <div className="flex gap-2 text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:text-primary">
              <span>{UI_TEXTS.LABEL_SORT_BY_DANGER}</span>
              <span className="material-symbols-outlined text-sm">sort</span>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-[#324467] bg-white dark:bg-[#111722]">
            {loading ? (
              <div className="p-8 text-center">
                <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
                <p className="mt-4 text-slate-500">{UI_TEXTS.MSG_LOADING}</p>
              </div>
            ) : drivers.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                {UI_TEXTS.MSG_NO_DRIVERS}
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 dark:bg-[#192233] sticky top-0 z-10">
                  <tr className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase">
                    <th className="px-4 py-3">{UI_TEXTS.TABLE_HEADER_STATUS}</th>
                    <th className="px-4 py-3">{UI_TEXTS.TABLE_HEADER_DRIVER_NAME}</th>
                    <th className="px-4 py-3">{UI_TEXTS.TABLE_HEADER_PLATE}</th>
                    <th className="px-4 py-3">{UI_TEXTS.TABLE_HEADER_LAST_ALERT}</th>
                    <th className="px-4 py-3">{UI_TEXTS.TABLE_HEADER_CONTINUOUS_DRIVING}</th>
                    <th className="px-4 py-3 text-center">{UI_TEXTS.TABLE_HEADER_CONNECTION}</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((driver) => (
                    <tr key={driver.id} className="border-t border-slate-100 dark:border-[#324467] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group cursor-pointer">
                      <td className="px-4 py-4">
                        {driver.status === 'alert' ? (
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500 text-white font-bold text-[10px] w-fit shadow-lg shadow-red-500/20">
                            <span className="material-symbols-outlined text-sm">error</span> {UI_TEXTS.DRIVER_STATUS_ALERT}
                          </div>
                        ) : (
                          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${driver.status === 'active' ? 'bg-emerald-500' : 'bg-slate-500'} text-white font-bold text-[10px] w-fit`}>
                            <span className="material-symbols-outlined text-sm">{driver.status === 'active' ? 'check_circle' : 'bedtime'}</span>
                            {driver.status === 'active' ? UI_TEXTS.DRIVER_STATUS_DRIVING : UI_TEXTS.DRIVER_STATUS_RESTING}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {driver.avatar && (
                            <div className="size-8 rounded-full bg-slate-300 bg-cover" style={{backgroundImage: `url(${driver.avatar})`}}></div>
                          )}
                          <span className="font-semibold text-sm">{driver.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-slate-500 dark:text-[#92a4c9] font-mono text-sm">{driver.vehicleId}</td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col">
                          <span className={`text-sm font-medium ${driver.status === 'alert' ? 'text-red-500' : 'text-slate-600 dark:text-slate-400'}`}>
                            {driver.status === 'alert' ? 'Buồn ngủ cấp độ 3' : UI_TEXTS.DRIVER_STATUS_NORMAL}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-24 overflow-hidden rounded-full bg-slate-200 dark:bg-[#324467]">
                            <div 
                              className={`h-1.5 rounded-full ${driver.riskScore > RISK_THRESHOLDS.HIGH ? 'bg-red-500' : 'bg-primary'}`} 
                              style={{width: `${driver.riskScore}%`}}
                            ></div>
                          </div>
                          <p className="text-slate-900 dark:text-white text-xs font-bold">{driver.shiftHours}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className={`material-symbols-outlined ${driver.status === 'alert' ? 'text-red-500 animate-pulse' : 'text-emerald-500'}`}>
                          {driver.status === 'alert' ? 'signal_cellular_0_bar' : 'signal_cellular_4_bar'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
        <aside className="flex-1 bg-slate-50 dark:bg-[#0f141e] overflow-y-auto flex flex-col border-l border-slate-200 dark:border-slate-800 custom-scrollbar">
          <div className="px-6 py-5 sticky top-0 bg-slate-50 dark:bg-[#0f141e] z-10 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold dark:text-white">
                {UI_TEXTS.LABEL_LIVE_EVENT_STREAM}
              </h3>
              <div className="flex items-center gap-3">
                <span className="text-xs font-normal text-slate-500">{UI_TEXTS.LABEL_LATEST}</span>
                <button
                  onClick={async () => {
                    if (!window.confirm('Xóa toàn bộ sự kiện trong database?')) return;
                    try {
                      await fetch(`${API_CONFIG.BASE_URL}/events?all=true`, { method: 'DELETE' });
                      const fresh = await fetchEvents();
                      setEvents(Array.isArray(fresh) ? fresh : []);
                    } catch (e) {
                      console.error('Failed to clear events', e);
                    }
                  }}
                  className="text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg bg-red-500/10 text-red-600 hover:bg-red-500/20 border border-red-500/20"
                  title="Xóa sự kiện (dọn database)"
                >
                  Xóa log
                </button>
              </div>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {!apiOnline ? (
              <div className="p-4 rounded-xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700">
                <p className="text-sm font-bold dark:text-white">{UI_TEXTS.MSG_AI_NOT_CONNECTED}</p>
                <p className="text-xs text-slate-500 mt-1">{UI_TEXTS.MSG_AI_HINT} <span className="font-mono">{API_CONFIG.BASE_URL}</span>.</p>
              </div>
            ) : events.length === 0 ? (
              <div className="p-4 rounded-xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700">
                <p className="text-sm font-bold dark:text-white">{UI_TEXTS.MSG_NO_EVENTS}</p>
                <p className="text-xs text-slate-500 mt-1">{UI_TEXTS.MSG_MONITORING_ACTIVE}</p>
              </div>
            ) : (
              events.slice(0, 10).map((evt) => (
                <div key={evt.id} className={`p-4 rounded-xl bg-white dark:bg-[#1e293b] border-l-4 ${evt.level === 'CRITICAL' || evt.level === 'HIGH' ? 'border-red-500' : 'border-amber-500'} shadow-sm transition-transform hover:scale-[1.01] cursor-pointer`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${evt.level === 'CRITICAL' || evt.level === 'HIGH' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'}`}>
                        <span className="material-symbols-outlined text-lg">visibility_off</span>
                      </div>
                      <span className="text-sm font-bold dark:text-white">{evt.eventType}</span>
                    </div>
                    <span className="text-[10px] font-medium text-slate-500 uppercase">{evt.timestamp?.slice(11, 19) ?? '—'}</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">
                    {UI_TEXTS.TABLE_HEADER_DRIVER}:{' '}
                    <span className="text-slate-900 dark:text-slate-200 font-semibold">{evt.driverName}</span>{' '}
                    ({evt.vehiclePlate})
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="py-1.5 bg-red-500 text-white text-[10px] font-bold rounded-lg hover:bg-red-600 uppercase transition-colors">{UI_TEXTS.BTN_CONTACT_NOW}</button>
                    <button className="py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-lg hover:bg-slate-200 uppercase transition-colors">{UI_TEXTS.BTN_VIEW_DETAILS}</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
      <footer className="h-10 bg-white dark:bg-[#192233] border-t border-slate-200 dark:border-[#232f48] px-6 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-[#92a4c9] shrink-0">
        <div className="flex gap-6">
          <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-red-500 animate-ping"></span> {footerStats?.dangerCount ?? 0} Nguy hiểm</span>
          <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-amber-500"></span> {footerStats?.warningCount ?? 0} Cảnh báo</span>
          <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-500"></span> {footerStats?.normalCount ?? 0} Bình thường</span>
        </div>
        <div className="flex gap-4">
          <span>Độ trễ máy chủ: <span className="text-emerald-500">{footerStats?.serverLatency ?? '-'}</span></span>
          <span>Uptime: {footerStats?.uptime ?? '-'}</span>
        </div>
      </footer>
    </div>
  );
};

export default LiveMonitoring;
