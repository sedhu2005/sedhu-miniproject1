
import React, { useState } from 'react';
import { User } from '../types';
import { DEGREES, SKILLS_LIST, INTERESTS_LIST } from '../constants';
import { Save, User as UserIcon, Book, Cpu, Heart } from 'lucide-react';

interface ProfileProps {
  user: User;
  onSave: (updatedUser: User) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onSave }) => {
  const [formData, setFormData] = useState<User>(user);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const toggleItem = (list: string[], item: string, key: 'skills' | 'interests') => {
    const newList = list.includes(item) 
      ? list.filter(i => i !== item)
      : [...list, item];
    setFormData({ ...formData, [key]: newList });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-700">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Academic Profile</h2>
            <p className="text-slate-400">Update your details to get tailored recommendations.</p>
          </div>
          <button
            type="submit"
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl shadow-lg shadow-blue-500/20 transition-all font-semibold"
          >
            <Save size={20} />
            <span>Save Changes</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Basic Info */}
          <section className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-xl font-semibold flex items-center space-x-2 text-blue-400">
              <UserIcon size={20} />
              <span>Basic Information</span>
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500/50 focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Phone Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500/50 focus:outline-none transition-all"
                />
              </div>
            </div>
          </section>

          {/* Academic Info */}
          <section className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
            <h3 className="text-xl font-semibold flex items-center space-x-2 text-purple-400">
              <Book size={20} />
              <span>Academic Details</span>
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Current Degree</label>
                  <select
                    value={formData.degree}
                    onChange={(e) => setFormData({...formData, degree: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500/50 focus:outline-none transition-all"
                  >
                    <option value="" disabled>Select Degree</option>
                    {DEGREES.map(d => <option key={d} value={d} className="bg-slate-900">{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">CGPA / %</label>
                  <input
                    type="text"
                    placeholder="e.g. 8.5"
                    value={formData.cgpa}
                    onChange={(e) => setFormData({...formData, cgpa: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500/50 focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Specialization</label>
                <input
                  type="text"
                  placeholder="e.g. Computer Science"
                  value={formData.specialization}
                  onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500/50 focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Future Goal</label>
                <select
                  value={formData.careerPreference}
                  onChange={(e) => setFormData({...formData, careerPreference: e.target.value as any})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-blue-500/50 focus:outline-none transition-all"
                >
                  <option value="Job" className="bg-slate-900">Immediate Job</option>
                  <option value="Higher Studies" className="bg-slate-900">Higher Studies (PG)</option>
                  <option value="Both" className="bg-slate-900">Open to Both</option>
                </select>
              </div>
            </div>
          </section>

          {/* Skills Selection */}
          <section className="glass-panel p-8 rounded-3xl border border-white/10 md:col-span-2 space-y-6">
            <h3 className="text-xl font-semibold flex items-center space-x-2 text-pink-400">
              <Cpu size={20} />
              <span>Technical Skills</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS_LIST.map(skill => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleItem(formData.skills, skill, 'skills')}
                  className={`px-4 py-2 rounded-xl text-sm transition-all border ${
                    formData.skills.includes(skill)
                      ? 'bg-blue-600/30 border-blue-500 text-blue-400'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </section>

          {/* Interests Selection */}
          <section className="glass-panel p-8 rounded-3xl border border-white/10 md:col-span-2 space-y-6">
            <h3 className="text-xl font-semibold flex items-center space-x-2 text-emerald-400">
              <Heart size={20} />
              <span>Interests & Domains</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {INTERESTS_LIST.map(interest => (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleItem(formData.interests, interest, 'interests')}
                  className={`px-4 py-2 rounded-xl text-sm transition-all border ${
                    formData.interests.includes(interest)
                      ? 'bg-emerald-600/30 border-emerald-500 text-emerald-400'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </section>
        </div>
      </form>
    </div>
  );
};

export default Profile;
