
import React from 'react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { MOCK_STATS } from '../constants';
import { TrendingUp, BookOpen, Clock, Award, PenTool, Headphones } from 'lucide-react';

const data = [
  { subject: 'Nghe', A: MOCK_STATS.listening, fullMark: 100 },
  { subject: 'Đọc', A: MOCK_STATS.reading, fullMark: 100 },
  { subject: 'Viết', A: MOCK_STATS.writing, fullMark: 100 },
  { subject: 'Từ vựng', A: MOCK_STATS.vocabulary, fullMark: 100 },
];

const weeklyProgress = [
  { day: 'T2', score: 45 },
  { day: 'T3', score: 52 },
  { day: 'T4', score: 38 },
  { day: 'T5', score: 65 },
  { day: 'T6', score: 48 },
  { day: 'T7', score: 80 },
  { day: 'CN', score: 72 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-8 mt-16 ml-0 md:ml-64 bg-slate-950 min-h-screen text-slate-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Chào mừng quay trở lại! 👋</h2>
        <p className="text-slate-400">Bạn đã thành thạo thêm 12 từ mới trong tuần này. Cố gắng lên!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Điểm TB', value: '7.5', icon: <Award className="text-indigo-400" />, color: 'bg-indigo-500/10' },
          { label: 'Số từ đã học', value: '428', icon: <BookOpen className="text-emerald-400" />, color: 'bg-emerald-500/10' },
          { label: 'Giờ học', value: '24.5h', icon: <Clock className="text-amber-400" />, color: 'bg-amber-500/10' },
          { label: 'Tiến bộ', value: '+12%', icon: <TrendingUp className="text-rose-400" />, color: 'bg-rose-500/10' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold text-slate-100">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Biểu đồ kỹ năng</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Năng lực"
                  dataKey="A"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Hiệu suất tuần qua</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyProgress}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#1e293b' }}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #334155', color: '#f1f5f9' }}
                />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {weeklyProgress.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 70 ? '#10b981' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-6">Gợi ý từ AI</h3>
          <div className="space-y-4">
            <div className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-xl flex items-start gap-4">
              <div className="p-2 bg-slate-800 rounded-lg text-rose-400">
                <PenTool size={20} />
              </div>
              <div>
                <h4 className="font-bold text-rose-200">Writing Task 2 (Nghị luận)</h4>
                <p className="text-sm text-slate-400">Bài viết gần đây của bạn thiếu các cấu trúc câu phức. Hãy thử luyện tập về mệnh đề quan hệ.</p>
                <button className="mt-3 text-xs font-bold text-rose-400 hover:underline uppercase tracking-wider">Luyện tập ngay →</button>
              </div>
            </div>
            <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl flex items-start gap-4">
              <div className="p-2 bg-slate-800 rounded-lg text-amber-400">
                <Headphones size={20} />
              </div>
              <div>
                <h4 className="font-bold text-amber-200">Listening Part 3 (Học thuật)</h4>
                <p className="text-sm text-slate-400">Bạn gặp khó khăn trong việc xác định thái độ người nói. Hãy tập trung vào các từ vựng chỉ cảm xúc.</p>
                <button className="mt-3 text-xs font-bold text-amber-400 hover:underline uppercase tracking-wider">Bắt đầu học →</button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 p-8 rounded-2xl shadow-2xl text-white">
          <h3 className="text-xl font-bold mb-4">Thi thử VSTEP Full</h3>
          <p className="text-indigo-100 text-sm mb-6 leading-relaxed">Sẵn sàng kiểm tra trình độ? Làm bài thi mô phỏng để nhận đánh giá CEFR (B1-C1) dự kiến.</p>
          <div className="space-y-3 mb-8 text-sm">
            <div className="flex justify-between border-b border-white/10 pb-2 text-indigo-200">
              <span>Nghe</span>
              <span className="text-white">40 phút</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2 text-indigo-200">
              <span>Đọc</span>
              <span className="text-white">60 phút</span>
            </div>
            <div className="flex justify-between border-b border-white/10 pb-2 text-indigo-200">
              <span>Viết</span>
              <span className="text-white">60 phút</span>
            </div>
          </div>
          <button className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl hover:bg-indigo-50 transition-all active:scale-95">
            Bắt đầu thi ngay
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
