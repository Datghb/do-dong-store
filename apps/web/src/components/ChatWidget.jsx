import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const QUICK = [
    'Sản phẩm còn hàng không?',
    'Cho tôi xin bảng giá đồ thờ',
    'Ship về tỉnh mất bao lâu?',
];

function reply(text) {
    const t = text.toLowerCase();
    if (t.includes('giá') || t.includes('bảng giá'))
        return 'Dạ, giá sản phẩm được niêm yết ngay dưới mỗi hình. Anh/chị quan tâm mẫu nào ạ, em gửi báo giá chi tiết và ưu đãi cho đơn từ 5 triệu.';
    if (t.includes('ship') || t.includes('giao') || t.includes('vận chuyển'))
        return 'Dạ shop giao toàn quốc, nội thành 1-2 ngày, tỉnh 3-5 ngày, đóng gói chống va đập kỹ càng ạ.';
    if (t.includes('còn hàng') || t.includes('tồn'))
        return 'Dạ hầu hết sản phẩm đều có sẵn. Anh/chị cho em xin tên mẫu để kiểm tra tồn kho ngay ạ.';
    if (t.includes('bảo hành') || t.includes('bảo đảm'))
        return 'Dạ đồ đồng của shop bảo hành 12 tháng, hỗ trợ đánh bóng làm mới trọn đời ạ.';
    return 'Dạ em đã nhận thông tin. Để được tư vấn nhanh nhất, anh/chị có thể gọi hotline 0987 654 321 hoặc để lại số điện thoại, em gọi lại ngay ạ.';
}

const ChatWidget = () => {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [msgs, setMsgs] = useState([
        { from: 'bot', text: 'Xin chào! Đồng Mỹ Nghệ Phúc Long xin được hỗ trợ. Anh/chị cần tư vấn sản phẩm nào ạ?' },
    ]);
    const bodyRef = useRef(null);

    useEffect(() => {
        if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }, [msgs, open]);

    const send = (text) => {
        const t = (text ?? input).trim();
        if (!t) return;
        setMsgs((m) => [...m, { from: 'user', text: t }]);
        setInput('');
        setTimeout(() => setMsgs((m) => [...m, { from: 'bot', text: reply(t) }]), 500);
    };

    return (
        <>
            {open && (
                <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm animate-rise rounded-2xl border border-amber-700/40 bg-[#1c160f] shadow-2xl shadow-black/60 overflow-hidden">
                    <div className="flex items-center gap-3 bg-gradient-to-r from-amber-800 to-amber-600 px-4 py-3">
                        <div className="h-9 w-9 rounded-full bg-[#1c160f] grid place-items-center text-amber-300 font-display text-lg">P</div>
                        <div className="flex-1">
                            <p className="font-semibold text-amber-50 leading-tight">Tư vấn Phúc Long</p>
                            <p className="text-xs text-amber-100/80">Thường phản hồi trong vài phút</p>
                        </div>
                        <button onClick={() => setOpen(false)} className="text-amber-100 hover:text-white" aria-label="Đóng">
                            <X size={20} />
                        </button>
                    </div>
                    <div ref={bodyRef} className="h-72 overflow-y-auto px-4 py-4 space-y-3">
                        {msgs.map((m, i) => (
                            <div key={i} className={m.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                                <span className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${m.from === 'user' ? 'bg-amber-600 text-white rounded-br-sm' : 'bg-[#2a2118] text-amber-50 rounded-bl-sm'}`}>
                                    {m.text}
                                </span>
                            </div>
                        ))}
                        <div className="flex flex-wrap gap-2 pt-1">
                            {QUICK.map((q) => (
                                <button key={q} onClick={() => send(q)} className="rounded-full border border-amber-700/50 px-3 py-1 text-xs text-amber-200/90 hover:bg-amber-700/20 transition">
                                    {q}
                                </button>
                            ))}
                        </div>
                    </div>
                    <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-center gap-2 border-t border-amber-700/30 p-3">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Nhập tin nhắn..."
                            className="flex-1 rounded-full bg-[#2a2118] px-4 py-2 text-sm text-amber-50 placeholder:text-amber-200/40 outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <button type="submit" className="grid h-10 w-10 place-items-center rounded-full bg-amber-600 text-white hover:bg-amber-500 transition" aria-label="Gửi">
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            )}
            <button
                onClick={() => setOpen((o) => !o)}
                className="fixed bottom-5 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-700 to-amber-500 px-5 py-3.5 font-medium text-white shadow-xl shadow-amber-900/40 hover:scale-[1.03] active:scale-95 transition"
            >
                {open ? <X size={22} /> : <MessageCircle size={22} />}
                <span className="hidden sm:inline">{open ? 'Đóng' : 'Chat tư vấn'}</span>
            </button>
        </>
    );
};

export default ChatWidget;
