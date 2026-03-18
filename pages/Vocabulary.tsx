
import React, { useState } from 'react';
import { vocabData } from '../data/vocabularyData';
import { 
  Volume2, 
  Plus, 
  Filter, 
  Search, 
  ChevronLeft, 
  ArrowRight, 
  LayoutGrid, 
  List,
  Hash,
  CloudSun,
  Compass,
  Briefcase,
  Activity
} from 'lucide-react';

// Ánh xạ tên icon từ dữ liệu sang component Lucide
const IconMap: Record<string, React.ReactNode> = {
  Hash: <Hash size={24} />,
  CloudSun: <CloudSun size={24} />,
  Compass: <Compass size={24} />,
  Briefcase: <Briefcase size={24} />,
  Activity: <Activity size={24} />,
};

const Vocabulary: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const selectedTopic = vocabData.topics.find(t => t.id === selectedTopicId);
  
  // Lọc từ vựng dựa trên tìm kiếm và chủ đề đã chọn
  const filteredWords = vocabData.vocabulary.filter(word => {
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          word.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTopic = selectedTopicId ? word.topic === selectedTopicId : true;
    return matchesSearch && matchesTopic;
  });

  // Lọc chủ đề dựa trên tìm kiếm (khi chưa chọn chủ đề cụ thể)
  const filteredTopics = vocabData.topics.filter(topic => 
    topic.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    topic.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleViewMode = () => {
    setViewMode(prev => prev === 'grid' ? 'list' : 'grid');
  };

  return (
    <div className="p-8 mt-16 ml-0 md:ml-64 bg-slate-950 min-h-screen text-slate-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {selectedTopicId && (
              <button 
                onClick={() => setSelectedTopicId(null)}
                className="p-1 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            <h2 className="text-2xl font-bold text-white">
              {selectedTopicId ? `Chủ đề: ${selectedTopic?.name}` : 'Kho từ vựng VSTEP'}
            </h2>
          </div>
          <p className="text-slate-400 text-sm">
            {selectedTopicId ? selectedTopic?.description : 'Học từ vựng theo chủ đề chi tiết: Số đếm, Mùa, Hướng, v.v.'}
          </p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-indigo-700 transition-all font-medium text-sm shadow-lg shadow-indigo-600/20 active:scale-95">
          <Plus size={18} />
          Đóng góp từ mới
        </button>
      </div>

      <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 shadow-xl mb-8 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder={selectedTopicId ? "Tìm kiếm từ hoặc nghĩa..." : "Tìm kiếm chủ đề..."}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl py-2 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 text-sm outline-none text-slate-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2">
          {/* Nút chuyển đổi View Mode duy nhất */}
          <button 
            onClick={toggleViewMode}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 hover:bg-slate-700 transition-all"
            title={viewMode === 'grid' ? "Chuyển sang dạng danh sách" : "Chuyển sang dạng lưới"}
          >
            {viewMode === 'grid' ? <List size={18} /> : <LayoutGrid size={18} />}
            <span className="text-sm hidden sm:inline">{viewMode === 'grid' ? "Xem danh sách" : "Xem dạng lưới"}</span>
          </button>
          
          <button className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-slate-300 flex items-center gap-2 hover:bg-slate-700 transition-all">
            <Filter size={18} />
            <span className="text-sm hidden sm:inline">Bộ lọc</span>
          </button>
        </div>
      </div>

      {!selectedTopicId ? (
        /* HIỂN THỊ DANH SÁCH CHỦ ĐỀ */
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-left hover:border-indigo-500/50 transition-all group relative overflow-hidden active:scale-[0.98]"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${topic.color} opacity-[0.05] -mr-8 -mt-8 rounded-full`}></div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-white mb-6 shadow-lg shadow-indigo-500/10`}>
                    {IconMap[topic.iconName]}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{topic.name}</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{topic.description}</p>
                  <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
                    Khám phá chi tiết <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTopics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => setSelectedTopicId(topic.id)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-left hover:border-indigo-500/50 transition-all flex items-center gap-6 group active:scale-[0.99]"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex-shrink-0 flex items-center justify-center text-white shadow-lg shadow-indigo-500/10`}>
                    {IconMap[topic.iconName]}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{topic.name}</h3>
                    <p className="text-slate-400 text-sm">{topic.description}</p>
                  </div>
                  <ArrowRight size={20} className="text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all mr-2" />
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* HIỂN THỊ TỪ VỰNG CHI TIẾT */
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
          {viewMode === 'grid' ? (
            /* DẠNG LƯỚI (GRID) CỦA TỪ VỰNG */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredWords.map((item) => (
                <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl hover:shadow-2xl hover:border-indigo-500/30 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      item.status === 'mastered' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      item.status === 'learning' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                      'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {item.status === 'mastered' ? 'Đã thuộc' : item.status === 'learning' ? 'Đang học' : 'Từ mới'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">{item.word}</h4>
                    <button className="text-slate-500 hover:text-indigo-400 transition-colors">
                      <Volume2 size={20} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-slate-500 mb-3 italic">{item.ipa}</p>
                  <p className="text-slate-200 font-medium mb-3">{item.meaning}</p>
                  <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-400 italic leading-relaxed">
                      "{item.example}"
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center">
                    <button className="text-xs font-bold text-indigo-400 hover:underline">Chi tiết</button>
                    <button className="p-2 text-slate-600 hover:text-emerald-400 transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* DẠNG DANH SÁCH (LIST) CỦA TỪ VỰNG */
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <table className="w-full text-left">
                <thead className="bg-slate-800/50 border-b border-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Từ vựng</th>
                    <th className="px-6 py-4">Phiên âm</th>
                    <th className="px-6 py-4">Ý nghĩa</th>
                    <th className="px-6 py-4 hidden lg:table-cell">Ví dụ</th>
                    <th className="px-6 py-4 text-center">Âm thanh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredWords.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-slate-100 font-bold group-hover:text-indigo-400 transition-colors">{item.word}</span>
                          <span className={`text-[9px] font-bold uppercase w-fit mt-1 px-1 rounded ${
                            item.status === 'mastered' ? 'text-emerald-500' : 'text-indigo-400'
                          }`}>
                            {item.status === 'mastered' ? 'Mastered' : 'Active'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-400 text-sm font-medium italic">{item.ipa}</td>
                      <td className="px-6 py-4 text-slate-200 text-sm font-medium">{item.meaning}</td>
                      <td className="px-6 py-4 text-slate-500 text-xs italic hidden lg:table-cell max-w-xs truncate">
                        {item.example}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition-all">
                          <Volume2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          
          {filteredWords.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 bg-slate-900/50 rounded-2xl border border-dashed border-slate-800">
              <Search size={48} className="text-slate-700 mb-4" />
              <p className="text-slate-500 font-medium">Không tìm thấy từ nào phù hợp.</p>
              <button 
                onClick={() => setSearchTerm('')}
                className="mt-4 text-indigo-400 font-bold hover:underline"
              >
                Xóa tìm kiếm
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Vocabulary;
