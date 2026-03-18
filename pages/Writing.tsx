
import React, { useState, useEffect } from 'react';
import { MOCK_WRITING_TASKS } from '../constants';
import { evaluateWriting } from '../services/geminiService';
import { Feedback } from '../types';
import { Send, Loader2, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

const Writing: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState(MOCK_WRITING_TASKS[0]);
  const [content, setContent] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  useEffect(() => {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    setWordCount(words);
  }, [content]);

  const handleSubmit = async () => {
    if (wordCount < 10) {
      alert("Vui lòng viết ít nhất 10 từ.");
      return;
    }
    setIsSubmitting(true);
    setFeedback(null);
    
    try {
      const result = await evaluateWriting(selectedTask.prompt, content, selectedTask.type);
      setFeedback(result);
    } catch (error) {
      console.error(error);
      alert("Đánh giá thất bại. Vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-8 mt-16 ml-0 md:ml-64 bg-slate-950 min-h-screen text-slate-100">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Editor Section */}
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-white">{selectedTask.title}</h2>
              <select 
                className="bg-slate-800 border-slate-700 border rounded-lg text-sm font-medium px-4 py-2 outline-none text-slate-200"
                onChange={(e) => {
                  const task = MOCK_WRITING_TASKS.find(t => t.id === e.target.value);
                  if (task) setSelectedTask(task);
                  setContent('');
                  setFeedback(null);
                }}
              >
                {MOCK_WRITING_TASKS.map(t => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
            </div>
            
            <div className="p-5 bg-indigo-500/5 border border-indigo-500/20 rounded-xl mb-6">
              <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Đề bài</h3>
              <p className="text-slate-300 leading-relaxed italic">"{selectedTask.prompt}"</p>
            </div>

            <div className="relative">
              <textarea
                className="w-full h-96 p-6 bg-slate-800 border border-slate-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none text-slate-100 placeholder:text-slate-500 shadow-inner resize-none"
                placeholder="Bắt đầu viết bài làm của bạn tại đây..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <div className="absolute bottom-4 right-4 text-xs font-bold text-slate-500 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-700">
                Word Count: {wordCount}
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                   <span className={`text-sm font-bold ${wordCount < selectedTask.minWords ? 'text-amber-400' : 'text-emerald-400'}`}>
                    {wordCount} / {selectedTask.minWords} từ
                  </span>
                  <div className="w-32 bg-slate-800 rounded-full h-1 mt-1">
                    <div 
                      className={`${wordCount < selectedTask.minWords ? 'bg-amber-500' : 'bg-emerald-500'} h-1 rounded-full transition-all duration-500`} 
                      style={{ width: `${Math.min((wordCount / selectedTask.minWords) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || !content.trim()}
                className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all font-bold disabled:opacity-50 shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                Gửi AI chấm điểm
              </button>
            </div>
          </div>
        </div>

        {/* Feedback Section */}
        <div className="space-y-6">
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl sticky top-24">
            {!feedback && !isSubmitting && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="p-4 bg-slate-800 rounded-full mb-4 text-indigo-500">
                  <Sparkles size={32} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Đánh giá AI</h3>
                <p className="text-slate-500 text-sm">Nộp bài viết để nhận phản hồi chi tiết và phân tích điểm số dựa trên tiêu chuẩn VSTEP (Gemini AI).</p>
              </div>
            )}

            {isSubmitting && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Loader2 className="animate-spin text-indigo-500 mb-6" size={48} />
                <h3 className="text-lg font-bold text-white mb-2">Đang phân tích bài viết...</h3>
                <p className="text-slate-500 text-sm italic">AI đang kiểm tra ngữ pháp, từ vựng và cấu trúc theo chuẩn chấm thi quốc gia.</p>
              </div>
            )}

            {feedback && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">Kết quả chấm điểm</h3>
                  <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 text-white w-14 h-14 rounded-full flex items-center justify-center text-xl font-black shadow-xl shadow-indigo-500/20 border-2 border-indigo-400">
                    {feedback.score}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl">
                    <h4 className="text-xs font-bold text-indigo-400 uppercase mb-2 tracking-wider flex items-center gap-2">
                      <AlertCircle size={14} /> Ngữ pháp & Từ vựng
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{feedback.grammar}</p>
                    <p className="text-sm text-indigo-300 leading-relaxed mt-2 italic border-t border-slate-700 pt-2">{feedback.vocabulary}</p>
                  </div>

                  <div className="p-4 bg-slate-800 border border-slate-700 rounded-xl">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase mb-2 tracking-wider flex items-center gap-2">
                      <CheckCircle2 size={14} /> Cấu trúc bài viết
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{feedback.structure}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">Gợi ý cải thiện</h4>
                    <ul className="space-y-3">
                      {feedback.suggestions.map((suggestion, i) => (
                        <li key={i} className="text-sm text-slate-300 flex items-start gap-3 bg-slate-800/50 p-3 rounded-lg border border-slate-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 flex-shrink-0" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button 
                  onClick={() => setFeedback(null)}
                  className="w-full mt-4 text-sm font-bold text-indigo-400 hover:bg-indigo-500/10 py-3 rounded-xl transition-all border border-indigo-500/30"
                >
                  Viết bài mới
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Writing;
