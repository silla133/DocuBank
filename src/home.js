import React from 'react';
import { Link } from 'react-router-dom'; // ت

const Home = () => {
  return (
    <div>
      <h1>مرحبا بك في DocuBank</h1>
      <p>هنا تجد جميع خدماتنا البنكية بكل سهولة!</p>
    </div>
  );
};
const serviceLinks = [
    { icon: 'profile.png', title: 'ملف الحساب الشخصي', path: '/profile' },
    { icon: 'review.png', title: 'ملف تقييم التجارب', path: '/evaluation' },
    { icon: 'compare.png', title: 'ملف المقارنة البنكية', path: '/comparison' },
    { icon: 'consult.png', title: 'ملف الاستشارة البنكية', path: '/consultation' }
  ];
  
 
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '30px',
    marginTop: '2rem',
  }}>
    {serviceLinks.map((service, index) => (
      <Link
        to={service.path}
        key={index}
        style={{ textDecoration: 'none' }} // إزالة الخط الأزرق
      >
        <div
          style={{
            backgroundColor: '#f5faff',
            borderRadius: '15px',
            padding: '20px',
            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
            width: '150px',
            textAlign: 'center',
            transition: 'transform 0.3s',
            color: '#003366' // لون النص داخل الرابط
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <img
            src={service.icon}
            alt={service.title}
            width="70"
            style={{ marginBottom: '10px' }}
          />
          <p style={{
            fontWeight: 'bold',
            fontSize: '14px',
            margin: 0
          }}>
            {service.title}
          </p>
        </div>
      </Link>
    ))}
  </div>

export default Home;
