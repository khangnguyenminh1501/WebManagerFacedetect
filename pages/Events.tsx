
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import {
  PAGE_NAMES,
  EVENTS_LABELS,
  UI_TEXTS,
} from '../constants';
import {
  fetchEvents,
  fetchEventsStats,
  EventsStats,
} from '../api';
import { AlertLevel, SafetyEvent } from '../types';

const Events: React.FC = () => {
  const [events, setEvents] = useState<SafetyEvent[]>([]);
  const [stats, setStats] = useState<EventsStats | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<SafetyEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [eventsData, statsData] = await Promise.all([
          fetchEvents(),
          fetchEventsStats(),
        ]);
        
        setEvents(Array.isArray(eventsData) ? eventsData : []);
        setStats(statsData);
        if (eventsData.length > 0) {
          setSelectedEvent(eventsData[0]);
        }
      } catch (err) {
        setError(UI_TEXTS.MSG_ERROR);
        console.error('Failed to load events data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const getStatValue = (key: string): { value: string; change: string } => {
    if (!stats) return { value: '-', change: '-' };
    const statMap: Record<string, { value: string; change: string }> = {
      alertsToday: stats.alertsToday,
      criticalLevel: stats.criticalLevel,
      avgResponse: stats.avgResponse,
    };
    return statMap[key] || { value: '-', change: '-' };
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Header title={PAGE_NAMES.EVENTS} />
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
        <Header title={PAGE_NAMES.EVENTS} />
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
      <Header title={PAGE_NAMES.EVENTS} />
      <div className="p-10 max-w-[1600px] mx-auto w-full space-y-8 flex-1 flex flex-col overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shrink-0">
          <div className="flex flex-col gap-1">
            <h1 className="text-slate-900 dark:text-white text-3xl font-black leading-tight tracking-tight">{PAGE_NAMES.EVENTS}</h1>
            <p className="text-slate-500 dark:text-[#92a4c9] text-base">{EVENTS_LABELS.PAGE_SUBTITLE}</p>
          </div>
          <div className="flex gap-4 w-full lg:w-auto">
            {EVENTS_LABELS.STATS.map((s, i) => {
              const data = getStatValue(s.key);
              return (
                <div key={i} className="flex-1 min-w-[140px] flex flex-col gap-1 rounded-lg p-4 bg-white dark:bg-[#1a2333] border border-slate-200 dark:border-[#324467]">
                  <p className="text-slate-500 dark:text-[#92a4c9] text-xs font-medium uppercase tracking-wider">{s.label}</p>
                  <div className="flex items-center gap-2">
                    <p className={`${s.color} dark:text-white text-xl font-bold`}>{data.value}</p>
                    <span className={`${data.change.startsWith('+') && s.color !== 'text-red-600' ? 'text-green-500' : 'text-red-500'} text-xs font-bold`}>{data.change}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a2333] rounded-xl border border-slate-200 dark:border-[#232f48] shadow-sm overflow-hidden flex flex-col flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b border-slate-200 dark:border-[#232f48]">
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-[#232f48] rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined text-sm">calendar_today</span>
                <span>{UI_TEXTS.LABEL_TIME_RANGE}</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              <div className="flex gap-2">
                <button className="flex h-8 items-center gap-x-2 rounded-lg bg-primary/10 text-primary px-3 border border-primary/20">
                  <span className="text-xs font-medium">{UI_TEXTS.LABEL_STATUS_NEW}</span>
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              </div>
            </div>
            <button className="flex items-center gap-2 bg-primary text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-primary/90 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[20px]">download</span>
              <span>{UI_TEXTS.BTN_EXPORT_REPORT}</span>
            </button>
          </div>
          <div className="flex flex-1 overflow-hidden">
            <div className="flex-1 overflow-auto custom-scrollbar relative">
              {events.length === 0 ? (
                <div className="p-8 text-center text-slate-400">
                  {UI_TEXTS.MSG_NO_DATA}
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead className="sticky top-0 bg-slate-50 dark:bg-[#232f48] z-10 shadow-sm">
                    <tr className="text-slate-500 dark:text-[#92a4c9] text-xs font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">{UI_TEXTS.TABLE_HEADER_TIME}</th>
                      <th className="px-6 py-4">{UI_TEXTS.TABLE_HEADER_LEVEL}</th>
                      <th className="px-6 py-4">{UI_TEXTS.TABLE_HEADER_EVENT}</th>
                      <th className="px-6 py-4">{UI_TEXTS.TABLE_HEADER_DRIVER}</th>
                      <th className="px-6 py-4">{UI_TEXTS.TABLE_HEADER_VEHICLE}</th>
                      <th className="px-6 py-4 text-center">{UI_TEXTS.TABLE_HEADER_STATUS}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#232f48]">
                    {events.map((event) => (
                      <tr 
                        key={event.id} 
                        className={`hover:bg-primary/5 dark:hover:bg-white/5 cursor-pointer transition-colors group ${selectedEvent?.id === event.id ? 'bg-primary/5' : ''}`}
                        onClick={() => setSelectedEvent(event)}
                      >
                        <td className="px-6 py-4 text-sm font-medium">{event.timestamp}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            event.level === AlertLevel.HIGH || event.level === AlertLevel.CRITICAL ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40'
                          }`}>
                            <span className="material-symbols-outlined text-[14px]">report</span> 
                            {event.level === AlertLevel.HIGH || event.level === AlertLevel.CRITICAL ? UI_TEXTS.ALERT_LEVEL_HIGH : UI_TEXTS.ALERT_LEVEL_MEDIUM}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold">{event.eventType}</td>
                        <td className="px-6 py-4 font-bold text-sm">{event.driverName}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{event.vehiclePlate}</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            event.status === 'new' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {event.status === 'new' ? UI_TEXTS.EVENT_STATUS_NEW : UI_TEXTS.EVENT_STATUS_RESOLVED}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="w-96 border-l border-slate-200 dark:border-[#232f48] bg-slate-50/50 dark:bg-[#111722] p-6 hidden xl:block overflow-y-auto custom-scrollbar">
              <h3 className="text-lg font-bold mb-4">{UI_TEXTS.LABEL_EVENT_DETAILS}</h3>
              {selectedEvent ? (
                <>
                  <div className="aspect-video bg-slate-200 dark:bg-slate-800 rounded-lg flex items-center justify-center mb-6 overflow-hidden relative group">
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                      <span className="material-symbols-outlined text-4xl text-white">play_circle</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-white dark:bg-[#1a2333] rounded-lg border border-slate-200 dark:border-[#232f48]">
                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{UI_TEXTS.EVENT_DETAIL_EYE_CLOSE_DURATION}</p>
                        <p className="text-sm font-bold">{selectedEvent.duration || '-'}</p>
                      </div>
                      <div className="p-3 bg-white dark:bg-[#1a2333] rounded-lg border border-slate-200 dark:border-[#232f48]">
                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">{UI_TEXTS.EVENT_DETAIL_SPEED}</p>
                        <p className="text-sm font-bold">{selectedEvent.speed ? `${selectedEvent.speed} km/h` : '-'}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-primary/5 border border-primary/10 rounded-lg">
                      <p className="text-xs font-semibold text-primary mb-1 flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">info</span> {UI_TEXTS.EVENT_DETAIL_AI_ANALYSIS}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {selectedEvent.eventType} - {selectedEvent.driverName} ({selectedEvent.vehiclePlate})
                      </p>
                    </div>
                    <button className="w-full bg-primary text-white text-xs font-bold py-3 rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 uppercase tracking-widest">
                      {UI_TEXTS.BTN_SEND_ALERT}
                    </button>
                    <button className="w-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold py-3 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors uppercase tracking-widest">
                      {UI_TEXTS.BTN_MARK_FALSE_POSITIVE}
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center text-slate-400 py-8">
                  {UI_TEXTS.MSG_NO_DATA}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
