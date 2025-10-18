
import React, { useState, useRef } from 'react';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ComparisonPage from './ComparisonPage';  // المسار الصحيح للملف
import ConsultationPage from './ConsultationPage';  // المسار الصحيح للملف
import EvaluationPage from './EvaluationPage';  // المسار الصحيح للملف
import ProfilePage from './ProfilePage';  // المسار الصحيح للملف
import AboutPage from './AboutPage';
import BankServices from './BankServices';  // المسار الصحيح للملف
import './App.css';  // تأكد من أنك قد قمت بإضافة ملف CSS الخاص بك هنا
import Chatbot from 'react-chatbot-kit';
// src/App.js
import { ChevronDown } from 'lucide-react';

// صفحات إضافية
const About = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h1>من نحن</h1>
    <p>نحن هنا لمساعدتك على تسهيل الخدمات البنكية.</p>
  </div>
);
const Comparison = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h1>مقارنة البنوك</h1>
    <p>قارن بين عروض وخدمات مختلف البنوك بسهولة.</p>
  </div>
);
const Evaution = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h1>تقييم التجارب البنكية</h1>
    <p>شكرا لتجربتك الشخصية.</p>
  </div>
);

const Profile = () => (
  <div style={{ padding: '20px', textAlign: 'center' }}>
    <h1>الملف الشخصي</h1>
    <p>معلوماتك الشخصية وإعدادات حسابك.</p>
  </div>
);

