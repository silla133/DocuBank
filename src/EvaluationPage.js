

import React, { useState } from 'react';

function EvaluationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [bank, setBank] = useState('');
  const [experience, setExperience] = useState('');
  const [rating, setRating] = useState('');
  const [hovered, setHovered] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!bank || !experience || !rating) {
      alert('يرجى ملء جميع الحقول قبل الإرسال.');
      return;
    }
    setSubmitted(true);
    setBank('');
    setExperience('');
    setRating('');
  };

  const containerStyle = {
    maxWidth: '800px',
    margin: '40px auto',
    fontFamily: 'Tahoma, sans-serif',
    direction: 'rtl',
    textAlign: 'right',
    padding: '0 20px',
  };

  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
    padding: '20px',
    marginBottom: '20px',
    borderRight: '5px solid #003366',
  };

  const titleStyle = {
    color: '#003366',
    fontSize: '26px',
    marginBottom: '10px',
  };

  const labelStyle = {
    fontWeight: 'bold',
    marginBottom: '8px',
    display: 'block',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    marginBottom: '15px',
  };

  const ratingStyle = {
    display: 'flex',
    flexDirection: 'row-reverse',
    gap: '8px',
  };
  const starStyle = {
    cursor: 'pointer',
    fontSize: '26px',
    transition: 'color 0.2s',
    marginLeft: '5px',
  };
  const submitButtonStyle = {
    backgroundColor: '#003366',
    color: '#fff',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
  };

  const successStyle = {
    backgroundColor: '#e6ffed',
    border: '1px solid #a1e6b2',
    padding: '12px',
    borderRadius: '8px',
    color: '#1e7e34',
    marginTop: '15px',
  };

  const reviewCardStyle = {
    backgroundColor: '#f2f2f2',
    borderRadius: '10px',
    padding: '15px',
    marginBottom: '12px',
    borderRight: '4px solid #ccc',
  };

  const reviews = [
    {
      name: 'عميل بنك CPA',
      text: 'الخدمة كانت ممتازة من بنك CPA. الموظفون كانوا محترفين ومتعاونين.',
      stars: 5,
    },
    {
      name: 'عميلة بنك BADR',
      text: 'الخدمة جيدة لكن وقت الانتظار طويل في الفرع.',
      stars: 3,
    },
  ];

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>📝 شاركنا تقييم تجربتك البنكية</h1>
        <p style={{ color: '#555' }}>
          نرحب بملاحظاتك لتحسين جودة الخدمات البنكية. شاهد آراء الآخرين أو أضف تقييمك الخاص.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={cardStyle}>
        <label style={labelStyle}>اختر البنك:</label>
        <select value={bank} onChange={(e) => setBank(e.target.value)} style={inputStyle}>
          <option value="">-- اختر البنك --</option>
          <option value="CPA">CPA - القرض الشعبي الجزائري</option>
          <option value="BNA">BNA - البنك الوطني الجزائري</option>
          <option value="BDL">BDL - بنك التنمية المحلية</option>
          <option value="BEA">BEA - بنك الجزائر الخارجي</option>
          <option value="BADR">BADR - بنك الفلاحة والتنمية الريفية</option>
          <option value="SGA">SGA - بنك السكن</option>
          <option value="CNEP">CNEP - بنك الادخار الوطني</option>
        </select>

        <label style={labelStyle}>وصف تجربتك:</label>
        <textarea
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          rows="4"
          placeholder="اكتب ملاحظاتك هنا..."
          style={inputStyle}
        />

        <label style={labelStyle}>التقييم العام:</label>
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}></label>
          <div style={{ display: 'flex', flexDirection: 'row-reverse' }}>
            {[1, 2, 3, 4, 5].reverse().map((star) => (
              <span
                key={star}
                style={{
                  ...starStyle,
                  color: star <= (hovered || rating) ? '#FFD700' : '#ccc',
                }}
                onMouseEnter={() => setHovered(star)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => setRating(String(star))}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <button type="submit" style={submitButtonStyle}>إرسال التقييم</button>

        {submitted && <div style={successStyle}>✅ تم استلام التقييم، شكرًا لمشاركتك معنا!</div>}
      </form>

      <div style={cardStyle}>
        <h2 style={titleStyle}>📢 آراء بعض العملاء</h2>
        {reviews.map((review, idx) => (
          <div key={idx} style={reviewCardStyle}>
            <strong>{review.name}</strong>
            <p style={{ margin: '5px 0' }}>{review.text}</p>
            <p>{'⭐'.repeat(review.stars)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EvaluationPage;







  


