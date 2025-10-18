import React from 'react';

// مكون صفحة "من نحن"
const AboutPage = () => {
  // تنسيق الصفحة
  const containerStyle = {
    padding: '50px 20px',
    fontFamily: 'Arial, sans-serif',
    textAlign: 'center', // العنوان في المنتصف
    backgroundColor: 'transparent', // إزالة الخلفية
  };

  const titleStyle = {
    fontSize: '40px',
    color: '#2c3e50',
    marginBottom: '20px',
    fontWeight: 'bold',
  };

  const sectionTitle = {
    fontSize: '30px',
    color: '#34495e', // اللون الداكن للعناوين
    fontWeight: '600',
    marginBottom: '15px',
    textAlign: 'center', // محاذاة العنوان في المنتصف
  };

  const paragraphStyle = {
    fontSize: '18px',
    color: '#555',
    lineHeight: '2,5',
    maxWidth: '900px',
    margin: '0 auto',
    textAlign: 'right', // محاذاة النصوص لليمين
  };

  // تنسيق البطاقات
  const cardContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '20px',
    marginTop: '40px',
    flexWrap: 'wrap', // لضمان أن البطاقات تنتقل لأسفل في الشاشات الصغيرة
  };

  const cardStyle = (bgColor) => ({
    backgroundColor: bgColor,
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
    flex: '1 1 calc(50% - 20px)', // توزيع البطاقات بالتساوي
    marginBottom: '20px',
    maxWidth: '45%', // لتحديد حجم البطاقة
  });

  // تنسيق الصور لأعضاء الفريق
  const teamContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '40px',
    flexWrap: 'wrap',
    marginTop: '30px',
  };

  const teamMemberStyle = {
    textAlign: 'center',
    width: '250px',
    padding: '30px',
    backgroundColor: '#f5f5f5', // لون خلفية البطاقة
    borderRadius: '15px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  };

  const teamImageStyle = {
    width: '140px',
    height: '140px',
    borderRadius: '50%',
    marginBottom: '20px',
    objectFit: 'cover',
    transition: 'transform 0.3s ease',
  };

  const memberNameStyle = {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#333',
  };

  const memberRoleStyle = {
    fontSize: '18px',
    color: '#7f8c8d',
  };

  // تأثير عند تحويم الماوس على الصور
  const handleMemberHover = (e) => {
    e.target.style.transform = 'scale(1.1)';
    e.target.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.2)';
  };

  const handleMemberLeave = (e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
  };
  

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>  من نحن؟</h1>

      {/* عرض بطاقات "مهمتنا" و "فريق العمل" */}
      <div style={cardContainerStyle}>
        {/* بطاقة "مهمتنا" */}
        <div style={cardStyle('#e3f2fd')}>
          <h2 style={sectionTitle}>مهمتنا</h2>
          <p style={paragraphStyle}>
            نحن نسعى جاهدين لتوفير حلول مالية مبتكرة ومناسبة لجميع أفراد المجتمع،
            من خلال تقديم خدمات مصرفية مرنة وآمنة. هدفنا هو تقديم أفضل تجربة ممكنة لعملائنا
            وتحقيق الشمول المالي في جميع أنحاء الجزائر.
          </p>
        </div>

        {/* بطاقة "فريق العمل" */}
        <div style={cardStyle('#f5f5f5')}>
          <h2 style={sectionTitle}>فريق العمل</h2>
          <p style={paragraphStyle}>
            فريقنا مكون من مجموعة من المحترفين ذوي الخبرة، الذين يعملون معاً لتقديم حلول مصرفية
            تناسب احتياجات العملاء. كل عضو في فريقنا يسعى لتحقيق أهدافنا وتقديم الدعم الأمثل لعملائنا.
          </p>
        </div>
      </div>

      {/* عرض فريق العمل */}
      <div style={teamContainerStyle}>
        {/* بطاقة عضو الفريق */}
        <div
          style={teamMemberStyle}
          onMouseEnter={handleMemberHover}
          onMouseLeave={handleMemberLeave}
        >
          <img
            src="/member3.jpg"
            alt="Member"
            style={teamImageStyle}
          />
          <div style={memberNameStyle}>الفريق التسويقي</div>
          <div style={memberRoleStyle}>يتكفل بتنفيذ الخطط التسويقية الجاذبة لاكبر عدد من المستخدمين وتعزيز الوعي بالمنصة وخدماتها</div>
        </div>

        {/* بطاقة عضو الفريق */}
        <div
          style={teamMemberStyle}
          onMouseEnter={handleMemberHover}
          onMouseLeave={handleMemberLeave}
        >
          <img
            src="/member2.jpg"
            alt="Member"
            style={teamImageStyle}
          />
          <div style={memberNameStyle}>الفريق التقني</div>
          <div style={memberRoleStyle}>يسهر على تصميم ،تطوير وتصميم البرنامج كما يعمل على ضمان استمرارية تشغيل المنصة و تحديثها بانتظامو معالجة اي مشكلات تقنية قد تطرأ</div>
        </div>

        {/* بطاقة عضو الفريق */}
        <div
          style={teamMemberStyle}
          onMouseEnter={handleMemberHover}
          onMouseLeave={handleMemberLeave}
        >
          <img
            src="/member1.jpg"
            alt="Member"
            style={teamImageStyle}
          />
          <div style={memberNameStyle}>الفريق الاداري </div>
          <div style={memberRoleStyle}>يتولى الاشراف على العمليات اليومية وضمان سير العمل بكفاءة عالية من خلال التنسيق بين مختلف الاقسام ، متابعة الاداء واتخاذ القرارات الادارية المناسبة</div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;






