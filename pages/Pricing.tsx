
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Zap, Crown, Star, ArrowRight, Loader2 } from 'lucide-react';

interface Plan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
  color: string;
}

const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Cơ bản',
    price: '0đ',
    description: 'Dành cho người mới bắt đầu làm quen với VSTEP.',
    features: ['500+ từ vựng thông dụng', '3 bài nghe cơ bản', '1 bài viết mỗi ngày', 'AI đánh giá cơ bản'],
    color: 'slate'
  },
  {
    id: 'pro',
    name: 'Học viên Pro',
    price: '199.000đ',
    description: 'Lộ trình tối ưu cho mục tiêu B1 - B2.',
    features: ['Toàn bộ kho từ vựng', 'Không giới hạn bài viết', 'AI phân tích chuyên sâu', 'Tải tài liệu PDF', 'Hỗ trợ 24/7'],
    recommended: true,
    color: 'indigo'
  },
  {
    id: 'ultimate',
    name: 'Thành thạo C1',
    price: '499.000đ',
    description: 'Sẵn sàng chinh phục mức điểm cao nhất.',
    features: ['Đặc quyền Pro', '10+ đề thi thử Full', 'Chấm điểm Speaking AI', 'Khóa học Video chi tiết', 'Bảo hành đầu ra'],
    color: 'amber'
  }
];

const Pricing: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = (method: string) => {
    setIsProcessing(true);
    // Giả lập gọi API Backend (Spring Boot) sau đó redirect sang cổng thanh toán
    setTimeout(() => {
      // Giả lập redirect dựa trên kết quả "thanh toán" ngẫu nhiên
      const isSuccess = Math.random() > 0.1; // 90% thành công
      navigate(`/payment-status?status=${isSuccess ? 'success' : 'fail'}&plan=${selectedPlan?.name}`);
    }, 2000);
  };

  return (
    <div className="p-8 mt-16 ml-0 md:ml-64 bg-slate-950 min-h-screen text-slate-100 flex flex-col items-center">
      <div className="text-center max-w-2xl mb-12">
        <h2 className="text-4xl font-extrabold text-white mb-4">Nâng tầm kỹ năng của bạn</h2>
        <p className="text-slate-400">Chọn gói học phù hợp để mở khóa toàn bộ sức mạnh của AI và kho học liệu khổng lồ.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {PLANS.map((plan) => (
          <div 
            key={plan.id}
            className={`relative p-8 rounded-3xl border transition-all duration-300 flex flex-col ${
              plan.recommended 
                ? 'bg-slate-900 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10' 
                : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
            }`}
          >
            {plan.recommended && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                Phổ biến nhất
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-black text-white">{plan.price}</span>
                {plan.id !== 'free' && <span className="text-slate-500 text-sm">/ vĩnh viễn</span>}
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{plan.description}</p>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <div className={`mt-0.5 p-0.5 rounded-full ${plan.recommended ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                    <Check size={14} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => plan.id === 'free' ? navigate('/') : setSelectedPlan(plan)}
              className={`w-full py-4 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 ${
                plan.recommended 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20' 
                  : 'bg-slate-800 hover:bg-slate-700 text-white'
              }`}
            >
              {plan.id === 'free' ? 'Bắt đầu ngay' : 'Nâng cấp ngay'}
              <ArrowRight size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Payment Modal Overlay */}
      {selectedPlan && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-md rounded-3xl p-8 shadow-2xl shadow-indigo-500/20 relative">
            {isProcessing ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Loader2 className="animate-spin text-indigo-500 mb-6" size={48} />
                <h3 className="text-xl font-bold text-white mb-2">Đang kết nối...</h3>
                <p className="text-slate-400 text-sm italic">Hệ thống đang chuyển hướng bạn đến cổng thanh toán an toàn.</p>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => setSelectedPlan(null)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-white"
                >
                  <ArrowRight className="rotate-180" size={24} />
                </button>
                <h3 className="text-xl font-bold text-white mb-2">Thanh toán gói {selectedPlan.name}</h3>
                <p className="text-slate-400 text-sm mb-6">Chọn phương thức thanh toán ưa thích của bạn:</p>
                
                <div className="space-y-3">
                  <button 
                    onClick={() => handlePayment('vnpay')}
                    className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-black text-xs">VNPAY</div>
                      <span className="font-bold text-slate-200">Ví VNPAY / Ngân hàng</span>
                    </div>
                    <ArrowRight size={18} className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </button>
                  
                  <button 
                    onClick={() => handlePayment('momo')}
                    className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center font-black text-[10px]">MOMO</div>
                      <span className="font-bold text-slate-200">Ví điện tử MoMo</span>
                    </div>
                    <ArrowRight size={18} className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </button>

                  <button 
                    onClick={() => handlePayment('stripe')}
                    className="w-full flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center font-black text-[10px]">STRIPE</div>
                      <span className="font-bold text-slate-200">Thẻ Quốc tế (Visa/Master)</span>
                    </div>
                    <ArrowRight size={18} className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </button>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 text-center">
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                    Giao dịch được bảo mật bởi mã hóa 256-bit
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Pricing;
