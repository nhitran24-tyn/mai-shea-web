import { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Clock, 
  Zap, 
  Target, 
  Users, 
  CheckCircle2, 
  ArrowRight,
  Brain,
  ChefHat,
  Trophy,
  Heart,
  Smartphone,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Tính năng', href: '#features' },
    { name: 'Cách hoạt động', href: '#how-it-works' },
    { name: 'Thử thách 7 ngày', href: '#challenge' },
    { name: 'Đối tác', href: '#partners' },
    { name: 'Về chúng tôi', href: '#about' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className="text-xl font-bold tracking-tight text-gray-900">SHEA</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-gray-600 hover:text-primary font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 font-medium hover:text-primary">Đăng nhập</button>
              <button className="btn-primary py-2 text-sm">Thử ngay miễn phí</button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-gray-600 hover:text-primary font-medium"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col space-y-3">
                <button className="text-gray-600 font-medium py-2">Đăng nhập</button>
                <button className="btn-primary w-full">Thử ngay miễn phí</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-emerald-50 rounded-bl-[100px] hidden lg:block"></div>
      <div className="absolute top-20 left-10 -z-10 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-60"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-emerald-700 uppercase bg-emerald-100 rounded-full">
              Manta Health Presents
            </span>
            <p className="text-lg md:text-xl text-amber-600 font-medium mb-4">
              “Trong cuộc sống sinh viên bận rộn, sự tiện lợi thường thay thế dinh dưỡng.”
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Bữa sáng lành mạnh mỗi ngày chỉ với <span className="text-primary">SHEA</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Trợ lý AI thông minh giúp bạn xây dựng thói quen ăn sáng tốt đẹp dù lịch học dày đặc. Nhanh chóng, tiết kiệm và đầy đủ dinh dưỡng.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary flex items-center justify-center gap-2">
                Bắt đầu ngay hôm nay <ArrowRight size={20} />
              </button>
              <button className="btn-outline flex items-center justify-center gap-2">
                Xem cách SHEA hoạt động
              </button>
            </div>
            
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt="User" 
                    className="w-10 h-10 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-500">
                <span className="font-bold text-gray-900">1,200+</span> sinh viên đã tham gia
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&q=80&w=1000" 
                alt="Healthy Breakfast" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-lg z-20 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-primary">
                <Zap size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Chuẩn bị trong</p>
                <p className="font-bold text-gray-900">10 Phút</p>
              </div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg z-20 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-secondary">
                <Heart size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Dinh dưỡng</p>
                <p className="font-bold text-gray-900">Cân bằng AI</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Problem = () => {
  const stats = [
    { label: "Sinh viên bỏ bữa sáng", value: "65%", icon: <Users className="text-red-500" /> },
    { label: "Ăn đồ ăn nhanh/không lành mạnh", value: "80%", icon: <Zap className="text-amber-500" /> },
    { label: "Cần giải pháp từ cộng đồng", value: "92%", icon: <CheckCircle2 className="text-emerald-500" /> },
  ];

  return (
    <section className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Thực trạng đáng báo động</h2>
          <p className="text-lg text-gray-600">
            Sinh viên thường bỏ bữa sáng hoặc ăn đồ ăn nhanh vì lịch học dày đặc, thiếu kiến thức dinh dưỡng, dẫn đến thiếu năng lượng và vấn đề sức khỏe lâu dài.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSHEA = () => {
  return (
    <section id="about" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" 
                alt="AI Analysis" 
                className="rounded-3xl shadow-xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 rounded-full -z-10"></div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">SHEA là gì?</h2>
            <p className="text-lg text-gray-600 mb-8">
              <span className="font-bold text-primary">SHEA (Smart Healthy Eating Assistant)</span> là nền tảng AI tiên phong được thiết kế riêng cho sinh viên Việt Nam. Chúng tôi không chỉ cung cấp công thức, chúng tôi xây dựng lối sống.
            </p>
            
            <ul className="space-y-4">
              {[
                "Phân tích thói quen ăn uống bằng AI",
                "Tối ưu hóa theo lịch học và ngân sách sinh viên",
                "Kết nối nguồn thực phẩm sạch từ đối tác uy tín",
                "Khuyến khích thói quen qua gamification"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-primary shrink-0">
                    <CheckCircle2 size={14} />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
            
            <button className="mt-10 btn-primary">Tìm hiểu thêm về chúng tôi</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    {
      title: "1. Thu thập dữ liệu",
      desc: "SHEA tìm hiểu về sở thích, dị ứng, lịch học và ngân sách của bạn.",
      icon: <BarChart3 size={32} />,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "2. Hợp tác phát triển",
      desc: "Làm việc cùng Suni Green Farm để đảm bảo nguồn nguyên liệu tươi sạch.",
      icon: <Users size={32} />,
      color: "bg-emerald-100 text-emerald-600"
    },
    {
      title: "3. Triển khai đa nền tảng",
      desc: "Truy cập SHEA dễ dàng qua Website hoặc Ứng dụng di động mọi lúc.",
      icon: <Smartphone size={32} />,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "4. Gợi ý cá nhân hóa",
      desc: "Nhận thực đơn bữa sáng <15 phút, tiết kiệm và đầy đủ dinh dưỡng.",
      icon: <ChefHat size={32} />,
      color: "bg-amber-100 text-amber-600"
    }
  ];

  return (
    <section id="how-it-works" className="section-padding bg-bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cách SHEA hoạt động</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Quy trình thông minh giúp bạn có bữa sáng hoàn hảo chỉ trong vài bước đơn giản.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gray-200 -z-10"></div>
              )}
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center card-hover h-full">
                <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform group-hover:rotate-12`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "Gợi ý AI Cá Nhân Hóa",
      desc: "Thuật toán AI phân tích sâu sở thích để đưa ra thực đơn bạn thực sự yêu thích.",
      icon: <Brain className="text-primary" />
    },
    {
      title: "Công Thức Siêu Tốc",
      desc: "Tất cả món ăn đều có thể chuẩn bị trong dưới 15 phút, phù hợp với buổi sáng bận rộn.",
      icon: <Clock className="text-primary" />
    },
    {
      title: "Theo Dõi Tiến Độ",
      desc: "Biểu đồ trực quan giúp bạn thấy rõ sự cải thiện về sức khỏe và thói quen hàng ngày.",
      icon: <Target className="text-primary" />
    },
    {
      title: "Thử Thách & Phần Thưởng",
      desc: "Tham gia thử thách 7 ngày để nhận voucher từ các đối tác uy tín như TH Group, Ashima.",
      icon: <Trophy className="text-primary" />
    }
  ];

  return (
    <section id="features" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tính năng nổi bật</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Những công cụ mạnh mẽ giúp bạn làm chủ bữa sáng và sức khỏe của mình.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-6 p-8 rounded-3xl bg-white border border-gray-100 shadow-sm card-hover">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Partners = () => {
  const partners = [
    { name: "Suni Green Farm", desc: "Nông trại xanh, thực phẩm sạch", logo: "S" },
    { name: "IVegan Supershop", desc: "Thực phẩm thuần chay cao cấp", logo: "I" },
    { name: "National Institute of Nutrition", desc: "Cố vấn chuyên môn dinh dưỡng", logo: "N" },
    { name: "Ashima Mushroom Hotpot", desc: "Ẩm thực nấm thiên nhiên", logo: "A" },
    { name: "TH Group", desc: "Sữa sạch cho sức khỏe Việt", logo: "T" },
    { name: "An Nam Gourmet", desc: "Thực phẩm nhập khẩu chất lượng", logo: "G" },
  ];

  return (
    <section id="partners" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Đối tác đồng hành</h2>
          <p className="text-gray-600">Chúng tôi hợp tác với những đơn vị uy tín nhất để mang lại giá trị tốt nhất cho bạn.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {partners.map((partner, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl font-bold text-gray-400 group-hover:bg-primary group-hover:text-white transition-colors mb-4">
                {partner.logo}
              </div>
              <h4 className="text-sm font-bold text-gray-900 mb-1">{partner.name}</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{partner.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Challenge = () => {
  return (
    <section id="challenge" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-[40px] p-8 md:p-16 relative overflow-hidden shadow-2xl">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-20 -mb-20"></div>

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="text-white">
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-white/20 rounded-full">
                Hot Challenge
              </span>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Thử thách 7 ngày ăn sáng lành mạnh
              </h2>
              <p className="text-lg text-emerald-50 mb-8">
                Thay đổi bản thân chỉ trong một tuần. Tham gia ngay để nhận lộ trình cá nhân hóa và cơ hội nhận bộ quà tặng sức khỏe từ TH Group & Suni Green Farm.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-primary hover:bg-emerald-50 px-8 py-4 rounded-full font-bold transition-all shadow-lg active:scale-95">
                  Tham gia ngay
                </button>
                <div className="flex items-center gap-2 text-sm font-medium">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/100?img=${i + 20}`} className="w-8 h-8 rounded-full border-2 border-primary" referrerPolicy="no-referrer" />
                    ))}
                  </div>
                  <span>+450 người đang tham gia</span>
                </div>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20">
                <div className="space-y-4">
                  {[
                    { day: "Ngày 1", task: "Bữa sáng giàu Protein", done: true },
                    { day: "Ngày 2", task: "Smoothie xanh năng lượng", done: true },
                    { day: "Ngày 3", task: "Yến mạch qua đêm", done: false },
                    { day: "Ngày 4", task: "Trứng & Bơ nướng", done: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/10 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${item.done ? 'bg-white text-primary' : 'border-2 border-white/30 text-white/30'}`}>
                          {item.done && <CheckCircle2 size={14} />}
                        </div>
                        <span className="font-bold">{item.day}</span>
                      </div>
                      <span className="text-sm text-emerald-100">{item.task}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
              <span className="text-xl font-bold tracking-tight">SHEA</span>
            </div>
            <p className="text-gray-400 mb-6">
              Trợ lý AI thông minh giúp sinh viên Việt Nam xây dựng thói quen ăn sáng lành mạnh, tiết kiệm và hiệu quả.
            </p>
            <div className="flex gap-4">
              {['facebook', 'instagram', 'linkedin', 'twitter'].map(social => (
                <a key={social} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-gray-400 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Khám phá</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Tính năng</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cách hoạt động</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Thử thách 7 ngày</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Công thức nấu ăn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Công ty</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Về Manta Health</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Đối tác</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Blog sức khỏe</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Bản tin</h4>
            <p className="text-gray-400 mb-4 text-sm">Nhận mẹo dinh dưỡng và ưu đãi mới nhất từ SHEA.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email của bạn" 
                className="bg-gray-800 border-none rounded-full px-4 py-2 text-sm w-full focus:ring-2 focus:ring-primary"
              />
              <button className="bg-primary p-2 rounded-full hover:bg-emerald-600 transition-colors">
                <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 MANTA HEALTH. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <AboutSHEA />
        <HowItWorks />
        <Features />
        <Partners />
        <Challenge />
        
        {/* Final CTA */}
        <section className="section-padding text-center bg-bg-cream">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Sẵn sàng thay đổi buổi sáng của bạn?</h2>
            <p className="text-lg text-gray-600 mb-10">
              Gia nhập cộng đồng hàng ngàn sinh viên đang sống khỏe mạnh hơn mỗi ngày cùng SHEA.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="btn-primary text-lg px-10 py-4">Bắt đầu miễn phí ngay</button>
              <button className="btn-outline text-lg px-10 py-4">Tải ứng dụng</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
