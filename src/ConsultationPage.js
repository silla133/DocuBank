import React, { useState } from 'react';

const Consultation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    consultationType: '',
    details: ''
  });

  const [showPayment, setShowPayment] = useState(false);
  const [showSmartPayment, setShowSmartPayment] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPayment(true);
  };

  const handleSmartConsultation = () => {
    setShowSmartPayment(true);
  };

  const handleSmartPaymentComplete = () => {
    setShowChat(true);
  };

  return (
    <div className="consultation-container" dir="rtl" style={{ padding: '2rem', textAlign: 'right' }}>
      <h1 style={{ textAlign: 'center' }}>استشارات مالية فورية</h1>
      <p style={{ textAlign: 'center' }}>مرجعك الموثوق للاستشارات البنكية المتخصصة.</p>

      <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div className="input-group">
          <label>الاسم الكامل:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="أدخل اسمك"
            required
            style={{ width: '100%', textAlign: 'right' }}
          />
        </div>

        <div className="input-group">
          <label>البريد الإلكتروني:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="أدخل بريدك الإلكتروني"
            required
            style={{ width: '100%', textAlign: 'right' }}
          />
        </div>

        <div className="input-group">
          <label>نوع الاستشارة:</label>
          <select
            name="consultationType"
            value={formData.consultationType}
            onChange={handleChange}
            required
            style={{ width: '100%', textAlign: 'right' }}
          >
            <option value="">اختر نوع الاستشارة</option>
            <option value="قروض">قروض</option>
            <option value="حسابات بنكية">حسابات بنكية</option>
            <option value="استثمار">استثمار</option>
            <option value="خدمات أخرى">خدمات أخرى</option>
          </select>
        </div>

        <div className="input-group">
          <label>تفاصيل إضافية:</label>
          <textarea
            name="details"
            value={formData.details}
            onChange={handleChange}
            placeholder="أدخل التفاصيل"
            required
            style={{ width: '100%', textAlign: 'right' }}
          ></textarea>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
          <button
            type="submit"
            style={{ backgroundColor: '#003366', color: 'white', padding: '10px 20px' }}
          >
            إرسال الاستشارة
          </button>

          <button
            type="button"
            onClick={handleSmartConsultation}
            style={{ backgroundColor: '#FF9900', color: 'white', padding: '10px 20px' }}
          >
            استشارة ذكية
          </button>
        </div>
      </form>

      {showPayment && (
        <div style={{ marginTop: '20px', background: '#f0f0f0', padding: '20px', borderRadius: '10px' }}>
          <h3>بطاقة الدفع - 200 دج</h3>
          <input placeholder="رقم البطاقة" style={{ display: 'block', margin: '10px 0', textAlign: 'right' }} />
          <input placeholder="تاريخ الانتهاء" style={{ display: 'block', margin: '10px 0', textAlign: 'right' }} />
          <input placeholder="CVV" style={{ display: 'block', margin: '10px 0', textAlign: 'right' }} />
          <button style={{ backgroundColor: '#003366', color: 'white' }}>تأكيد الدفع</button>
        </div>
      )}

      {showSmartPayment && !showChat && (
        <div style={{ marginTop: '20px', background: '#fff3e0', padding: '20px', borderRadius: '10px' }}>
          <h3>بطاقة الدفع للاستشارة الذكية - 300 دج</h3>
          <input placeholder="رقم البطاقة" style={{ display: 'block', margin: '10px 0', textAlign: 'right' }} />
          <input placeholder="تاريخ الانتهاء" style={{ display: 'block', margin: '10px 0', textAlign: 'right' }} />
          <input placeholder="CVV" style={{ display: 'block', margin: '10px 0', textAlign: 'right' }} />
          <button
            onClick={handleSmartPaymentComplete}
            style={{ backgroundColor: '#FF9900', color: 'white' }}
          >
            تأكيد الدفع
          </button>
        </div>
      )}

      {showChat && (
        <div style={{
          marginTop: '20px',
          background: '#e0f7fa',
          padding: '10px',
          borderRadius: '10px',
          maxWidth: '400px',
          marginRight: 'auto',
          marginLeft: 'auto'
        }}>
          <h4 style={{ textAlign: 'center' }}>الشات الذكي</h4>
          <textarea placeholder="اكتب استفسارك هنا..." style={{ width: '100%', height: '80px', textAlign: 'right' }} />
          <button style={{ marginTop: '10px', width: '100%', backgroundColor: '#00796b', color: 'white' }}>
            إرسال الاستشارة الذكية
          </button>
        </div>
      )}
    </div>
  );
};

export default Consultation;










