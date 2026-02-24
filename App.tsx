
import React, { useState, useEffect, useCallback } from 'react';
import Layout from './components/Layout';
import Dashboard from './views/Dashboard';
import Profile from './views/Profile';
import Auth from './views/Auth';
import Exams from './views/Exams';
import { User, RecommendationResponse } from './types';
import { getRecommendations } from './services/geminiService';
import { Briefcase, GraduationCap, MapPin, Building, Trophy, AlertCircle, Loader2 } from 'lucide-react';
import { MOCK_UNIVERSITIES } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('edupath_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('edupath_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('edupath_user');
    setRecommendations(null);
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('edupath_user', JSON.stringify(updatedUser));
    fetchAIRecommendations(updatedUser);
  };

  const fetchAIRecommendations = useCallback(async (userData: User) => {
    if (!userData.degree || userData.skills.length === 0) return;
    
    setIsLoading(true);
    const results = await getRecommendations(userData);
    if (results) {
      setRecommendations(results);
    }
    setIsLoading(false);
  }, []);

  // Initial recommendation fetch if user has data
  useEffect(() => {
    if (user && user.degree && recommendations === null && !isLoading) {
      fetchAIRecommendations(user);
    }
  }, [user, recommendations, isLoading, fetchAIRecommendations]);

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      user={user} 
      onLogout={handleLogout}
    >
      {isLoading && (
        <div className="fixed top-20 right-8 z-50 glass-panel px-4 py-2 rounded-xl flex items-center space-x-2 border border-blue-500/30 text-blue-400">
          <Loader2 className="animate-spin" size={18} />
          <span className="text-sm font-medium">AI is thinking...</span>
        </div>
      )}

      {activeTab === 'dashboard' && <Dashboard user={user} recommendations={recommendations} />}
      
      {activeTab === 'profile' && <Profile user={user} onSave={handleUpdateProfile} />}
      
      {activeTab === 'careers' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
          <div>
            <h2 className="text-3xl font-bold mb-2">Recommended Career Paths</h2>
            <p className="text-slate-400">Based on your academic profile and technical skills.</p>
          </div>
          {recommendations ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendations.careers.map((career, idx) => (
                <div key={idx} className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                        <Briefcase className="text-blue-400" size={28} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{career.title}</h3>
                        <p className="text-emerald-400 font-semibold text-sm">{career.match_score}% Profile Match</p>
                      </div>
                    </div>
                    <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                      <p className="text-xs text-slate-400 uppercase">Avg Salary</p>
                      <p className="font-bold text-white">{career.salary}</p>
                    </div>
                  </div>
                  
                  <p className="text-slate-300 leading-relaxed mb-6">{career.description}</p>
                  
                  <div className="space-y-6 flex-1">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Required Technical Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.skills_required.map(s => (
                          <span key={s} className="px-3 py-1 bg-blue-500/10 text-blue-300 text-xs rounded-lg border border-blue-500/20">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Soft Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {career.soft_skills.map(s => (
                          <span key={s} className="px-3 py-1 bg-purple-500/10 text-purple-300 text-xs rounded-lg border border-purple-500/20">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Growth Path</h4>
                      <p className="text-sm text-slate-300 italic">"{career.growth_path}"</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-panel rounded-3xl border border-white/10">
              <AlertCircle size={48} className="mx-auto text-slate-500 mb-4" />
              <p className="text-slate-400">Complete your profile to generate AI career recommendations.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'pg' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
          <div>
            <h2 className="text-3xl font-bold mb-2">Postgraduate Programs</h2>
            <p className="text-slate-400">Recommended master's programs and professional courses.</p>
          </div>
          {recommendations ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.pg_programs.map((pg, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-purple-500/30 transition-all flex flex-col">
                  <div className="flex justify-between mb-4">
                    <div className="w-12 h-12 bg-purple-600/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                      <GraduationCap className="text-purple-400" />
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold h-fit ${pg.application_status === 'Open' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                      {pg.application_status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{pg.program_name}</h3>
                  <p className="text-sm text-slate-400 mb-4">{pg.duration}</p>
                  
                  <div className="space-y-4 flex-1">
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold mb-2">Exams Required</p>
                      <div className="flex flex-wrap gap-2">
                        {pg.exams_required.map(e => (
                          <span key={e} className="px-2 py-1 bg-white/5 text-slate-300 text-[10px] rounded border border-white/10 uppercase tracking-tighter">{e}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase font-bold mb-2">Top Institutions</p>
                      <ul className="text-sm text-slate-300 space-y-1">
                        {pg.top_universities.map(uni => (
                          <li key={uni} className="flex items-center space-x-2">
                            <Building size={12} className="text-slate-500" />
                            <span>{uni}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                    <span className="text-xs text-slate-400">Approx. Fee:</span>
                    <span className="text-sm font-bold text-white">{pg.approx_fee}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 glass-panel rounded-3xl border border-white/10">
              <AlertCircle size={48} className="mx-auto text-slate-500 mb-4" />
              <p className="text-slate-400">Complete your profile to view PG programs.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'exams' && <Exams />}

      {activeTab === 'universities' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700">
          <div>
            <h2 className="text-3xl font-bold mb-2">Top Universities</h2>
            <p className="text-slate-400">Discover elite central, state, and private institutions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MOCK_UNIVERSITIES.map(uni => (
              <div key={uni.id} className="glass-panel p-8 rounded-3xl border border-white/10 hover:bg-white/5 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-emerald-600/20 rounded-2xl flex items-center justify-center border border-emerald-500/30">
                      <Building className="text-emerald-400" size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{uni.name}</h3>
                      <div className="flex items-center text-sm text-slate-400">
                        <MapPin size={14} className="mr-1" />
                        <span>{uni.location}, India</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-400">
                    <Trophy size={16} />
                    <span className="font-bold">#{uni.ranking}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">University Type</span>
                    <span className="text-white font-medium">{uni.type}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {uni.courses.map(c => (
                      <span key={c} className="px-3 py-1 bg-white/5 text-slate-300 text-xs rounded-full border border-white/10">{c}</span>
                    ))}
                  </div>
                  <a 
                    href={uni.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-center w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 text-sm font-semibold transition-all"
                  >
                    Visit Website
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'resume' && (
        <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-700">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold">AI Resume Builder</h2>
            <p className="text-slate-400">Your professional resume is generated automatically based on your academic profile and selected skills.</p>
          </div>
          
          <div className="bg-white text-slate-900 p-10 rounded-xl shadow-2xl space-y-8 font-sans">
            <div className="border-b-2 border-slate-900 pb-6 flex justify-between items-end">
              <div>
                <h1 className="text-4xl font-black uppercase tracking-tighter">{user.name}</h1>
                <p className="text-slate-600 font-medium">Aspiring {user.specialization || 'Professional'}</p>
              </div>
              <div className="text-right text-xs">
                <p>{user.email}</p>
                <p>+91 {user.phone}</p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold uppercase tracking-widest border-l-4 border-slate-900 pl-4 mb-4">Education</h2>
              <div className="flex justify-between font-bold">
                <p>{user.degree} in {user.specialization || 'Major'}</p>
                <p>CGPA: {user.cgpa}</p>
              </div>
              <p className="text-slate-600">Graduating Class of 2025</p>
            </div>

            <div>
              <h2 className="text-lg font-bold uppercase tracking-widest border-l-4 border-slate-900 pl-4 mb-4">Technical Skills</h2>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {user.skills.map(skill => (
                  <span key={skill} className="font-semibold text-slate-800">• {skill}</span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold uppercase tracking-widest border-l-4 border-slate-900 pl-4 mb-4">Key Projects</h2>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="font-bold">Portfolio Development</p>
                  <p className="text-slate-600 text-sm">Designed and developed a comprehensive student recommendation system using React and Gemini AI integration.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => window.print()}
              className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl shadow-xl shadow-emerald-500/20 font-bold transition-all"
            >
              Download PDF Resume
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