// الصفحة الرئيسية
const Home = () => {
  const backgroundStyle = {
    backgroundImage: 'url(background.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100vh',
  };
  const serviceLinks = [
    { icon: 'profile.png', title: 'ملف الحساب الشخصي', path: '/profile' },
    { icon: 'review.png', title: 'ملف تقييم التجارب', path: '/evaluation' },
    { icon: 'compare.png', title: 'ملف المقارنة البنكية', path: '/comparison' },
    { icon: 'consult.png', title: 'ملف الاستشارة البنكية', path: '/consultation' }
  ];
  
  const scrollRef = useRef(null);
  const [isFRHovered, setIsFRHovered] = useState(false);

  const scroll = (scrollOffset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollOffset, behavior: 'smooth' });
    }
  };
 

  const banks = [

    { logo: 'cpa-logo.png', name: 'CPA'  },
    {  logo: 'bna-logo.png', name: 'BNA' },
    {  logo: 'bdl-logo.png', name: 'BDL' },
    {  logo: 'badr-logo.png', name: 'BADR' },
    { logo: 'sga-logo.png', name: 'SGA' },
    { logo: 'bea-logo.png', name: 'BEA' },
    { logo: 'cnep-logo.png', name: 'CNEP' }
  ];

  return (
    <div className="App" style={backgroundStyle}>
      {/* الشريط العلوي */}
      <div style={{
        backgroundColor: '#001f3f',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '5px 20px',
        fontSize: '14px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src="facebook-icon.png" alt="facebook" width="20" className="hover-effect" />
          <img src="instagram-icon.png" alt="instagram" width="20" className="hover-effect" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span className="hover-effect">ابحث</span>
          <img src="search-icon.png" alt="search" width="18" className="hover-effect" />
        </div>
      </div>

      {/* شريط التنقل */}
      <div style={{
        backgroundColor: '#003366',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '10px 0',
        gap: '30px',
        position: 'relative'
      }}>
       <Link to="/about" style={navLinkStyle} className="hover-effect flex items-center gap-1">
  من نحن
  <ChevronDown size={14} />
</Link>

<Link to="/consultation" style={navLinkStyle} className="hover-effect flex items-center gap-1">
  استشارة
  <ChevronDown size={16} />
</Link>

<Link to="/comparison" style={navLinkStyle} className="hover-effect flex items-center gap-1">
  مقارنة بين البنوك
  <ChevronDown size={16} />
</Link>

<Link to="/evaluation" style={navLinkStyle} className="hover-effect flex items-center gap-1">
  تقييم التجارب
  <ChevronDown size={16} />
</Link>

<Link to="/profile" style={navLinkStyle} className="hover-effect flex items-center gap-1">
  الملف الشخصي
  <ChevronDown size={16} />
</Link>

        {/* FR خيار */}
        <div
          style={{ color: 'white', fontWeight: 'bold', position: 'relative', cursor: 'pointer' }}
          onMouseEnter={() => setIsFRHovered(true)}
          onMouseLeave={() => setIsFRHovered(false)}
        >
          FR
          {isFRHovered && (
            <div style={{
              position: 'absolute',
              top: '100%',
              backgroundColor: '#003366', 
              color: 'white',
              padding: '10px',
              borderRadius: '5px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              zIndex: 10
            }}>
              <p>العربية</p>
              <p>الفرنسية</p>

            </div>
          )}
        </div>
      </div>

      {/* العنوان الرئيسي */}
      <h1 style={{
        color: '#00bfff',
        textShadow: '1px 1px 2px gray',
        padding: '20px',
        fontSize: '28px',
        textAlign: 'center'
      }}>
        لترتقي بتجربتك البنكية الى مستوى جديد من الاحترافية الذكية <span style={{ color: '#003366' }}>DocuBank+</span>
      </h1>

      {/* سطر البنوك مع الأسهم */}
      <div style={{ position: 'relative', margin: '20px' }}>
        {/* زر السحب لليسار */}
        <button
          onClick={() => scroll(200)}
          style={{ ...arrowButtonStyle, right: 0, left: 'unset' }}
        >
          ‹
        </button>

        {/* السكربار */}
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            overflowX: 'auto',
            scrollBehavior: 'smooth',
            gap: '30px',
            padding: '20px',
            alignItems: 'center'
          }}
        >
          {banks.map((bank, index) => (
  <Link
  to={`/bank-services/${encodeURIComponent(bank.name)}`}

    key={index}
    style={{ textAlign: 'center', minWidth: '130px', textDecoration: 'none', color: 'inherit' }}
  >
    <img src={bank.logo} alt={bank.name} width="137" className="bank-logo" />
    <p style={{ marginTop: '15px', fontWeight: 'bold' }}>{bank.name}</p>
  </Link>
))}


        </div>

        {/* زر السحب لليمين */}
        <button
          onClick={() => scroll(100)}
          style={{ ...arrowButtonStyle, right: 'right', left: 0 }}
        >
          ›
        </button>
      </div>

      {/* الخدمات السفلية */}
      <div style={{
  display: 'flex',
  justifyContent: 'center',
  flexWrap: 'wrap',
  gap: '50px',
  marginTop: '9rem',
}}>
  {serviceLinks.map((service, index) => (
    <Link
      to={service.path}
      key={index}
      style={{ textDecoration: 'none' }} // حتى لا يظهر الخط الأزرق
    >
      <div
        style={{
          backgroundColor: '#f5faff',
          borderRadius: '15px',
          padding: '10px',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
          width: '100px',
          textAlign: 'center',
          transition: 'transform 0.3s',
          color: '#003366'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <img
          src={service.icon}
          alt={service.title}
          width="100"
          style={{ marginBottom: '0px' }}
        />
        <p style={{
          fontWeight: 'center',
          fontSize: '20px',
          margin: 0
        }}>
          {service.title}
        </p>
      </div>
    </Link>
  ))}
</div>



</div>
);
};

// تنسيق الروابط
const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '16px',
  fontWeight: 'bold',
  transition: 'color 0.3s',
};

// تنسيق أزرار السحب
const arrowButtonStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  backgroundColor: '#003366',
  color: 'white',
  border: 'none',
  fontSize: '24px',
  cursor: 'pointer',
  padding: '10px',
  zIndex: 1,
};

// التطبيق
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/consultation" element={<ConsultationPage />} /> {/* إضافة رابط صفحة الاستشارة */}
        <Route path="/evaluation" element={<EvaluationPage />} />  {/* إضافة رابط صفحة تقييم التجارب */}
        <Route path="/comparison" element={<ComparisonPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/bank-services/:bankName" element={<BankServices />} />
      </Routes>
    </Router>
  );
}

export default App;



