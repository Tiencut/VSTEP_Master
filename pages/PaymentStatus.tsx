
import React from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, XCircle, ArrowLeft, GraduationCap, PartyPopper } from 'lucide-react';

const PaymentStatus: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const status = searchParams.get('status');
  const plan = searchParams.get('plan');
  const isSuccess = status === 'success';

  return (
    <div className="p-8 mt-16 ml-0 md:ml-64 bg-slate-950 min-h-screen text-slate-100 flex items-center justify-center">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center shadow-2xl relative overflow-hidden">
        {isSuccess && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 animate-pulse"></div>
        )}
        
        <div className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
          isSuccess ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
        }`}>
          {isSuccess ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
        </div>

        <h2 className="text-3xl font-black text-white mb-4">
          {isSuccess ? 'Thanh toán thành công!' : 'Thanh toán thất bại'}
        </h2>

        {isSuccess ? (
          <div className="space-y-4">
            <p className="text-slate-400 leading-relaxed">
              Chúc mừng! Bạn hiện đã là thành viên <span className="text-indigo-400 font-bold">{plan}</span>. Tài khoản của bạn đã được nâng cấp với đầy đủ quyền hạn.
            </p>
            <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-800 flex items-center gap-4 text-left">
              <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl">
                <PartyPopper size={24} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Mã giao dịch</p>
                <p className="text-sm font-mono text-slate-300">VSTEP-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              </div>
            </div>
            <button 
              onClick={() => navigate('/')}
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 mt-6"
            >
              Bắt đầu học ngay
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-slate-400 leading-relaxed">
              Đã có lỗi xảy ra trong quá trình xử lý thanh toán. Vui lòng kiểm tra lại số dư tài khoản hoặc thử phương thức khác.
            </p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => navigate('/pricing')}
                className="w-full bg-slate-800 text-white font-bold py-4 rounded-xl hover:bg-slate-700 transition-all mt-4"
              >
                Thử lại thanh toán
              </button>
              <Link 
                to="/"
                className="text-sm font-bold text-slate-500 hover:text-slate-300 py-2 flex items-center justify-center gap-2"
              >
                <ArrowLeft size={16} /> Quay về trang chủ
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentStatus;
