
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import {
  PAGE_NAMES,
  OVERVIEW_LABELS,
  CHART_COLORS,
  UI_TEXTS,
} from '../constants';
import {
  fetchOverviewStats,
  fetchTrendData,
  fetchTopDriversAlerts,
  fetchRecentAlerts,
  OverviewStats,
  TrendDataPoint,
  DriverAlertCount,
  RecentAlert,
} from '../api';

const Overview: React.FC = () => {
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [trendData, setTrendData] = useState<TrendDataPoint[]>([]);
  const [driversData, setDriversData] = useState<DriverAlertCount[]>([]);
  const [recentAlerts, setRecentAlerts] = useState<RecentAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [statsData, trend, drivers, alerts] = await Promise.all([
          fetchOverviewStats(),
          fetchTrendData(),
          fetchTopDriversAlerts(),
          fetchRecentAlerts(),
        ]);
        
        setStats(statsData);
        setTrendData(trend);
        setDriversData(drivers);
        setRecentAlerts(alerts);
      } catch (err) {
        setError(UI_TEXTS.MSG_ERROR);
        console.error('Failed to load overview data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getStatValue = (key: string): { value: string; change: string; trend: 'up' | 'down' } => {
    if (!stats) return { value: '-', change: '-', trend: 'up' };
    const statMap: Record<string, { value: string; change: string; trend: 'up' | 'down' }> = {
      activeDrivers: stats.activeDrivers,
      alertsToday: stats.alertsToday,
      criticalAlerts: stats.criticalAlerts,
      devicesOnline: stats.devicesOnline,
    };
    return statMap[key] || { value: '-', change: '-', trend: 'up' };
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <Header title={PAGE_NAMES.OVERVIEW} />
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
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
        <Header title={PAGE_NAMES.OVERVIEW} />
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
    <div className="flex-1 flex flex-col min-h-screen overflow-y-auto">
      <Header title={PAGE_NAMES.OVERVIEW} />
      <div className="p-8 space-y-8 max-w-[1440px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {OVERVIEW_LABELS.STATS.map((stat, i) => {
            const data = getStatValue(stat.key);
            return (
              <div key={i} className={`bg-white dark:bg-slate-900 border rounded-xl p-6 shadow-sm transition-all hover:shadow-md ${stat.highlight ? 'border-red-500/20 dark:border-red-500/30' : 'border-slate-200 dark:border-slate-800'}`}>
                <div className="flex justify-between items-start mb-4">
                  <p className={`text-sm font-medium ${stat.highlight ? 'text-red-600 dark:text-red-400' : 'text-slate-500 dark:text-slate-400'}`}>{stat.label}</p>
                  <span className={`material-symbols-outlined ${stat.color} ${stat.highlight ? 'filled-icon animate-pulse' : ''}`}>{stat.icon}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <h3 className={`text-3xl font-bold ${stat.highlight ? 'text-red-600 dark:text-red-500' : ''}`}>{data.value}</h3>
                  <span className={`text-xs font-semibold flex items-center ${data.trend === 'up' ? 'text-emerald-500' : 'text-orange-500'}`}>
                    {data.change} <span className="material-symbols-outlined text-xs">{data.trend === 'up' ? 'trending_up' : 'trending_down'}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="text-base font-bold">{OVERVIEW_LABELS.CHART_TITLES.TREND}</h4>
                <p className="text-sm text-slate-500">{OVERVIEW_LABELS.CHART_TITLES.TREND_SUBTITLE}</p>
              </div>
              <span className="material-symbols-outlined text-slate-400 cursor-pointer">more_horiz</span>
            </div>
            <div className="h-64 w-full">
              {trendData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={CHART_COLORS.PRIMARY} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={CHART_COLORS.PRIMARY} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="time" stroke={CHART_COLORS.AXIS_STROKE} fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: CHART_COLORS.TOOLTIP_BG, border: 'none', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="count" stroke={CHART_COLORS.PRIMARY} strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                  {UI_TEXTS.MSG_NO_DATA}
                </div>
              )}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h4 className="text-base font-bold">{OVERVIEW_LABELS.CHART_TITLES.TOP_DRIVERS}</h4>
                <p className="text-sm text-slate-500">{OVERVIEW_LABELS.CHART_TITLES.TOP_DRIVERS_SUBTITLE}</p>
              </div>
              <span className="material-symbols-outlined text-slate-400 cursor-pointer">more_horiz</span>
            </div>
            <div className="h-64 w-full">
              {driversData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={driversData}>
                    <XAxis dataKey="name" stroke={CHART_COLORS.AXIS_STROKE} fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ backgroundColor: CHART_COLORS.TOOLTIP_BG, border: 'none', borderRadius: '8px', color: '#fff' }}
                    />
                    <Bar dataKey="count" fill={CHART_COLORS.PRIMARY} radius={[4, 4, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400">
                  {UI_TEXTS.MSG_NO_DATA}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <h4 className="text-base font-bold">{OVERVIEW_LABELS.CHART_TITLES.RECENT_ALERTS}</h4>
            <Link to="/events" className="text-sm font-semibold text-primary">{UI_TEXTS.BTN_VIEW_ALL_ALERTS}</Link>
          </div>
          <div className="overflow-x-auto">
            {recentAlerts.length > 0 ? (
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">{UI_TEXTS.TABLE_HEADER_DRIVER}</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">{UI_TEXTS.TABLE_HEADER_VEHICLE}</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">{UI_TEXTS.TABLE_HEADER_TIME}</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">{UI_TEXTS.TABLE_HEADER_STATUS}</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">{UI_TEXTS.TABLE_HEADER_QUICK_ACTIONS}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {recentAlerts.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors cursor-pointer">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="size-8 rounded-full bg-slate-200 bg-cover bg-center" style={{backgroundImage: `url(${row.img})`}}></div>
                          <span className="text-sm font-semibold">{row.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{row.vehicle}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{row.time}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded-full bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold flex items-center gap-1 w-fit">
                          <span className="size-1.5 rounded-full bg-red-600 dark:bg-red-500"></span>
                          {UI_TEXTS.ALERT_LEVEL_HIGH_STATUS}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="px-3 py-1.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">{UI_TEXTS.BTN_CONTACT}</button>
                          <button className="px-3 py-1.5 rounded bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">{UI_TEXTS.BTN_PROCESS}</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="p-8 text-center text-slate-400">
                {UI_TEXTS.MSG_NO_DATA}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
