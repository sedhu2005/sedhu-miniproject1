
import React, { useState } from 'react';
import { MOCK_EXAMS } from '../constants';
import { Search, ExternalLink, Calendar, MapPin, CheckCircle2, Clock } from 'lucide-react';

const Exams: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExams = MOCK_EXAMS.filter(exam => 
    exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    exam.conducting_body.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Entrance Exams</h2>
          <p className="text-slate-400">Stay updated with the latest PG entrance exam schedules.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search exams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-3 focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map(exam => (
          <div key={exam.id} className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all flex flex-col group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                <Calendar className="text-blue-400" />
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                exam.application_status === 'Open' ? 'bg-emerald-500/20 text-emerald-400' :
                exam.application_status === 'Upcoming' ? 'bg-blue-500/20 text-blue-400' : 'bg-red-500/20 text-red-400'
              }`}>
                {exam.application_status}
              </span>
            </div>
            
            <h3 className="text-xl font-bold mb-1">{exam.name}</h3>
            <p className="text-sm text-slate-400 mb-6">{exam.conducting_body}</p>
            
            <div className="space-y-3 mb-6 flex-1">
              <div className="flex items-center text-sm text-slate-300">
                <Clock size={16} className="mr-2 text-slate-500" />
                <span>Deadline: <span className="font-medium text-white">{exam.last_date}</span></span>
              </div>
              <div className="flex items-center text-sm text-slate-300">
                <CheckCircle2 size={16} className="mr-2 text-slate-500" />
                <span>Eligibility: <span className="font-medium text-white">{exam.eligibility}</span></span>
              </div>
              <div className="flex items-center text-sm text-slate-300">
                <Calendar size={16} className="mr-2 text-slate-500" />
                <span>Exam Date: <span className="font-medium text-white">{exam.exam_date}</span></span>
              </div>
            </div>

            <a
              href={exam.official_link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl py-3 transition-all group-hover:border-blue-500/50"
            >
              <span className="text-sm font-semibold">Official Website</span>
              <ExternalLink size={14} className="text-slate-400" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exams;
