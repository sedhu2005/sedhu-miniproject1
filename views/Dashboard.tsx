
import React from 'react';
import { User, RecommendationResponse } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { TrendingUp, Award, Calendar, ExternalLink } from 'lucide-react';

interface DashboardProps {
  user: User;
  recommendations: RecommendationResponse | null;
}

const Dashboard: React.FC<DashboardProps> = ({ user, recommendations }) => {
  const chartData = recommendations?.careers.map(c => ({
    name: c.title.substring(0, 15) + '...',
    match: c.match_score
  })) || [];

  const pieData = [
    { name: 'Core Skills', value: user.skills.length },
    { name: 'Interests', value: user.interests.length },
    { name: 'Academics', value: parseFloat(user.cgpa || '0') }
  ];

  const COLORS = ['#60a5fa', '#a78bfa', '#f472b6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-panel rounded-3xl p-8 bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-white/10">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Student Overview</h2>
              <p className="text-slate-400">Your profile is {user.degree ? '85%' : '20%'} complete. Complete your profile for better AI recommendations.</p>
            </div>
            <Award className="text-yellow-400 w-12 h-12" />
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">Degree</p>
              <p className="font-semibold text-blue-400">{user.degree || 'N/A'}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">CGPA</p>
              <p className="font-semibold text-purple-400">{user.cgpa || 'N/A'}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">Skills</p>
              <p className="font-semibold text-pink-400">{user.skills.length}</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-1">Status</p>
              <p className="font-semibold text-emerald-400">Active</p>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-8 border border-white/10 flex flex-col justify-center items-center">
          <h3 className="text-lg font-semibold mb-4 self-start">Profile Distribution</h3>
          <div className="w-full h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-2">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                <span className="text-xs text-slate-400">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Career Matches Chart */}
        <div className="glass-panel rounded-3xl p-8 border border-white/10">
          <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
            <TrendingUp className="text-blue-400" />
            <span>AI Career Match Scores</span>
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{fill: '#94a3b8', fontSize: 10}} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '12px'}}
                  itemStyle={{color: '#60a5fa'}}
                />
                <Bar dataKey="match" fill="url(#colorBar)" radius={[10, 10, 0, 0]}>
                  <defs>
                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.8}/>
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="glass-panel rounded-3xl p-8 border border-white/10">
          <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
            <Calendar className="text-purple-400" />
            <span>Upcoming Exam Alerts</span>
          </h3>
          <div className="space-y-4">
            {[
              { name: 'CUET PG 2025', date: 'March 2025', status: 'Open', color: 'bg-emerald-500/10 text-emerald-400' },
              { name: 'GATE 2025', date: 'Feb 2025', status: 'Closed', color: 'bg-red-500/10 text-red-400' },
              { name: 'CAT 2024', date: 'Nov 2024', status: 'Upcoming', color: 'bg-blue-500/10 text-blue-400' }
            ].map((alert, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-white/10 transition-all">
                <div className="flex flex-col">
                  <span className="font-semibold">{alert.name}</span>
                  <span className="text-xs text-slate-400">Exam Date: {alert.date}</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${alert.color}`}>
                  {alert.status}
                </div>
              </div>
            ))}
            <button className="w-full text-center py-2 text-sm text-slate-400 hover:text-white transition-colors">
              View All Exams
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
