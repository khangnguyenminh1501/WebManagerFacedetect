
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import {
  PAGE_NAMES,
  DRIVER_STATS_LABELS,
  RISK_THRESHOLDS,
  UI_TEXTS,
} from '../constants';
import {
  fetchDrivers,
  fetchDriverStats,
  fetchDriverFilters,
  DriverStats,
  DriverFilters,
} from '../api';
import { Driver } from '../types';

const DriverManagement: React.FC = () => {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [driverStats, setDriverStats] = useState<DriverStats | null>(null);
  const [filters, setFilters] = useState<DriverFilters | null>(null);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [driversData, filtersData] = await Promise.all([
          fetchDrivers(),
          fetchDriverFilters(),
        ]);
        
        setDrivers(Array.isArray(driversData) ? driversData : []);
        setFilters(filtersData);
        
        if (driversData.length > 0) {
          setSelectedDriver(driversData[0]);
        }
      } catch (err) {
        setError(UI_TEXTS.MSG_ERROR);
        console.error('Failed to load drivers data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  useEffect(() => {
    const loadDriverStats = async () => {
      if (!selectedDriver) return;
      
      try {
        setStatsLoading(true);
        const stats = await fetchDriverStats(selectedDriver.id);
        setDriverStats(stats);
      } catch (err) {
        console.error('Failed to load driver stats:', err);
        setDriverStats(null);
      } finally {
        setStatsLoading(false);
      }
    };

    loadDriverStats();
  }, [selectedDriver]);

  const getStatValue = (key: string): { value: string; status: string } => {
    if (!driverStats) return { value: '-', status: '-' };
    const statMap: Record<string, { value: string; status: string }> = {
      avgResponseTime: { value: driverStats.avgResponseTime.value, status: driverStats.avgResponseTime.change },
      alerts30Days: { value: driverStats.alerts30Days.value, status: driverStats.alerts30Days.status },
      distance: { value: driverStats.distance.value, status: driverStats.distance.change },
      complianceScore: { value: driverStats.complianceScore.value, status: driverStats.complianceScore.status },
    };
    return statMap[key] || { value: '-', status: '-' };
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Header title={PAGE_NAMES.DRIVER_MANAGEMENT} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
            <p className="mt-4 text-slate-500">{UI_TEXTS.MSG_LOADING}</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Header title={PAGE_NAMES.DRIVER_MANAGEMENT} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <span className="material-symbols-outlined text-4xl text-red-500">error</span>
            <p className="mt-4 text-red-500">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
      <Header title={PAGE_NAMES.DRIVER_MANAGEMENT} />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-96 border-r border-slate-200 dark:border-border-dark flex flex-col bg-white dark:bg-background-dark shrink-0 overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-border-dark space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold">{UI_TEXTS.LABEL_DRIVER_LIST}</h1>
              <button className="bg-primary text-white px-3 py-1.5 rounded-lg text-sm font-bold flex items-center gap-1 shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-sm">add</span> {UI_TEXTS.BTN_ADD_NEW}
              </button>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold border border-primary/20">
                {UI_TEXTS.LABEL_ALL} ({filters?.total ?? drivers.length})
              </button>
              <button className="flex-1 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg text-xs font-bold">
                {UI_TEXTS.LABEL_HIGH_RISK} ({filters?.highRisk ?? 0})
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {drivers.length === 0 ? (
              <div className="p-8 text-center text-slate-400">
                {UI_TEXTS.MSG_NO_DRIVERS}
              </div>
            ) : (
              drivers.map((driver) => (
                <div 
                  key={driver.id} 
                  onClick={() => setSelectedDriver(driver)}
                  className={`p-4 border-b border-slate-200 dark:border-border-dark cursor-pointer transition-all ${
                    selectedDriver?.id === driver.id 
                      ? 'bg-primary/5 dark:bg-primary/10 border-l-4 border-l-primary' 
                      : 'hover:bg-slate-50 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative shrink-0">
                      {driver.avatar ? (
                        <div className="size-12 rounded-full bg-slate-300 bg-cover" style={{backgroundImage: `url(${driver.avatar})`}}></div>
                      ) : (
                        <div className="size-12 rounded-full bg-slate-300 flex items-center justify-center">
                          <span className="material-symbols-outlined text-slate-500">person</span>
                        </div>
                      )}
                      <div className={`absolute bottom-0 right-0 size-3 border-2 border-white dark:border-background-dark rounded-full ${driver.active ? 'bg-green-500' : 'bg-slate-400'}`}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-sm truncate">{driver.name}</p>
                        <p className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded shrink-0">{driver.code}</p>
                      </div>
                      <p className="text-xs text-slate-500">{driver.shiftHours}</p>
                    </div>
                    <div className="relative size-10 flex items-center justify-center shrink-0">
                      <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                        <circle className="stroke-slate-200 dark:stroke-slate-700" cx="18" cy="18" fill="none" r="16" strokeWidth="3"></circle>
                        <circle 
                          className={driver.riskScore > RISK_THRESHOLDS.HIGH ? 'stroke-red-500' : (driver.riskScore > RISK_THRESHOLDS.MEDIUM ? 'stroke-yellow-500' : 'stroke-green-500')} 
                          cx="18" cy="18" fill="none" r="16" 
                          strokeDasharray={`${driver.riskScore}, 100`} 
                          strokeWidth="3"
                          strokeLinecap="round"
                        ></circle>
                      </svg>
                      <span className={`absolute text-[10px] font-bold ${driver.riskScore > RISK_THRESHOLDS.HIGH ? 'text-red-500' : (driver.riskScore > RISK_THRESHOLDS.MEDIUM ? 'text-yellow-500' : 'text-green-500')}`}>
                        {driver.riskScore}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </aside>
        <main className="flex-1 bg-slate-50 dark:bg-background-dark p-8 overflow-y-auto custom-scrollbar space-y-8">
          {selectedDriver ? (
            <>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex items-center gap-6">
                  {selectedDriver.avatar ? (
                    <div className="size-24 rounded-2xl bg-slate-300 shadow-xl overflow-hidden border-4 border-white dark:border-slate-800 shrink-0 bg-cover bg-center" style={{backgroundImage: `url(${selectedDriver.avatar})`}}></div>
                  ) : (
                    <div className="size-24 rounded-2xl bg-slate-300 shadow-xl overflow-hidden border-4 border-white dark:border-slate-800 shrink-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-4xl text-slate-500">person</span>
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-4xl font-black">{selectedDriver.name}</h2>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border uppercase tracking-widest ${
                        selectedDriver.riskScore > RISK_THRESHOLDS.HIGH ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                      }`}>
                        {selectedDriver.riskScore > RISK_THRESHOLDS.HIGH ? UI_TEXTS.SAFETY_STATUS_NEED_ATTENTION : UI_TEXTS.SAFETY_STATUS_SAFE}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Mã NV: {selectedDriver.code} • Phương tiện: {selectedDriver.vehicleId}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-lg">call</span> {UI_TEXTS.BTN_CONTACT}
                  </button>
                  <button className="px-5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-lg">history</span> {UI_TEXTS.BTN_HISTORY}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {DRIVER_STATS_LABELS.map((stat, idx) => {
                  const data = getStatValue(stat.key);
                  return (
                    <div key={idx} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
                      <div className="flex items-center gap-2 text-slate-500 mb-3">
                        <span className="material-symbols-outlined text-xl">{stat.icon}</span>
                        <span className="text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                      </div>
                      {statsLoading ? (
                        <div className="animate-pulse">
                          <div className="h-8 bg-slate-200 rounded w-20"></div>
                        </div>
                      ) : (
                        <>
                          <p className="text-3xl font-black">{data.value}</p>
                          <div className={`mt-2 flex items-center text-xs font-bold ${stat.color}`}>{data.status}</div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h3 className="text-lg font-bold mb-6">{UI_TEXTS.LABEL_SAFETY_PERFORMANCE_CHART}</h3>
                <div className="h-64 bg-slate-50 dark:bg-slate-800/50 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-700">
                  <p className="text-slate-400 text-sm font-medium">{UI_TEXTS.LABEL_CHART_LOADING}</p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-slate-400">
                <span className="material-symbols-outlined text-4xl">person_search</span>
                <p className="mt-4">{UI_TEXTS.MSG_SELECT_DRIVER}</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default DriverManagement;
