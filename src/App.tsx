import React, { useState, useEffect } from 'react';
import { 
  MapPin, ShoppingCart, MessageSquare, User, Navigation, Search, 
  Plus, Minus, CheckCircle, ChevronRight, ShieldCheck, 
  BarChart3, Store, ArrowLeft, Star, X, Send, Clock,
  Filter, QrCode, ToggleLeft, ToggleRight, LogOut, Settings,
  Calendar, DollarSign, Package, Zap, Truck,
  Volume2, VolumeX, Radio, Sparkles, FileText, Bell, Flame,
  ShoppingBag, Check, RefreshCw, Phone, Layers
} from 'lucide-react';

// Move Mart Design Tokens
const COLORS = {
  primary: '#22C55E',      // Brand Green
  primaryDark: '#16a34a',
  primaryLight: '#dcfce7',
  error: '#EF4444',        // Functional Red
  warning: '#FACC15',      // Accent Yellow
  bgLight: '#F8FAFC',      // Off-white / cool grey
  darkText: '#0f172a'
};

// Initial Sample Data
const INITIAL_TRUCKS = [
  {
    id: 't1',
    name: 'ลุงแดงผักสด (Red Truck)',
    driver: 'ลุงแดง สมชาย',
    phone: '081-987-6543',
    rating: 4.9,
    reviews: 248,
    badge: 'พ่อค้าดีเด่น',
    distance: '350 เมตร',
    eta: '5 นาที',
    status: 'กำลังเดินทางมาตามถนนสุขุมวิท',
    plate: '1กท 8888 กทม.',
    type: 'รถกระบะดัดแปลง',
    lat: 13.7563,
    lng: 100.5018,
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    itemsCount: 42
  },
  {
    id: 't2',
    name: 'ป้าพิมผักสด & เนื้อสด',
    driver: 'ป้าพิม จินตนา',
    phone: '089-123-4567',
    rating: 4.8,
    reviews: 182,
    badge: 'ของสดคุณภาพ',
    distance: '850 เมตร',
    eta: '12 นาที',
    status: 'จอดที่หมู่บ้านพฤกษา ซอย 3',
    plate: '2กข 4321 นนทบุรี',
    type: 'รถอีแต๋นพุ่มพวง',
    lat: 13.7593,
    lng: 100.5068,
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=400&q=80',
    itemsCount: 38
  }
];

