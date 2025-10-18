import React from 'react';

// مكون الملف الشخصي
const Profile = () => {
  // تنسيق الصفحة
  const containerStyle = { padding: '20px', textAlign: 'center'  };
  const titleStyle = { fontSize: '30px', marginBottom: '20px', color: '#333' };
  const cardContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginTop: '30px'
  };

  const cardStyle = (bgColor) => ({
    backgroundColor: bgColor,
    padding: '20px',
    margin: '10px',
    borderRadius: '15px',
    width: '280px',
    textAlign: 'center',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  });

  const sectionTitle = { fontSize: '22px', marginBottom: '10px', color: '#333' };
  const labelStyle = { fontWeight: 'bold', color: '#555' };
  const valueStyle = { marginBottom: '10px', color: '#777' };
  const logoutButtonStyle = {
    backgroundColor: '#ff4c4c',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background-color 0.3s',
  };

 // تأثير عند تحويم الماوس على البطاقة
 const handleCardHover = (e) => {
  e.currentTarget.style.transform = 'scale(1.05)';
  e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
};

const handleCardLeave = (e) => {
  e.currentTarget.style.transform = 'scale(1)';
  e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
};

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>👤 الملف الشخصي</h1>

      <div style={cardContainerStyle}>
        <div
          style={cardStyle('#e8f0fe')}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
        >
          <h2 style={sectionTitle}>معلومات الحساب</h2>
          <span style={labelStyle}>الاسم:</span>
          <div style={valueStyle}>سماح مومو</div>
          <span style={labelStyle}>البريد الإلكتروني:</span>
          <div style={valueStyle}>sameh@example.com</div>
          <span style={labelStyle}>رقم الهاتف:</span>
          <div style={valueStyle}>+213 668883093</div>
        </div>

        <div
          style={cardStyle('#fff9e6')}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
        >
          <h2 style={sectionTitle}>📊 نشاط المستخدم</h2>
          <span style={labelStyle}>عدد الاستشارات:</span>
          <div style={valueStyle}>استشارة حول القروض العقارية</div>
          <div style={valueStyle}>استشارة حول معدلات فائدة البنوك</div>
          <span style={labelStyle}>عدد التقييمات:</span>
          <div style={valueStyle}>تقييم خاص ببنك CPA</div>
          <div style={valueStyle}>تقييم خاص ببنك SGA</div>
        </div>

        <div
          style={cardStyle('#e6fff5')}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
        >
          <h2 style={sectionTitle}>⚙️ الإعدادات</h2>
          <div style={valueStyle}>🔒 المعلومات الشخصية</div>
          <div style={valueStyle}>🔒 تغيير كلمة المرور</div>
          <div style={valueStyle}>🔒 استرجاع كلمة المرور</div>
          <div style={valueStyle}>🌐 تغيير اللغة</div>
        </div>

        <div
          style={cardStyle('#fce4ec')}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
        >
          <h2 style={sectionTitle}>📁 مستنداتي</h2>
          <div style={valueStyle}>بطاقة تعريف.pdf</div>
          <div style={valueStyle}>شهادة عمل.jpg</div>
          <div style={valueStyle}>شهادة الميلاد .pdf</div>
        </div>

        {/* بطاقة الدعم والمساعدة - في المنتصف وبنص جذاب */}
        <div
          style={cardStyle('#e3f2fd')}
          onMouseEnter={handleCardHover}
          onMouseLeave={handleCardLeave}
        >
          <h2 style={sectionTitle}>📞 الدعم والمساعدة</h2>
          <div style={valueStyle}>
            هل واجهت مشكلة؟ لا تقلق! نحن هنا لمساعدتك في كل خطوة.  
            تواصل معنا مباشرة عبر مركز الدعم للحصول على حلول سريعة وفعالة،  
            أو ارسل لنا سؤالك وسنرد عليك في أقرب وقت ممكن.  
            لا تتردد، راحة بالك هي أولويتنا!
          </div>
        </div>
      </div>

      <button style={logoutButtonStyle}>🚪 تسجيل الخروج</button>
    </div>
  );
};

export default Profile;








