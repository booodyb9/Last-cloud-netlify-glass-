import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area,
} from 'recharts';
import { projectTimelineStatsService, efficiencyStatsService } from '../services/entityServices';
import type { ProjectTimelineStat, EfficiencyStat } from '../types';

export default function ProjectStats() {
  const [timeline, setTimeline] = useState<ProjectTimelineStat[]>([]);
  const [efficiency, setEfficiency] = useState<EfficiencyStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([projectTimelineStatsService.list(), efficiencyStatsService.list()])
      .then(([t, e]) => { setTimeline(t); setEfficiency(e); })
      .catch((err) => console.error('stats:', err))
      .finally(() => setLoading(false));

    const unsub1 = projectTimelineStatsService.subscribe(() => projectTimelineStatsService.list().then(setTimeline));
    const unsub2 = efficiencyStatsService.subscribe(() => efficiencyStatsService.list().then(setEfficiency));
    return () => { unsub1(); unsub2(); };
  }, []);

  if (!loading && timeline.length === 0 && efficiency.length === 0) return null;

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-accent text-sm font-bold tracking-widest uppercase mb-3">إحصائيات وكفاءة</h2>
          <h3 className="font-display text-3xl md:text-4xl font-extrabold text-ink leading-tight mb-4">أداء مثبت وتوفير مستدام</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {timeline.length > 0 && (
            <div className="bg-frost p-6 rounded-sm border border-gray-100">
              <h4 className="text-xl font-bold text-ink mb-6 text-center">متوسط وقت تنفيذ المشاريع (بالأيام)</h4>
              <div className="h-80 w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timeline} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '4px', color: '#fff' }} />
                    <Bar dataKey="days" fill="#38C9EC" radius={[4, 4, 0, 0]} barSize={40} name="أيام التنفيذ" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {efficiency.length > 0 && (
            <div className="bg-frost p-6 rounded-sm border border-gray-100">
              <h4 className="text-xl font-bold text-ink mb-6 text-center">تطور كفاءة استخدام المواد والتوفير (%)</h4>
              <div className="h-80 w-full" dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={efficiency} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38C9EC" stopOpacity={0.3} /><stop offset="95%" stopColor="#38C9EC" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: '#1E293B', border: 'none', borderRadius: '4px', color: '#fff' }} />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                    <Area type="monotone" dataKey="efficiency" stroke="#38C9EC" strokeWidth={3} fillOpacity={1} fill="url(#colorEfficiency)" name="كفاءة المواد" />
                    <Area type="monotone" dataKey="savings" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorSavings)" name="توفير التكلفة" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