const INITIAL_PRODUCTS = [
  { id: 'p1', name: 'พริกขี้หนูสวนสด', price: 25, originalPrice: 25, unit: '100g', category: 'ผักสด', image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=300&q=80', stock: 15, tag: 'ORGANIC', speed: 'HOT' },
  { id: 'p2', name: 'หมูสามชั้นเกรด A', price: 120, originalPrice: 120, unit: '500g', category: 'เนื้อสัตว์', image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=300&q=80', stock: 8, tag: 'HOT', speed: 'HOT' },
  { id: 'p3', name: 'ผักบุ้งจีนสดกรอบ', price: 15, originalPrice: 15, unit: 'กำ', category: 'ผักสด', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80', stock: 20, tag: 'FRESH', speed: 'FAST' },
  { id: 'p4', name: 'ไข่ไก่เบอร์ 2 (แผง 10 ฟอง)', price: 45, originalPrice: 45, unit: 'แผง', category: 'ของแห้ง/ไข่', image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=300&q=80', stock: 12, tag: 'BEST', speed: 'NORMAL' },
  { id: 'p5', name: 'กระเทียมไทยแกะกลีบ', price: 30, originalPrice: 30, unit: '200g', category: 'ผักสด', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=300&q=80', stock: 10, tag: 'ORGANIC', speed: 'NORMAL' },
  { id: 'p6', name: 'น้ำปลาแท้ ตราคนแบกหาม', price: 32, originalPrice: 32, unit: 'ขวด', category: 'เครื่องปรุง', image: 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&w=300&q=80', stock: 25, tag: '', speed: 'SLOW' },
];

const MoveMartLogo = ({ className = "h-10", showText = true }) => {
  return (
    <div className={`flex items-center gap-2 font-bold tracking-tight select-none ${className}`}>
      <div className="relative flex items-center justify-center bg-gradient-to-tr from-[#16a34a] to-[#22C55E] text-white p-2 rounded-2xl shadow-md shadow-green-200">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17" />
          <circle cx="9" cy="20" r="1" fill="currentColor" />
          <circle cx="20" cy="20" r="1" fill="currentColor" />
          <path d="M12 2a4 4 0 0 1 4 4c0 2-4 6-4 6s-4-4-4-6a4 4 0 0 1 4-4z" fill="#FACC15" stroke="#ffffff" strokeWidth="1" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-xl font-extrabold tracking-wider text-[#22C55E] drop-shadow-sm font-sans">
            MOVE <span className="text-slate-800">MART</span>
          </span>
          <span className="text-[9px] font-medium text-slate-500 tracking-widest uppercase">
            ดิจิทัลรถพุ่มพวง
          </span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  // Global App States
  const [role, setRole] = useState(null); // 'buyer' | 'seller'
  const [authStep, setAuthStep] = useState('welcome'); // 'welcome' | 'register' | 'gps' | 'main'
  const [userName, setUserName] = useState('สมชาย ใจดี');
  const [userPhone, setUserPhone] = useState('081-234-5678');
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'preorder' | 'chat' | 'profile'
  const [toastMessage, setToastMessage] = useState(null);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('promptpay'); // 'promptpay' | 'cod'

  // Helper for displaying clean in-app toast notification
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3800);
  };
  
  // Buyer States
  const [cart, setCart] = useState([
    { id: 'p1', name: 'พริกขี้หนูสวนสด', price: 25, unit: '100g', qty: 2, image: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=300&q=80' },
    { id: 'p2', name: 'หมูสามชั้นเกรด A', price: 120, unit: '500g', qty: 1, image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=300&q=80' }
  ]);
  const [selectedTruck, setSelectedTruck] = useState(INITIAL_TRUCKS[0]);
  const [bookingStatus, setBookingStatus] = useState(null); // null | 'requesting' | 'booked'
  
  // Buyer Order History with Rating Field
  const [buyerOrders, setBuyerOrders] = useState([
    {
      id: 'MM-2026-088',
      truckName: 'ลุงแดงผักสด (Red Truck)',
      driverName: 'ลุงแดง สมชาย',
      date: '02 ส.ค. 2026 • 09:15 น.',
      status: 'delivering', // 'delivering' | 'completed' | 'cancelled'
      statusLabel: 'กำลังมาส่ง',
      items: [
        { name: 'พริกขี้หนูสวนสด', qty: 2, price: 25 },
        { name: 'หมูสามชั้นเกรด A', qty: 1, price: 120 }
      ],
      totalPrice: 175,
      deliveryEta: '5 นาที',
      rating: null
    },
    {
      id: 'MM-2026-042',
      truckName: 'ป้าพิมผักสด & เนื้อสด',
      driverName: 'ป้าพิม จินตนา',
      date: '28 ก.ค. 2026 • 08:30 น.',
      status: 'completed',
      statusLabel: 'จัดส่งสำเร็จแล้ว',
      items: [
        { name: 'ผักบุ้งจีนสดกรอบ', qty: 3, price: 15 },
        { name: 'ไข่ไก่เบอร์ 2 (แผง 10 ฟอง)', qty: 1, price: 45 }
      ],
      totalPrice: 90,
      deliveryEta: '-',
      rating: 5
    }
  ]);

  const [chats, setChats] = useState([
    {
      id: 'c1',
      name: 'ลุงแดงผักสด (คนขาย)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      unread: 1,
      lastMsg: 'กำลังเดินทางไปแถวหน้าหมู่บ้านครับผม!',
      messages: [
        { sender: 'seller', text: 'สวัสดีครับ สนใจผักสดอะไรสั่งไว้ได้เลยนะ', time: '10:15' },
        { sender: 'buyer', text: 'ลุงแดงครับ วันนี้มีหมูสามชั้นไหมครับ?', time: '10:16' },
        { sender: 'seller', text: 'กำลังเดินทางไปแถวหน้าหมู่บ้านครับผม! มีหมูสามชั้นสดๆ พึ่งแล่มาเลย', time: '10:18' }
      ]
    }
  ]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [chatInput, setChatInput] = useState('');

  // Seller States & Loudspeaker Engine
  const [sellerOnline, setSellerOnline] = useState(true);
  const [isLoudspeakerPlaying, setIsLoudspeakerPlaying] = useState(false);
  const [loudspeakerText, setLoudspeakerText] = useState("กับข้าวครับกับข้าว! ผักสด หมูสด อาหารสดใหม่มาถึงหน้าบ้านแล้วครับ!");
  const [flashSaleActive, setFlashSaleActive] = useState(false);
  const [sellerProducts, setSellerProducts] = useState(INITIAL_PRODUCTS);
  const [sellerOrders, setSellerOrders] = useState([
    {
      id: 'ORD-2026-001',
      customer: 'คุณสมศักดิ์ ม.',
      address: 'หมู่บ้านพฤกษา 12, ซอย 4 (หน้าบ้านเก้าอี้ขาว)',
      items: [
        { name: 'กระเทียมไทยแกะกลีบ', qty: 2, price: 30 },
        { name: 'หมูสามชั้นเกรด A', qty: 1, price: 120 }
      ],
      total: 180,
      status: 'pending', // 'pending' | 'accepted' | 'delivering' | 'completed'
      time: '10 นาทีที่แล้ว'
    },
    {
      id: 'ORD-2026-002',
      customer: 'คุณธนา C.',
      address: 'ปากซอยสุขุมวิท 101/1 (ร้านก๋วยเตี๋ยวเรือ)',
      items: [
        { name: 'ผักบุ้งจีนสดกรอบ', qty: 3, price: 15 },
        { name: 'พริกขี้หนูสวนสด', qty: 2, price: 25 }
      ],
      total: 95,
      status: 'pending',
      time: '15 นาทีที่แล้ว'
    }
  ]);

  // Audio Text-to-Speech Engine for Loudspeaker
  useEffect(() => {
    if (isLoudspeakerPlaying) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop any previous speech
        const utterance = new SpeechSynthesisUtterance(loudspeakerText);
        utterance.lang = 'th-TH';
        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        utterance.onend = () => {
          if (isLoudspeakerPlaying) {
            // Loop speech after a short delay
            setTimeout(() => {
              if (isLoudspeakerPlaying) window.speechSynthesis.speak(utterance);
            }, 1500);
          }
        };
        window.speechSynthesis.speak(utterance);
      }
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isLoudspeakerPlaying, loudspeakerText]);

  // Handle Order Rating
  const handleRateOrder = (orderId, ratingScore) => {
    const finalRating = Math.max(1, Math.min(5, ratingScore));
    setBuyerOrders(prev => prev.map(ord => {
      if (ord.id === orderId) {
        return { ...ord, rating: finalRating };
      }
      return ord;
    }));
    showToast(`⭐ ให้คะแนน ${finalRating} ดาวเรียบร้อยแล้ว! ขอบคุณสำหรับข้อติชม`);
  };

  // Handle Flash Sale Toggle
  const toggleFlashSale = () => {
    const newState = !flashSaleActive;
    setFlashSaleActive(newState);
    setSellerProducts(prev => prev.map(p => ({
      ...p,
      price: newState ? Math.round(p.originalPrice * 0.7) : p.originalPrice,
      tag: newState ? 'CLEARANCE ⚡' : p.tag
    })));
    showToast(newState ? "⚡ เปิดโหมด Clearance 30% แล้ว! ยิงส่งการแจ้งเตือนรอบบ้านสำเร็จ" : "ปิดโหมด Clearance คืนสู่ราคาปกติ");
  };

  // Handle Cart Calculation
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const deliveryFee = cart.length > 0 ? 15 : 0;
  const discount = cartSubtotal > 150 ? 10 : 0;
  const cartTotal = cartSubtotal + deliveryFee - discount;

  // Cart Functions
  const handleAddToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`เพิ่ม "${product.name}" ลงในสรุปรายการเรียบร้อย`);
  };

  const handleUpdateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const handleConfirmBuyerOrder = () => {
    if (cart.length === 0) return;
    setPaymentModalOpen(true);
  };

  const handleCompletePayment = () => {
    const newOrderId = `MM-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newOrder = {
      id: newOrderId,
      truckName: selectedTruck ? selectedTruck.name : 'ลุงแดงผักสด (Red Truck)',
      driverName: selectedTruck ? selectedTruck.driver : 'ลุงแดง สมชาย',
      date: 'วันนี้ • เมื่อครู่นี้',
      status: 'delivering',
      statusLabel: 'กำลังมาส่ง',
      items: cart.map(item => ({ name: item.name, qty: item.qty, price: item.price })),
      totalPrice: cartTotal,
      deliveryEta: '5-10 นาที',
      rating: null
    };

    // Add to Buyer order history
    setBuyerOrders(prev => [newOrder, ...prev]);

    // Also add as new request to Seller
    setSellerOrders(prev => [
      {
        id: `ORD-2026-${Math.floor(10 + Math.random() * 90)}`,
        customer: `${userName} (คุณ)`,
        address: '123/45 หมู่บ้านพฤกษา 12 ซอย 4',
        items: cart.map(i => ({ name: i.name, qty: i.qty, price: i.price })),
        total: cartTotal,
        status: 'pending',
        time: 'เมื่อครู่นี้'
      },
      ...prev
    ]);

    setCart([]);
    setPaymentModalOpen(false);
    showToast('🎉 ชำระเงินเรียบร้อย! พ่อค้าได้รับคำสั่งซื้อและพิกัดบ้านของคุณแล้ว');
  };

  const handleSendChat = () => {
    if (!chatInput.trim() || !activeChatId) return;
    setChats(prev => prev.map(c => {
      if (c.id === activeChatId) {
        return {
          ...c,
          lastMsg: chatInput,
          messages: [
            ...c.messages,
            { sender: role === 'buyer' ? 'buyer' : 'seller', text: chatInput, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          ]
        };
      }
      return c;
    }));
    setChatInput('');
  };

  const handleBookTruck = () => {
    setBookingStatus('requesting');
    showToast("กำลังส่งพิกัด GPS บ้านของคุณไปยังรถพุ่มพวง...");
    setTimeout(() => {
      setBookingStatus('booked');
      showToast("พ่อค้ารับทราบพิกัดบ้านแล้ว! กำลังมุ่งหน้าไปหาคุณ");
    }, 1200);
  };

  if (authStep !== 'main') {
    return (
      <div className="min-h-screen bg-slate-100 flex justify-center items-center p-0 md:p-4 font-sans text-slate-800">
        <div className="w-full max-w-md bg-white min-h-screen md:min-h-[844px] md:rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden relative border border-slate-200">
          
          {/* Header Bar */}
          <div className="p-6 bg-gradient-to-b from-green-50 to-white flex justify-center items-center border-b border-slate-100">
            <MoveMartLogo className="h-12" />
          </div>

          {/* Body Content by Auth Step */}
          {authStep === 'welcome' && (
            <div className="p-6 flex-1 flex flex-col justify-center items-center text-center animate-fadeIn">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-inner text-[#22C55E]">
                <Truck size={48} className="animate-bounce" />
              </div>
              <h1 className="text-2xl font-bold text-slate-800 mb-2 font-sans">
                ยินดีต้อนรับสู่ <span className="text-[#22C55E]">MOVE MART</span>
              </h1>
              <p className="text-slate-500 text-sm mb-8 px-4 leading-relaxed">
                รถพุ่มพวงดิจิทัล Delivery สด ใหม่ ส่งตรงถึงหน้าบ้านคุณ เลือกบทบาทเพื่อเริ่มต้นใช้งาน
              </p>

              <div className="w-full space-y-4">
                <button
                  onClick={() => { setRole('buyer'); setAuthStep('register'); }}
                  className="w-full py-4 px-6 bg-[#22C55E] hover:bg-[#16a34a] text-white font-semibold rounded-2xl shadow-lg shadow-green-200 flex items-center justify-between transition-all transform active:scale-95"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-xl">
                      <ShoppingBag size={22} />
                    </div>
                    <div className="text-left">
                      <div className="text-base font-bold">ฉันคือ "ผู้ซื้อ" (Buyer)</div>
                      <div className="text-xs text-green-100 font-normal">ตามหารถพุ่มพวงใกล้ฉัน & สั่งซื้อ</div>
                    </div>
                  </div>
                  <ChevronRight size={20} />
                </button>

                <button
                  onClick={() => { setRole('seller'); setAuthStep('register'); }}
                  className="w-full py-4 px-6 bg-slate-800 hover:bg-slate-900 text-white font-semibold rounded-2xl shadow-lg shadow-slate-300 flex items-center justify-between transition-all transform active:scale-95"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-xl">
                      <Store size={22} />
                    </div>
                    <div className="text-left">
                      <div className="text-base font-bold">ฉันคือ "ผู้ขาย" (Seller)</div>
                      <div className="text-xs text-slate-300 font-normal">เปิดร้านบนแผนที่ & แดชบอร์ดขายของ</div>
                    </div>
                  </div>
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          )}

          {authStep === 'register' && (
            <div className="p-6 flex-1 flex flex-col justify-center animate-fadeIn">
              <button 
                onClick={() => setAuthStep('welcome')}
                className="mb-4 flex items-center text-slate-500 hover:text-slate-800 text-sm font-medium"
              >
                <ArrowLeft size={16} className="mr-1" /> ย้อนกลับ
              </button>
              
              <div className="mb-6">
                <span className="px-3 py-1 bg-green-100 text-[#22C55E] text-xs font-bold rounded-full uppercase">
                  {role === 'buyer' ? 'ผู้ซื้อ / Buyer' : 'ผู้ขาย / Seller'}
                </span>
                <h2 className="text-2xl font-bold text-slate-800 mt-2">ลงทะเบียนใช้งาน</h2>
                <p className="text-xs text-slate-500">กรอกข้อมูลเบื้องต้นเพื่อสร้างบัญชี MOVE MART</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">ชื่อ - นามสกุล</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                    placeholder="กรอกชื่อของคุณ"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">เบอร์โทรศัพท์</label>
                  <input
                    type="text"
                    value={userPhone}
                    onChange={(e) => setUserPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                    placeholder="08X-XXX-XXXX"
                  />
                </div>

                {role === 'seller' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">ทะเบียนรถพุ่มพวง</label>
                    <input
                      type="text"
                      defaultValue="1กท 8888 กทม."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                    />
                  </div>
                )}

                <button
                  onClick={() => setAuthStep('gps')}
                  className="w-full mt-4 py-3.5 bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold rounded-xl shadow-md transition-all"
                >
                  ถัดไป: อนุญาตตำแหน่ง GPS
                </button>
              </div>
            </div>
          )}

          {authStep === 'gps' && (
            <div className="p-6 flex-1 flex flex-col justify-center items-center text-center animate-fadeIn">
              <div className="w-20 h-20 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                <MapPin size={40} className="animate-pulse" />
              </div>

              <h2 className="text-xl font-bold text-slate-800 mb-2">อนุญาตการเข้าถึงพิกัด GPS</h2>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed px-2">
                เพื่อความแม่นยำในการระบุตำแหน่ง แอปพลิเคชันจำเป็นต้องขอเปิดเผยตำแหน่ง GPS ระหว่างผู้ซื้อและผู้ขายแบบเรียลไทม์
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left w-full mb-6 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#22C55E]" />
                  <span>ตำแหน่งของคุณจะแชร์เฉพาะขณะใช้งานแอป</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-[#22C55E]" />
                  <span>คนขายทราบตำแหน่งบ้านเพื่อไปจอดจองได้ถูกต้อง</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setAuthStep('main');
                }}
                className="w-full py-3.5 bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold rounded-xl shadow-lg shadow-green-200 transition-all mb-3"
              >
                อนุญาตและเข้าสู่อุปกรณ์
              </button>
            </div>
          )}

          <div className="p-4 text-center text-[10px] text-slate-400 border-t border-slate-100">
            MOVE MART Mobile Platform v2.5.0 • Digital Smart Vendor
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-200 flex justify-center items-center p-0 md:p-4 font-sans text-slate-800">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md bg-[#F8FAFC] min-h-screen md:min-h-[844px] h-screen md:h-auto md:rounded-3xl shadow-2xl flex flex-col overflow-hidden relative border border-slate-300">
        
        {/* Toast Floating Notification Banner */}
        {toastMessage && (
          <div className="absolute top-14 left-4 right-4 z-50 bg-slate-900/95 text-white p-3 rounded-2xl shadow-xl backdrop-blur-md border border-slate-700 text-xs flex items-center justify-between animate-bounce">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#22C55E]" />
              <span>{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)}>
              <X size={14} className="text-slate-400" />
            </button>
          </div>
        )}

        {/* Payment Confirmation Modal */}
        {paymentModalOpen && (
          <div className="absolute inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 animate-scaleUp border border-slate-100">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
                  <CheckCircle size={18} className="text-[#22C55E]" />
                  <span>ยืนยันชำระเงินและสั่งซื้อ</span>
                </h3>
                <button onClick={() => setPaymentModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-600">
                  <X size={18} />
                </button>
              </div>

              {/* Payment Method Picker */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">เลือกวิธีการชำระเงิน:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPaymentMethod('promptpay')}
                    className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'promptpay'
                        ? 'bg-green-50 border-[#22C55E] text-[#22C55E] shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <QrCode size={20} />
                    <span>PromptPay QR</span>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-green-50 border-[#22C55E] text-[#22C55E] shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-600'
                    }`}
                  >
                    <DollarSign size={20} />
                    <span>เงินสดหน้าบ้าน</span>
                  </button>
                </div>
              </div>

              {paymentMethod === 'promptpay' && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-center space-y-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">สแกน QR Code ชำระเงิน</span>
                  <div className="w-36 h-36 bg-white mx-auto rounded-xl p-2 shadow-inner border border-slate-200 flex items-center justify-center relative">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=MOVEMART-PAYMENT-${cartTotal}`}
                      alt="PromptPay QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-xs font-bold text-slate-800">
                    ยอดชำระสุทธิ: <span className="text-base text-[#22C55E]">฿{cartTotal}</span>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-1">
                  <p className="font-bold flex items-center gap-1">
                    <Truck size={14} className="text-amber-600" /> ชำระเงินสดกับพ่อค้าเมื่อรถมาถึง
                  </p>
                  <p className="text-[11px] text-amber-800">
                    กรุณาเตรียมเงินสดจำนวน <span className="font-bold">฿{cartTotal}</span> ไว้ต้อนรับพ่อค้าหน้าบ้านครับ
                  </p>
                </div>
              )}

              <button
                onClick={handleCompletePayment}
                className="w-full py-3.5 bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold rounded-2xl shadow-lg shadow-green-200 transition-all text-xs flex items-center justify-center gap-2"
              >
                <CheckCircle size={18} /> ยืนยันคำสั่งซื้อทันที
              </button>
            </div>
          </div>
        )}

        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between shadow-sm">
          <MoveMartLogo className="h-8" />
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const newRole = role === 'buyer' ? 'seller' : 'buyer';
                setRole(newRole);
                showToast(`สลับโหมดเป็น ${newRole === 'buyer' ? 'ผู้ซื้อ (Buyer)' : 'ผู้ขาย (Seller)'} เรียบร้อย`);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 shadow-sm transition-all transform active:scale-95 cursor-pointer ${
                role === 'buyer' 
                  ? 'bg-gradient-to-r from-green-500 to-[#22C55E] text-white border border-green-400 hover:shadow-green-200' 
                  : 'bg-gradient-to-r from-emerald-800 to-slate-900 text-emerald-300 border border-emerald-700 hover:shadow-slate-400'
              }`}
              title="แตะเพื่อสลับโหมดผู้ซื้อ/ผู้ขาย"
            >
              <span>{role === 'buyer' ? '🛒 โหมดผู้ซื้อ' : '🚚 โหมดพ่อค้า'}</span>
              <RefreshCw size={12} className="opacity-80" />
            </button>
          </div>
        </header>

        {/* Main Dynamic View Content */}
        <main className="flex-1 overflow-y-auto pb-20 relative bg-[#F8FAFC]">
          {role === 'buyer' ? (
            <BuyerViews 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              cart={cart}
              handleAddToCart={handleAddToCart}
              handleUpdateQty={handleUpdateQty}
              cartSubtotal={cartSubtotal}
              deliveryFee={deliveryFee}
              discount={discount}
              cartTotal={cartTotal}
              handleConfirmBuyerOrder={handleConfirmBuyerOrder}
              selectedTruck={selectedTruck}
              setSelectedTruck={setSelectedTruck}
              bookingStatus={bookingStatus}
              handleBookTruck={handleBookTruck}
              chats={chats}
              activeChatId={activeChatId}
              setActiveChatId={setActiveChatId}
              chatInput={chatInput}
              setChatInput={setChatInput}
              handleSendChat={handleSendChat}
              userName={userName}
              userPhone={userPhone}
              setRole={setRole}
              setAuthStep={setAuthStep}
              flashSaleActive={flashSaleActive}
              buyerOrders={buyerOrders}
              handleRateOrder={handleRateOrder}
              showToast={showToast}
            />
          ) : (
            <SellerViews
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              sellerOnline={sellerOnline}
              setSellerOnline={setSellerOnline}
              sellerProducts={sellerProducts}
              setSellerProducts={setSellerProducts}
              sellerOrders={sellerOrders}
              setSellerOrders={setSellerOrders}
              buyerOrders={buyerOrders}
              chats={chats}
              activeChatId={activeChatId}
              setActiveChatId={setActiveChatId}
              chatInput={chatInput}
              setChatInput={setChatInput}
              handleSendChat={handleSendChat}
              userName={userName}
              setRole={setRole}
              setAuthStep={setAuthStep}
              isLoudspeakerPlaying={isLoudspeakerPlaying}
              setIsLoudspeakerPlaying={setIsLoudspeakerPlaying}
              loudspeakerText={loudspeakerText}
              setLoudspeakerText={setLoudspeakerText}
              flashSaleActive={flashSaleActive}
              toggleFlashSale={toggleFlashSale}
              showToast={showToast}
            />
          )}
        </main>

        {/* Unified Navigation Bar */}
        <nav className="fixed md:absolute bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2 flex justify-around items-center shadow-lg">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
              activeTab === 'home' ? 'text-[#22C55E] font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <MapPin size={20} />
            <span className="text-[10px] mt-0.5">{role === 'buyer' ? 'แผนที่สด' : 'วิ่งรถ & ลำโพง'}</span>
          </button>

          <button
            onClick={() => setActiveTab('preorder')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all relative ${
              activeTab === 'preorder' ? 'text-[#22C55E] font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Package size={20} />
            {role === 'buyer' && cart.length > 0 && (
              <span className="absolute -top-1 right-2 bg-[#EF4444] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {cart.reduce((a, b) => a + b.qty, 0)}
              </span>
            )}
            <span className="text-[10px] mt-0.5">พรีออเดอร์</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all relative ${
              activeTab === 'chat' ? 'text-[#22C55E] font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <MessageSquare size={20} />
            <span className="text-[10px] mt-0.5">แชทพูดคุย</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all ${
              activeTab === 'profile' ? 'text-[#22C55E] font-bold scale-105' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <User size={20} />
            <span className="text-[10px] mt-0.5">โปรไฟล์</span>
          </button>
        </nav>
      </div>
    </div>
  );
}

// Buyer Rating Star Picker Component
function BuyerRatingBar({ currentRating, onRate }) {
  const [hoverStar, setHoverStar] = useState(0);

  return (
    <div className="bg-amber-50/80 p-2.5 rounded-2xl border border-amber-200/80 space-y-1.5 mt-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-amber-900 flex items-center gap-1">
          <Star size={14} className="text-amber-500" fill="currentColor" />
          <span>ให้คะแนนบริการ (บังคับขั้นต่ำ 1 ดาว):</span>
        </span>
        <span className="text-[10px] font-extrabold text-amber-700">
          {(hoverStar || currentRating || 1)} / 5 ดาว
        </span>
      </div>

      <div className="flex items-center justify-center gap-2 py-1 bg-white rounded-xl border border-amber-100 shadow-xs">
        {[1, 2, 3, 4, 5].map((starVal) => {
          const active = starVal <= (hoverStar || currentRating || 1);
          return (
            <button
              key={starVal}
              onMouseEnter={() => setHoverStar(starVal)}
              onMouseLeave={() => setHoverStar(0)}
              onClick={() => onRate(starVal)}
              className="p-1 transition-transform transform active:scale-125 focus:outline-none"
              title={`ให้ ${starVal} ดาว`}
            >
              <Star
                size={22}
                className={active ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BuyerViews({
  activeTab,
  setActiveTab,
  cart,
  handleAddToCart,
  handleUpdateQty,
  cartSubtotal,
  deliveryFee,
  discount,
  cartTotal,
  handleConfirmBuyerOrder,
  selectedTruck,
  setSelectedTruck,
  bookingStatus,
  handleBookTruck,
  chats,
  activeChatId,
  setActiveChatId,
  chatInput,
  setChatInput,
  handleSendChat,
  userName,
  userPhone,
  setRole,
  setAuthStep,
  flashSaleActive,
  buyerOrders,
  handleRateOrder,
  showToast
}) {
  const [orderFilter, setOrderFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');

  // Filtered Products for Preorder
  const filteredProducts = INITIAL_PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === 'ทั้งหมด' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (activeTab === 'home') {
    return (
      <div className="flex flex-col h-full relative">
        {/* Flash Sale Top Alert Banner */}
        {flashSaleActive && (
          <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-red-600 text-white px-4 py-2 text-xs font-bold flex items-center justify-between shadow-md animate-pulse">
            <div className="flex items-center gap-1.5">
              <Zap size={16} fill="currentColor" />
              <span>โปรด่วนเย็นนี้! ลุงแดงผักสด ลดราคา clearance 30% ทั้งคัน</span>
            </div>
            <button onClick={() => setActiveTab('preorder')} className="bg-white text-red-600 text-[10px] px-2 py-0.5 rounded-full font-black">
              ดูเลย
            </button>
          </div>
        )}

        {/* GPS Map Canvas UI */}
        <div className="w-full h-80 bg-slate-200 relative overflow-hidden shadow-inner">
          <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-70"></div>
          
          <div className="absolute top-1/2 left-0 right-0 h-10 bg-slate-300 border-y-2 border-dashed border-white transform -translate-y-1/2"></div>
          <div className="absolute left-1/3 top-0 bottom-0 w-10 bg-slate-300 border-x-2 border-dashed border-white"></div>
          <div className="absolute left-2/3 top-0 bottom-0 w-8 bg-slate-300"></div>

          {/* User Location Pulse Marker */}
          <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-blue-400 opacity-75"></span>
              <div className="bg-blue-600 text-white p-2 rounded-full shadow-lg border-2 border-white z-10">
                <MapPin size={18} />
              </div>
            </div>
            <span className="bg-slate-900/80 text-white text-[10px] px-2 py-0.5 rounded-full mt-1 backdrop-blur-sm shadow font-semibold">
              ตำแหน่งของคุณ (หน้าบ้าน)
            </span>
          </div>

          {/* Truck 1 Marker */}
          <button
            onClick={() => setSelectedTruck(INITIAL_TRUCKS[0])}
            className={`absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center transition-all ${
              selectedTruck?.id === 't1' ? 'scale-110 z-30' : 'opacity-90'
            }`}
          >
            <div className="bg-[#22C55E] text-white p-2 rounded-full shadow-xl border-2 border-white flex items-center gap-1">
              <Truck size={20} />
              <span className="text-[10px] font-bold px-1">ลุงแดง</span>
            </div>
            <span className="bg-white text-slate-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow border border-slate-200 mt-0.5">
              5 นาที
            </span>
          </button>

          {/* Truck 2 Marker */}
          <button
            onClick={() => setSelectedTruck(INITIAL_TRUCKS[1])}
            className={`absolute top-2/3 left-3/4 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center transition-all ${
              selectedTruck?.id === 't2' ? 'scale-110 z-30' : 'opacity-90'
            }`}
          >
            <div className="bg-amber-500 text-white p-2 rounded-full shadow-xl border-2 border-white flex items-center gap-1">
              <Truck size={20} />
              <span className="text-[10px] font-bold px-1">ป้าพิม</span>
            </div>
            <span className="bg-white text-slate-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow border border-slate-200 mt-0.5">
              12 นาที
            </span>
          </button>

          {/* Search Bar */}
          <div className="absolute top-3 left-3 right-3 z-30">
            <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-slate-200 flex items-center gap-2">
              <Search size={18} className="text-slate-400 ml-1" />
              <input
                type="text"
                placeholder="ค้นหารถพุ่มพวงหรือวัตถุดิบสดใกล้บ้าน..."
                className="w-full text-xs bg-transparent focus:outline-none text-slate-700"
              />
              <button className="p-1.5 bg-slate-100 rounded-xl text-slate-600">
                <Filter size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Truck Card Detail */}
        <div className="p-4 -mt-4 bg-[#F8FAFC] rounded-t-3xl relative z-20 flex-1 space-y-4">
          <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-1"></div>

          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <span>รถพุ่มพวงใกล้คุณที่สุด</span>
              <span className="bg-green-100 text-[#22C55E] text-[10px] px-2 py-0.5 rounded-full font-semibold">
                สดใหม่ 2 คัน
              </span>
            </h3>
          </div>

          {selectedTruck && (
            <div className="bg-white rounded-2xl p-4 shadow-md border border-slate-100 space-y-3 relative overflow-hidden">
              <div className="flex items-start gap-3">
                <img
                  src={selectedTruck.image}
                  alt={selectedTruck.name}
                  className="w-16 h-16 rounded-2xl object-cover shadow-sm border border-slate-100"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800 text-sm">{selectedTruck.name}</h4>
                    <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Star size={12} fill="currentColor" />
                      <span>{selectedTruck.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedTruck.type} • {selectedTruck.plate}</p>
                  <p className="text-[11px] text-[#22C55E] font-medium mt-1 flex items-center gap-1">
                    <Clock size={12} /> ถึงในประมาณ {selectedTruck.eta} ({selectedTruck.distance})
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex gap-2">
                <button
                  onClick={handleBookTruck}
                  disabled={bookingStatus === 'booked'}
                  className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all ${
                    bookingStatus === 'booked'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#22C55E] hover:bg-[#16a34a] text-white'
                  }`}
                >
                  <Navigation size={16} />
                  {bookingStatus === 'requesting' && 'กำลังส่งพิกัดบ้าน...'}
                  {bookingStatus === 'booked' && 'เรียกรถมาจอดสำเร็จ! (กำลังมา)'}
                  {!bookingStatus && 'กดจองรถให้มาจอดหน้าบ้าน'}
                </button>

                <a
                  href={`tel:${selectedTruck.phone}`}
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(`โทรหาคนขาย: ${selectedTruck.phone}`);
                  }}
                  className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl"
                  title="โทรหาคนขาย"
                >
                  <Phone size={18} />
                </a>

                <button
                  onClick={() => setActiveTab('chat')}
                  className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl"
                  title="แชทกับคนขาย"
                >
                  <MessageSquare size={18} />
                </button>
              </div>
            </div>
          )}

          {/* Quick Selection */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-700">สินค้าขายดีบนรถคันนี้</h4>
              <button onClick={() => setActiveTab('preorder')} className="text-[11px] text-[#22C55E] font-semibold">
                สั่งพรีออเดอร์ทั้งหมด
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {INITIAL_PRODUCTS.slice(0, 2).map(prod => (
                <div key={prod.id} className="bg-white p-2.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
                  <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-800 truncate">{prod.name}</div>
                    <div className="text-[11px] text-[#22C55E] font-semibold">฿{prod.price}/{prod.unit}</div>
                    <button
                      onClick={() => handleAddToCart(prod)}
                      className="mt-1 w-full py-1 bg-green-50 text-[#22C55E] rounded-lg text-[10px] font-bold hover:bg-[#22C55E] hover:text-white transition-all"
                    >
                      + ใส่สั่งจอง
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'preorder') {
    return (
      <div className="p-4 space-y-4">
        {/* Banner */}
        <div className="bg-gradient-to-r from-emerald-600 via-[#22C55E] to-teal-500 text-white p-4 rounded-3xl shadow-lg space-y-2 relative overflow-hidden border border-green-400/30">
          <div className="absolute -right-4 -bottom-4 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
          
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white tracking-wide border border-white/30 flex items-center gap-1">
              <Sparkles size={12} className="text-amber-300" /> ✨ จองก่อน สดกว่า ได้ของชัวร์ 100%
            </span>
            <Package size={22} className="text-emerald-100 opacity-90" />
          </div>

          <h2 className="text-base font-black text-white leading-tight drop-shadow-xs">
            สั่งจองวัตถุดิบสดล่วงหน้า คัดสรรพิเศษตรงถึงหน้าบ้านคุณ! 🥦🥩✨
          </h2>
          
          <p className="text-xs text-emerald-50 leading-relaxed font-normal opacity-95">
            อยากกินเมนูไหนก็จัดเต็ม! เลือกของสดลงตะกร้า พ่อค้าพร้อมจัดเตรียมและคำนวณยอดให้ทันที
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-2">
          <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-2">
            <Search size={16} className="text-slate-400 ml-1" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาผักสด หมู ไข่ เครื่องปรุง..."
              className="w-full text-xs bg-transparent focus:outline-none"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="p-1 text-slate-400">
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            {['ทั้งหมด', 'ผักสด', 'เนื้อสัตว์', 'ของแห้ง/ไข่', 'เครื่องปรุง'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#22C55E] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredProducts.map((prod) => {
            const inCartItem = cart.find(item => item.id === prod.id);
            return (
              <div key={prod.id} className="bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="relative mb-2">
                    <img src={prod.image} alt={prod.name} className="w-full h-24 rounded-xl object-cover" />
                    {prod.tag && (
                      <span className="absolute top-2 left-2 bg-[#22C55E] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">
                        {prod.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xs font-bold text-slate-800 line-clamp-1">{prod.name}</h3>
                  <p className="text-[10px] text-slate-400 mb-1">{prod.category}</p>
                  <div className="text-sm font-extrabold text-[#22C55E]">
                    ฿{prod.price} <span className="text-[10px] font-normal text-slate-500">/{prod.unit}</span>
                  </div>
                </div>

                {inCartItem ? (
                  <div className="mt-3 flex items-center justify-between bg-green-50 border border-green-200 rounded-xl p-1">
                    <button
                      onClick={() => handleUpdateQty(prod.id, -1)}
                      className="p-1 bg-white text-slate-700 rounded-lg shadow-xs"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-xs font-extrabold text-[#22C55E] px-2">{inCartItem.qty}</span>
                    <button
                      onClick={() => handleUpdateQty(prod.id, 1)}
                      className="p-1 bg-[#22C55E] text-white rounded-lg shadow-xs"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => handleAddToCart(prod)}
                    className="mt-3 w-full py-2 bg-[#22C55E] hover:bg-[#16a34a] text-white rounded-xl text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1"
                  >
                    <Plus size={14} /> + ใส่พรีออเดอร์
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-3xl p-4 shadow-lg border border-slate-200 space-y-3 mt-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <ShoppingCart size={18} className="text-[#22C55E]" />
              <span>สรุปรายการสั่งซื้อของคุณ</span>
            </h3>
            <span className="text-xs font-bold bg-green-100 text-[#22C55E] px-2.5 py-0.5 rounded-full">
              {cart.reduce((a, b) => a + b.qty, 0)} ชิ้น
            </span>
          </div>

          {cart.length === 0 ? (
            <div className="py-6 text-center space-y-2 text-slate-400">
              <ShoppingBag size={36} className="mx-auto opacity-40 text-slate-400" />
              <p className="text-xs font-medium">ยังไม่มีสินค้าในตะกร้า เลือกเพิ่มสินค้าด้านบนได้เลย</p>
            </div>
          ) : (
            <>
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div className="truncate">
                        <div className="font-bold text-slate-800 truncate">{item.name}</div>
                        <div className="text-[10px] text-slate-400">฿{item.price} / {item.unit}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center bg-white rounded-lg border border-slate-200 p-0.5">
                        <button onClick={() => handleUpdateQty(item.id, -1)} className="p-1 text-slate-600">
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                        <button onClick={() => handleUpdateQty(item.id, 1)} className="p-1 text-[#22C55E]">
                          <Plus size={10} />
                        </button>
                      </div>
                      <span className="font-extrabold text-[#22C55E] min-w-[45px] text-right">
                        ฿{item.price * item.qty}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-2.5 bg-green-50/70 rounded-2xl border border-green-100 space-y-0.5 text-xs">
                <div className="flex items-center justify-between font-bold text-slate-700">
                  <span className="flex items-center gap-1.5 text-slate-800">
                    <MapPin size={14} className="text-[#22C55E]" /> จัดส่งถึงหน้าบ้าน:
                  </span>
                  <span className="text-[10px] text-[#22C55E]">แก้ไข</span>
                </div>
                <p className="text-[11px] text-slate-600 pl-5">123/45 หมู่บ้านพฤกษา 12 ซอย 4 (เก้าอี้สีขาว)</p>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex justify-between">
                  <span>ยอดรวมสินค้า</span>
                  <span className="font-semibold text-slate-800">฿{cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>ค่าบริการส่งรถพุ่มพวง</span>
                  <span className="font-semibold text-slate-800">฿{deliveryFee}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#22C55E] font-bold">
                    <span>ส่วนลดซื้อครบ 150 บาท</span>
                    <span>-฿{discount}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-sm font-black text-slate-900 pt-2 border-t border-slate-100">
                  <span>สุทธิที่ต้องชำระ</span>
                  <span className="text-base text-[#22C55E]">฿{cartTotal}</span>
                </div>
              </div>

              <button
                onClick={handleConfirmBuyerOrder}
                className="w-full py-3.5 bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold rounded-2xl shadow-lg shadow-green-200 transition-all text-xs flex items-center justify-center gap-2 mt-2"
              >
                <CheckCircle size={18} /> ยืนยันพรีออเดอร์ด่วน (฿{cartTotal})
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  if (activeTab === 'chat') {
    const currentChat = chats.find(c => c.id === activeChatId) || chats[0];

    return (
      <div className="flex flex-col h-full">
        {!activeChatId ? (
          <div className="p-4 space-y-3">
            <h2 className="text-base font-bold text-slate-800 mb-2">ห้องแชทกับพ่อค้า</h2>
            {chats.map((c) => (
              <div
                key={c.id}
                onClick={() => setActiveChatId(c.id)}
                className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-all"
              >
                <img src={c.avatar} alt={c.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-bold text-slate-800 truncate">{c.name}</h4>
                    <span className="text-[10px] text-slate-400">10:18</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{c.lastMsg}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col h-[75vh] bg-white">
            <div className="p-3 border-b border-slate-100 flex items-center gap-3 bg-slate-50">
              <button onClick={() => setActiveChatId(null)} className="p-1 text-slate-600">
                <ArrowLeft size={18} />
              </button>
              <img src={currentChat.avatar} alt={currentChat.name} className="w-8 h-8 rounded-full object-cover" />
              <div>
                <h4 className="text-xs font-bold text-slate-800">{currentChat.name}</h4>
                <span className="text-[9px] text-[#22C55E] font-medium">● กำลังออนไลน์</span>
              </div>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F8FAFC]">
              {currentChat.messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs ${
                      msg.sender === 'buyer'
                        ? 'bg-[#22C55E] text-white rounded-br-none shadow-sm'
                        : 'bg-white text-slate-800 border border-slate-100 rounded-bl-none shadow-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span className={`text-[9px] block text-right mt-1 ${msg.sender === 'buyer' ? 'text-green-100' : 'text-slate-400'}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-slate-100 bg-white flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                placeholder="พิมพ์ข้อความคุยกับคนขาย..."
                className="flex-1 px-4 py-2.5 bg-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
              />
              <button
                onClick={handleSendChat}
                className="p-2.5 bg-[#22C55E] text-white rounded-xl hover:bg-[#16a34a] shadow-sm"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'profile') {
    const filteredOrders = buyerOrders.filter(ord => {
      if (orderFilter === 'all') return true;
      return ord.status === orderFilter;
    });

    return (
      <div className="p-4 space-y-4">
        {/* User Badge Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
          <div className="w-14 h-14 bg-green-100 text-[#22C55E] font-bold text-xl rounded-full flex items-center justify-center border-2 border-[#22C55E]">
            {userName.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-800 text-sm">{userName}</h3>
            <p className="text-xs text-slate-500">{userPhone}</p>
            <span className="inline-block mt-1 bg-amber-100 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded-full">
              สมาชิก MOVE MART VIP
            </span>
          </div>
        </div>

        {/* My Orders Section */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h3 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
              <ShoppingBag size={16} className="text-[#22C55E]" />
              <span>คำสั่งซื้อของฉัน (My Orders)</span>
            </h3>
            <span className="text-[10px] text-slate-400">ทั้งหมด {buyerOrders.length} ออเดอร์</span>
          </div>

          {/* Filter Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl text-[11px] font-bold text-slate-600 justify-between">
            {[
              { id: 'all', label: 'ทั้งหมด' },
              { id: 'delivering', label: 'กำลังมาส่ง' },
              { id: 'completed', label: 'สำเร็จแล้ว' },
              { id: 'cancelled', label: 'ยกเลิก' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setOrderFilter(tab.id)}
                className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                  orderFilter === tab.id
                    ? 'bg-white text-[#22C55E] shadow-xs font-extrabold'
                    : 'hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Orders List Display */}
          <div className="space-y-3 pt-1">
            {filteredOrders.length === 0 ? (
              <div className="py-6 text-center text-slate-400 text-xs font-medium">
                ไม่มีรายการคำสั่งซื้อในหมวดหมู่นี้
              </div>
            ) : (
              filteredOrders.map(ord => (
                <div key={ord.id} className="bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/80 space-y-2.5">
                  <div className="flex justify-between items-center border-b border-slate-200/60 pb-2">
                    <div className="flex items-center gap-1.5">
                      <Truck size={14} className="text-[#22C55E]" />
                      <span className="font-bold text-xs text-slate-800">{ord.truckName}</span>
                    </div>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      ord.status === 'delivering' 
                        ? 'bg-amber-100 text-amber-800 border border-amber-200 animate-pulse'
                        : ord.status === 'completed'
                        ? 'bg-green-100 text-[#22C55E] border border-green-200'
                        : 'bg-red-100 text-red-600 border border-red-200'
                    }`}>
                      {ord.statusLabel}
                    </span>
                  </div>

                  {/* Item rows */}
                  <div className="space-y-1 text-xs text-slate-600">
                    {ord.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>• {it.name} x {it.qty}</span>
                        <span className="font-semibold text-slate-700">฿{it.price * it.qty}</span>
                      </div>
                    ))}
                  </div>

                  {/* Rating Box for Completed Orders */}
                  {ord.status === 'completed' && (
                    <div className="pt-2 border-t border-slate-200/60">
                      {ord.rating ? (
                        <div className="p-2.5 bg-green-50 rounded-2xl border border-green-200 flex justify-between items-center">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-[#22C55E]">คะแนนดาวที่คุณให้:</span>
                            <div className="flex text-amber-400">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  size={14}
                                  fill={s <= ord.rating ? 'currentColor' : 'none'}
                                  className={s <= ord.rating ? 'text-amber-400' : 'text-slate-300'}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-[10px] bg-[#22C55E] text-white font-extrabold px-2 py-0.5 rounded-full">
                            {ord.rating} / 5 ดาว
                          </span>
                        </div>
                      ) : (
                        <BuyerRatingBar
                          currentRating={1}
                          onRate={(score) => handleRateOrder(ord.id, score)}
                        />
                      )}
                    </div>
                  )}

                  {/* Summary & Actions */}
                  <div className="pt-2 border-t border-slate-200/60 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">{ord.date}</span>
                      <span className="font-extrabold text-slate-900">ยอดชำระ: ฿{ord.totalPrice}</span>
                    </div>

                    {ord.status === 'delivering' && (
                      <button
                        onClick={() => {
                          setActiveTab('home');
                          showToast("กำลังเปิดพิกัดรถพุ่มพวงบนแผนที่...");
                        }}
                        className="px-3 py-1.5 bg-[#22C55E] text-white font-bold rounded-xl text-[10px] shadow-xs flex items-center gap-1"
                      >
                        <Navigation size={12} /> ติดตามรถสด
                      </button>
                    )}

                    {ord.status === 'completed' && (
                      <button
                        onClick={() => {
                          setActiveTab('preorder');
                          showToast("เพิ่มรายการสินค้าเดิมลงในหน้าพรีออเดอร์แล้ว!");
                        }}
                        className="px-3 py-1.5 bg-slate-200 text-slate-800 hover:bg-slate-300 font-bold rounded-xl text-[10px] flex items-center gap-1"
                      >
                        <RefreshCw size={12} /> สั่งอีกครั้ง
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-xs divide-y divide-slate-100">
          <div className="p-3 flex justify-between items-center text-slate-700 hover:bg-slate-50">
            <span className="flex items-center gap-2"><MapPin size={16} className="text-[#22C55E]" /> จัดการที่อยู่การจัดส่ง</span>
            <ChevronRight size={14} className="text-slate-400" />
          </div>
          <div className="p-3 flex justify-between items-center text-slate-700 hover:bg-slate-50">
            <span className="flex items-center gap-2"><Settings size={16} className="text-slate-500" /> ตั้งค่าบัญชีผู้ใช้</span>
            <ChevronRight size={14} className="text-slate-400" />
          </div>
          <button
            onClick={() => setAuthStep('welcome')}
            className="w-full p-3 flex justify-between items-center text-[#EF4444] font-bold hover:bg-red-50 text-left"
          >
            <span className="flex items-center gap-2"><LogOut size={16} /> ออกจากระบบ</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    );
  }

  return null;
}

function SellerViews({
  activeTab,
  setActiveTab,
  sellerOnline,
  setSellerOnline,
  sellerProducts,
  setSellerProducts,
  sellerOrders,
  setSellerOrders,
  buyerOrders = [],
  chats,
  activeChatId,
  setActiveChatId,
  chatInput,
  setChatInput,
  handleSendChat,
  userName,
  setRole,
  setAuthStep,
  isLoudspeakerPlaying,
  setIsLoudspeakerPlaying,
  loudspeakerText,
  setLoudspeakerText,
  flashSaleActive,
  toggleFlashSale,
  showToast
}) {
  const [revenuePeriod, setRevenuePeriod] = useState('today');
  const [addProductModal, setAddProductModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('ผักสด');

  // Comprehensive Revenue Data
  const revenueData = {
    today: {
      total: 4250,
      cost: 2770,
      profit: 1480,
      orders: 18,
      avgOrder: 236,
      growth: '+12.5%',
      chart: [
        { label: '06:00', amount: 350 },
        { label: '08:00', amount: 1200 },
        { label: '10:00', amount: 950 },
        { label: '12:00', amount: 450 },
        { label: '14:00', amount: 300 },
        { label: '16:00', amount: 1000 }
      ],
      categories: [
        { name: 'ผักสดสวนครัว', percent: 42, color: '#22C55E', total: 1785 },
        { name: 'เนื้อสัตว์สด', percent: 32, color: '#EF4444', total: 1360 },
        { name: 'ของแห้ง & เครื่องปรุง', percent: 18, color: '#FACC15', total: 765 },
        { name: 'พรีออเดอร์ล่วงหน้า', percent: 8, color: '#3B82F6', total: 340 }
      ],
      payments: { qr: 75, cash: 25 }
    },
    week: {
      total: 28450,
      cost: 18600,
      profit: 9850,
      orders: 114,
      avgOrder: 249,
      growth: '+8.2%',
      chart: [
        { label: 'จ.', amount: 3800 },
        { label: 'อ.', amount: 4100 },
        { label: 'พ.', amount: 3900 },
        { label: 'พฤ.', amount: 4250 },
        { label: 'ศ.', amount: 4800 },
        { label: 'ส.', amount: 4100 },
        { label: 'อา.', amount: 3500 }
      ],
      categories: [
        { name: 'ผักสดสวนครัว', percent: 40, color: '#22C55E', total: 11380 },
        { name: 'เนื้อสัตว์สด', percent: 35, color: '#EF4444', total: 9957 },
        { name: 'ของแห้ง & เครื่องปรุง', percent: 15, color: '#FACC15', total: 4267 },
        { name: 'พรีออเดอร์ล่วงหน้า', percent: 10, color: '#3B82F6', total: 2846 }
      ],
      payments: { qr: 78, cash: 22 }
    },
    month: {
      total: 112400,
      cost: 73060,
      profit: 39340,
      orders: 462,
      avgOrder: 243,
      growth: '+15.4%',
      chart: [
        { label: 'สัปดาห์ 1', amount: 26500 },
        { label: 'สัปดาห์ 2', amount: 28400 },
        { label: 'สัปดาห์ 3', amount: 29000 },
        { label: 'สัปดาห์ 4', amount: 28500 }
      ],
      categories: [
        { name: 'ผักสดสวนครัว', percent: 45, color: '#22C55E', total: 50580 },
        { name: 'เนื้อสัตว์สด', percent: 30, color: '#EF4444', total: 33720 },
        { name: 'ของแห้ง & เครื่องปรุง', percent: 15, color: '#FACC15', total: 16860 },
        { name: 'พรีออเดอร์ล่วงหน้า', percent: 10, color: '#3B82F6', total: 11240 }
      ],
      payments: { qr: 82, cash: 18 }
    },
    year: {
      total: 1245000,
      cost: 809250,
      profit: 435750,
      orders: 5120,
      avgOrder: 243,
      growth: '+22.1%',
      chart: [
        { label: 'ม.ค.', amount: 95000 },
        { label: 'ก.พ.', amount: 102000 },
        { label: 'มี.ค.', amount: 110000 },
        { label: 'เม.ย.', amount: 108000 },
        { label: 'พ.ค.', amount: 115000 },
        { label: 'มิ.ย.', amount: 112400 }
      ],
      categories: [
        { name: 'ผักสดสวนครัว', percent: 44, color: '#22C55E', total: 547800 },
        { name: 'เนื้อสัตว์สด', percent: 32, color: '#EF4444', total: 398400 },
        { name: 'ของแห้ง & เครื่องปรุง', percent: 14, color: '#FACC15', total: 174300 },
        { name: 'พรีออเดอร์ล่วงหน้า', percent: 10, color: '#3B82F6', total: 124500 }
      ],
      payments: { qr: 85, cash: 15 }
    }
  };

  const currentStats = revenueData[revenuePeriod];
  const maxChartVal = Math.max(...currentStats.chart.map(c => c.amount));

  // Rated completed orders visible to Seller
  const completedRatedOrders = buyerOrders.filter(ord => ord.status === 'completed' && ord.rating);

  const handleAddNewProduct = () => {
    if (!newProdName || !newProdPrice) return;
    const newP = {
      id: `p-${Date.now()}`,
      name: newProdName,
      price: Number(newProdPrice),
      originalPrice: Number(newProdPrice),
      unit: 'แพ็ค',
      category: newProdCategory,
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=300&q=80',
      stock: 10,
      tag: 'NEW',
      speed: 'FAST'
    };
    setSellerProducts(prev => [newP, ...prev]);
    setAddProductModal(false);
    setNewProdName('');
    setNewProdPrice('');
    showToast(`เพิ่ม "${newP.name}" ลงในรายการสินค้าเรียบร้อย`);
  };

  // Seller Tab 1: Live Route & Loudspeaker
  if (activeTab === 'home') {
    return (
      <div className="p-4 space-y-4 animate-fadeIn">
        {/* Online Status Toggle */}
        <div className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-3.5 h-3.5 rounded-full ${sellerOnline ? 'bg-[#22C55E] animate-pulse' : 'bg-slate-400'}`}></div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">สถานะเปิดร้านบนแผนที่ GPS</h4>
              <p className="text-[10px] text-slate-400">{sellerOnline ? 'กำลังวิ่งรถอยู่ (ลูกค้ามองเห็นพิกัดคุณสดๆ)' : 'ปิดร้านชั่วคราว'}</p>
            </div>
          </div>
          <button onClick={() => {
            setSellerOnline(!sellerOnline);
            showToast(!sellerOnline ? "เปิดพิกัดร้านค้าบนแผนที่แล้ว" : "ปิดการแชร์พิกัดร้านชั่วคราว");
          }}>
            {sellerOnline ? (
              <ToggleRight size={32} className="text-[#22C55E]" />
            ) : (
              <ToggleLeft size={32} className="text-slate-400" />
            )}
          </button>
        </div>

        {/* GPS Customer Map View */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200">
          <div className="p-3 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Navigation size={16} className="text-[#22C55E] animate-pulse" />
              <span className="text-xs font-bold">แผนที่นำทาง & หมุดลูกค้าร้องขอ</span>
            </div>
            <span className="bg-[#22C55E]/20 text-[#22C55E] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#22C55E]/30">
              {sellerOrders.length} ตำแหน่งลูกค้าใกล้คุณ
            </span>
          </div>

          <div className="w-full h-64 bg-slate-200 relative overflow-hidden shadow-inner">
            <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-70"></div>
            
            <div className="absolute top-1/2 left-0 right-0 h-8 bg-slate-300 border-y-2 border-dashed border-white transform -translate-y-1/2"></div>
            <div className="absolute left-1/3 top-0 bottom-0 w-8 bg-slate-300 border-x-2 border-dashed border-white"></div>
            <div className="absolute left-2/3 top-0 bottom-0 w-8 bg-slate-300"></div>

            {/* Seller Truck Pin */}
            <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
              <div className="bg-emerald-800 text-emerald-300 p-2 rounded-full shadow-xl border-2 border-white flex items-center justify-center animate-bounce">
                <Truck size={18} />
              </div>
              <span className="bg-slate-900 text-white text-[9px] font-bold px-2 py-0.5 rounded-full mt-1 shadow border border-slate-700">
                ตำแหน่งรถของคุณ
              </span>
            </div>

            {/* Customer Pin 1 */}
            <button
              onClick={() => showToast("นำทางไปยัง คุณสมศักดิ์ ม. (หมู่บ้านพฤกษา 12 ซอย 4)")}
              className="absolute top-1/4 left-3/4 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group transition-transform active:scale-95"
            >
              <div className="relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <div className="bg-rose-500 text-white p-1.5 rounded-full shadow-lg border-2 border-white flex items-center justify-center">
                  <User size={14} />
                </div>
              </div>
              <div className="bg-white text-slate-800 text-[9px] font-bold px-2 py-1 rounded-xl shadow-md border border-slate-200 mt-1 flex flex-col items-center">
                <span>คุณสมศักดิ์ (฿180)</span>
                <span className="text-[8px] text-rose-500 font-semibold">เรียกรถมาจอดหน้าบ้าน</span>
              </div>
            </button>

            {/* Customer Pin 2 */}
            <button
              onClick={() => showToast("นำทางไปยัง คุณธนา C. (ปากซอยสุขุมวิท 101/1)")}
              className="absolute top-3/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center group transition-transform active:scale-95"
            >
              <div className="bg-amber-500 text-white p-1.5 rounded-full shadow-lg border-2 border-white flex items-center justify-center">
                <User size={14} />
              </div>
              <div className="bg-white text-slate-800 text-[9px] font-bold px-2 py-1 rounded-xl shadow-md border border-slate-200 mt-1 flex flex-col items-center">
                <span>คุณธนา (฿95)</span>
                <span className="text-[8px] text-amber-600 font-semibold">พรีออเดอร์พร้อมส่ง</span>
              </div>
            </button>

            <div className="absolute bottom-2 left-2 z-30 bg-white/90 backdrop-blur-md px-2.5 py-1.5 rounded-xl shadow-sm border border-slate-200 text-[9px] text-slate-600 flex items-center gap-3">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-700"></span> รถของคุณ</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500"></span> หมุดเรียกรถจอด</span>
            </div>
          </div>
        </div>

        {/* Digital Loudspeaker with Text-To-Speech */}
        <div className="bg-gradient-to-tr from-emerald-900 via-emerald-800 to-slate-900 text-white p-4 rounded-3xl shadow-lg space-y-3 relative overflow-hidden border border-emerald-700/50">
          <div className="flex justify-between items-center border-b border-emerald-700/50 pb-2">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-xl ${isLoudspeakerPlaying ? 'bg-amber-400 text-slate-900 animate-bounce' : 'bg-white/10 text-white'}`}>
                <Radio size={20} />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>เสียงประกาศลำโพงพุ่มพวง</span>
                  {isLoudspeakerPlaying && (
                    <span className="bg-amber-400 text-slate-900 text-[9px] font-black px-2 py-0.2 rounded-full">
                      ● กำลังอ่านเสียงออกลำโพง
                    </span>
                  )}
                </h3>
                <p className="text-[10px] text-emerald-200">เสียงอ่านภาษาไทยผ่านอุปกรณ์ / ลำโพงบลูทูธ</p>
              </div>
            </div>

            <button
              onClick={() => {
                const playing = !isLoudspeakerPlaying;
                setIsLoudspeakerPlaying(playing);
                showToast(playing ? "🔊 เริ่มกระจายเสียงอ่านไทยเรียกลูกค้าเรียบร้อย!" : "ปิดเสียงลำโพงกระจายข่าว");
              }}
              className={`p-2.5 rounded-xl font-extrabold text-xs flex items-center gap-1 transition-all shadow-md ${
                isLoudspeakerPlaying 
                  ? 'bg-amber-400 text-slate-900' 
                  : 'bg-[#22C55E] hover:bg-[#16a34a] text-white'
              }`}
            >
              {isLoudspeakerPlaying ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span>{isLoudspeakerPlaying ? 'หยุดเสียง' : 'เปิดลำโพง'}</span>
            </button>
          </div>

          {isLoudspeakerPlaying && (
            <div className="flex items-center justify-center gap-1 py-1">
              {[40, 80, 50, 100, 70, 30, 90, 60, 40, 85].map((h, i) => (
                <div key={i} style={{ height: `${h}%` }} className="w-1.5 h-6 bg-amber-400 rounded-full animate-pulse"></div>
              ))}
            </div>
          )}

          <div className="space-y-1.5">
            <span className="text-[10px] font-semibold text-emerald-300">เลือกข้อความเสียงประกาศ:</span>
            <div className="grid grid-cols-1 gap-1.5 text-xs">
              {[
                "กับข้าวครับกับข้าว! ผักสด หมูสด อาหารสดใหม่มาถึงหน้าบ้านแล้วครับ!",
                "โปรด่วนเย็นนี้! ผักสดกำละ 10 บาท clearance ก่อนกลับบ้านครับ!",
                "พรีออเดอร์ผักสลัดและเนื้อสดพรุ่งนี้ แจ้งลุงแดงได้เลยนะครับ!"
              ].map((msg, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setLoudspeakerText(msg);
                    showToast("เปลี่ยนข้อความเสียงประกาศเรียบร้อย");
                  }}
                  className={`p-2 rounded-xl text-left text-[11px] transition-all border ${
                    loudspeakerText === msg
                      ? 'bg-white/20 border-amber-400 text-amber-200 font-bold'
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  🔊 "{msg}"
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => showToast("ส่งการแจ้งเตือนเสียง (Push Notification) ไปยังบ้านในรัศมี 1 กม. เรียบร้อย!")}
            className="w-full py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <Bell size={14} /> ส่งเสียงแจ้งเตือนยิงเข้ามือถือบ้านใกล้เคียง (1 กม.)
          </button>
        </div>

        {/* Quick Flash Sale Toggle Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-2xl ${flashSaleActive ? 'bg-rose-500 text-white animate-pulse' : 'bg-rose-100 text-rose-600'}`}>
              <Flame size={22} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">โหมด Clearance ด่วน (ลดราคาผักสด)</h4>
              <p className="text-[10px] text-slate-400">ลดราคาผักสด 30% ตอนเย็น ป้องกันของเหลือตกค้าง</p>
            </div>
          </div>
          <button
            onClick={toggleFlashSale}
            className={`px-3 py-1.5 rounded-xl font-bold text-xs shadow-sm transition-all ${
              flashSaleActive ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {flashSaleActive ? 'เปิดอยู่' : 'เปิดใช้งาน'}
          </button>
        </div>

        {/* Customer Stop Requests */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h4 className="text-xs font-bold text-slate-700">คำเรียกรถมาจอดและสั่งซื้อเข้ามา</h4>
            <span className="text-[10px] text-[#22C55E] font-semibold">{sellerOrders.length} คำขอ</span>
          </div>

          {sellerOrders.map((ord) => (
            <div key={ord.id} className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 space-y-2.5">
              <div className="flex justify-between items-start">
                <div>
                  <h5 className="text-xs font-bold text-slate-800">{ord.customer}</h5>
                  <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin size={12} className="text-[#22C55E]" /> {ord.address}
                  </p>
                </div>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                  {ord.time}
                </span>
              </div>

              <div className="bg-slate-50 p-2 rounded-xl space-y-1">
                {ord.items.map((it, i) => (
                  <div key={i} className="flex justify-between text-[11px] text-slate-600">
                    <span>• {it.name} (x{it.qty})</span>
                    <span className="font-semibold">฿{it.price * it.qty}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center text-xs border-t border-slate-100 pt-2">
                <span className="font-extrabold text-slate-900">รวม ฿{ord.total}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSellerOrders(prev => prev.map(o => o.id === ord.id ? { ...o, status: 'accepted' } : o));
                      showToast(`รับออเดอร์ของ ${ord.customer} เรียบร้อยแล้ว`);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shadow-xs transition-all ${
                      ord.status === 'accepted'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#22C55E] hover:bg-[#16a34a] text-white'
                    }`}
                  >
                    {ord.status === 'accepted' ? '✓ รับออเดอร์แล้ว' : 'กดรับออเดอร์'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Seller Tab 2: Preorder & Stock Management
  if (activeTab === 'preorder') {
    return (
      <div className="p-4 space-y-4">
        {/* Modal Add Product */}
        {addProductModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl space-y-4 border border-slate-100">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <h3 className="font-bold text-sm text-slate-800">เพิ่มสินค้าใหม่บนรถ</h3>
                <button onClick={() => setAddProductModal(false)}>
                  <X size={18} className="text-slate-400" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold mb-1 text-slate-700">ชื่อสินค้าวัตถุดิบ</label>
                  <input
                    type="text"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="เช่น ผักสลัดกรีนโอ๊ค"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-700">ราคาขาย (บาท)</label>
                  <input
                    type="number"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    placeholder="35"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-slate-700">หมวดหมู่</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#22C55E]"
                  >
                    <option value="ผักสด">ผักสด</option>
                    <option value="เนื้อสัตว์">เนื้อสัตว์</option>
                    <option value="ของแห้ง/ไข่">ของแห้ง/ไข่</option>
                    <option value="เครื่องปรุง">เครื่องปรุง</option>
                  </select>
                </div>

                <button
                  onClick={handleAddNewProduct}
                  className="w-full py-3 bg-[#22C55E] hover:bg-[#16a34a] text-white font-bold rounded-xl shadow-md"
                >
                  บันทึกสินค้าใหม่
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-4 rounded-3xl shadow-lg space-y-2 relative overflow-hidden border border-emerald-700/50">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-extrabold bg-[#22C55E]/20 text-[#22C55E] px-3 py-1 rounded-full border border-[#22C55E]/30 flex items-center gap-1">
              <Package size={12} /> ระบบจัดการพรีออเดอร์ & สต็อกบนรถ
            </span>
            <button 
              onClick={() => setAddProductModal(true)}
              className="py-1.5 px-3 bg-[#22C55E] hover:bg-[#16a34a] text-white text-[11px] font-bold rounded-xl flex items-center gap-1 shadow-sm transition-all"
            >
              <Plus size={14} /> เพิ่มรายการ
            </button>
          </div>
          <div>
            <h2 className="text-base font-extrabold text-white">รายการสั่งจองล่วงหน้าและของสดบนรถ</h2>
            <p className="text-xs text-slate-300">อัปเดตราคา จำนวนคงเหลือ และเตรียมจัดของสดให้ผู้ซื้อ</p>
          </div>
        </div>

        <div className="space-y-2">
          {sellerProducts.map((prod) => (
            <div key={prod.id} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
              <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <h4 className="text-xs font-bold text-slate-800 truncate">{prod.name}</h4>
                  {prod.speed === 'HOT' && <span className="bg-red-100 text-red-600 text-[8px] font-black px-1.5 py-0.2 rounded">ขายดี</span>}
                </div>
                <p className="text-[10px] text-slate-400">คงเหลือสต็อก: {prod.stock} {prod.unit}</p>
                <div className="text-xs font-extrabold text-[#22C55E]">
                  ฿{prod.price} <span className="text-[9px] font-normal text-slate-400">/ {prod.unit}</span>
                </div>
              </div>

              <div className="flex gap-1">
                <button
                  onClick={() => {
                    setSellerProducts(prev => prev.map(p => p.id === prod.id ? { ...p, stock: p.stock + 5 } : p));
                    showToast(`เติมสต็อก "${prod.name}" +5 ชิ้น`);
                  }}
                  className="text-[10px] font-bold text-[#22C55E] bg-green-50 px-2.5 py-1.5 rounded-xl border border-green-200"
                >
                  + เติมสต็อก
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Seller Tab 3: Chat
  if (activeTab === 'chat') {
    return (
      <div className="p-4 space-y-3">
        <h2 className="text-base font-bold text-slate-800">แชทพูดคุยกับลูกค้า</h2>
        <div 
          onClick={() => showToast("เปิดการสนทนากับคุณสมชาย")}
          className="bg-white p-3.5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3 cursor-pointer hover:bg-slate-50 transition-all"
        >
          <div className="w-10 h-10 bg-blue-100 text-blue-600 font-bold rounded-full flex items-center justify-center">
            ส
          </div>
          <div className="flex-1">
            <div className="flex justify-between">
              <h4 className="text-xs font-bold text-slate-800">คุณสมชาย (ลูกค้าหน้าบ้าน)</h4>
              <span className="text-[9px] text-slate-400">10:18 น.</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">ลุงแดงครับ วันนี้มีหมูสามชั้นไหมครับ?</p>
          </div>
        </div>
      </div>
    );
  }

  // Seller Tab 4: Profile & Dashboard (Shows Reviews)
  if (activeTab === 'profile') {
    return (
      <div className="p-4 space-y-4 animate-fadeIn">
        {/* Profile Card Header */}
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-gradient-to-tr from-emerald-500 to-[#22C55E] text-white font-bold text-xl rounded-2xl flex items-center justify-center shadow-md border-2 border-white">
              ล
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-slate-800 text-sm">ลุงแดงผักสด</h3>
                <span className="bg-amber-100 text-amber-700 text-[9px] font-extrabold px-2 py-0.5 rounded-full border border-amber-200">
                  ★ 4.9 พ่อค้าดีเด่น
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">ทะเบียน: 1กท 8888 กทม. • รถกระบะดัดแปลง</p>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section for Seller */}
        <div className="bg-white rounded-3xl p-4 shadow-sm border border-slate-100 space-y-3">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
              <Star size={18} className="text-amber-400" fill="currentColor" />
              <span>รีวิวและคะแนนดาวจากลูกค้า</span>
            </h3>
            <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full font-bold">
              {completedRatedOrders.length} รีวิวประเมินแล้ว
            </span>
          </div>

          {completedRatedOrders.length === 0 ? (
            <div className="py-4 text-center text-slate-400 text-xs font-medium space-y-1">
              <p>ยังไม่มีคะแนนรีวิวเพิ่มเติมจากลูกค้าในขณะนี้</p>
              <p className="text-[10px] text-slate-400">(เมื่อผู้ซื้อกดให้ดาวออเดอร์ที่สำเร็จแล้ว คะแนนจะมาแสดงที่นี่ทันที)</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {completedRatedOrders.map(ord => (
                <div key={ord.id} className="p-3 bg-slate-50 rounded-2xl border border-slate-100 space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-800">ออเดอร์ #{ord.id}</span>
                    <div className="flex text-amber-400">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={14}
                          fill={s <= ord.rating ? 'currentColor' : 'none'}
                          className={s <= ord.rating ? 'text-amber-400' : 'text-slate-300'}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-slate-500">
                    <span>ยอดซื้อ: ฿{ord.totalPrice} ({ord.items.length} รายการ)</span>
                    <span className="text-[10px] text-slate-400">{ord.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* DASHBOARD ANALYTICS SECTION */}
        <div className="space-y-3 pt-1 border-t border-slate-200">
          <div className="flex justify-between items-center">
            <h3 className="font-extrabold text-sm text-slate-800 flex items-center gap-1.5">
              <BarChart3 size={18} className="text-[#22C55E]" />
              <span>แดชบอร์ดสรุปรายรับและการขาย</span>
            </h3>
            <span className="text-[10px] text-slate-400">อัปเดตสดแบบเรียลไทม์</span>
          </div>

          {/* Period Filter Tabs */}
          <div className="bg-slate-200/70 p-1 rounded-2xl flex justify-between gap-1 text-xs font-bold text-slate-600">
            {[
              { key: 'today', label: 'วันนี้' },
              { key: 'week', label: 'สัปดาห์นี้' },
              { key: 'month', label: 'เดือนนี้' },
              { key: 'year', label: 'ปีนี้' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setRevenuePeriod(tab.key)}
                className={`flex-1 py-2 rounded-xl transition-all ${
                  revenuePeriod === tab.key
                    ? 'bg-white text-[#22C55E] shadow-sm font-extrabold'
                    : 'hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Hero Revenue Card */}
          <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-950 text-white p-5 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-[#22C55E]/15 rounded-full blur-2xl"></div>
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block mb-1">
                  ยอดขายรวม ({revenuePeriod === 'today' ? 'ประจำวันนี้' : revenuePeriod === 'week' ? 'สัปดาห์นี้' : revenuePeriod === 'month' ? 'เดือนนี้' : 'ปีนี้'})
                </span>
                <div className="text-3xl font-black text-white tracking-tight flex items-baseline gap-2">
                  ฿{currentStats.total.toLocaleString()}
                  <span className="text-xs font-bold text-[#22C55E] bg-[#22C55E]/20 px-2 py-0.5 rounded-full border border-[#22C55E]/30">
                    {currentStats.growth}
                  </span>
                </div>
              </div>
              
              <button 
                onClick={() => showToast("ส่งออกไฟล์รายงานสรุปรายรับ (PDF/Excel) สำเร็จ!")}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-xl text-slate-300 transition-all"
                title="ดาวน์โหลดรายงาน"
              >
                <FileText size={20} />
              </button>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-700/60">
              <div className="bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700/50">
                <span className="text-[9px] text-slate-400 block font-medium">กำไรสุทธิ (ประมาณ)</span>
                <span className="text-xs font-bold text-[#22C55E]">฿{currentStats.profit.toLocaleString()}</span>
              </div>
              <div className="bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700/50">
                <span className="text-[9px] text-slate-400 block font-medium">ออเดอร์สำเร็จ</span>
                <span className="text-xs font-bold text-amber-400">{currentStats.orders} บิล</span>
              </div>
              <div className="bg-slate-800/80 p-2.5 rounded-2xl border border-slate-700/50">
                <span className="text-[9px] text-slate-400 block font-medium">เฉลี่ยต่อบิล</span>
                <span className="text-xs font-bold text-blue-400">฿{currentStats.avgOrder}</span>
              </div>
            </div>
          </div>

          {/* AI Inventory Forecast */}
          <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl space-y-1.5">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs">
              <Sparkles size={16} className="text-amber-600" />
              <span>พยากรณ์สต็อกสินค้าประจำวัน (AI Forecast)</span>
            </div>
            <div className="text-xs text-amber-900 space-y-1 pl-6">
              <p>• <span className="font-bold text-rose-600">พริกขี้หนูสวน</span> ขายดีเป็นพิเศษ คาดว่าจะหมดในอีก 20 นาทีข้างหน้า</p>
              <p>• คำแนะนำตุนของพรุ่งนี้: <span className="font-bold">หมูสามชั้น (+20%)</span> และ <span className="font-bold">ผักบุ้งจีน (+15%)</span></p>
            </div>
          </div>

          {/* Visual Sales Bar Graph Chart */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <BarChart3 size={16} className="text-[#22C55E]" />
                <span>แนวโน้มยอดขายตามช่วงเวลา</span>
              </h4>
              <span className="text-[10px] font-semibold text-slate-400">บาท</span>
            </div>

            <div className="pt-4 pb-1 flex items-end justify-between gap-2 h-32 px-2 border-b border-slate-100">
              {currentStats.chart.map((item, idx) => {
                const heightPercent = Math.round((item.amount / maxChartVal) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded shadow absolute -mt-7 font-bold">
                      ฿{item.amount}
                    </div>
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className="w-full bg-gradient-to-t from-emerald-600 to-[#22C55E] rounded-t-lg shadow-sm transition-all group-hover:from-emerald-700 group-hover:to-emerald-500"
                    ></div>
                    <span className="text-[9px] font-semibold text-[#64748b]">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Package size={16} className="text-[#22C55E]" />
              <span>สัดส่วนยอดขายตามหมวดหมู่</span>
            </h4>

            <div className="space-y-2">
              {currentStats.categories.map((cat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">{cat.name}</span>
                    <span className="font-extrabold text-slate-800">
                      ฿{cat.total.toLocaleString()} ({cat.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${cat.percent}%`, backgroundColor: cat.color }}
                      className="h-full rounded-full"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method Split */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <QrCode size={16} className="text-[#22C55E]" />
              <span>ช่องทางการรับชำระเงิน</span>
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center gap-3">
                <div className="p-2 bg-[#22C55E] text-white rounded-xl">
                  <QrCode size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-emerald-700 font-semibold block">สแกน PromptPay</span>
                  <span className="text-sm font-black text-slate-800">{currentStats.payments.qr}%</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3">
                <div className="p-2 bg-slate-700 text-white rounded-xl">
                  <DollarSign size={18} />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-semibold block">เงินสดหน้าบ้าน</span>
                  <span className="text-sm font-black text-slate-800">{currentStats.payments.cash}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Action Menu */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-xs divide-y divide-slate-100 mt-4">
          <div className="p-3 flex justify-between items-center text-slate-700 hover:bg-slate-50 cursor-pointer">
            <span className="flex items-center gap-2"><QrCode size={16} className="text-[#22C55E]" /> จัดการ PromptPay QR รับเงิน</span>
            <ChevronRight size={14} className="text-slate-400" />
          </div>
          <div className="p-3 flex justify-between items-center text-slate-700 hover:bg-slate-50 cursor-pointer">
            <span className="flex items-center gap-2"><Truck size={16} className="text-slate-500" /> ข้อมูลรถพุ่มพวง & ใบอนุญาต</span>
            <ChevronRight size={14} className="text-slate-400" />
          </div>
        </div>

        <button
          onClick={() => setAuthStep('welcome')}
          className="w-full py-3 bg-red-50 text-[#EF4444] border border-red-100 text-xs font-bold rounded-2xl hover:bg-red-100"
        >
          ออกจากระบบ
        </button>
      </div>
    );
  }

  return null;
}