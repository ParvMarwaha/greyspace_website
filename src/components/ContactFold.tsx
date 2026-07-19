import React from 'react';
import Reveal from './Reveal';

export default function ContactFold() {
  const formFields = [
    { label: '01 First Name', placeholder: 'Your Name' },
    { label: '02 Organization', placeholder: 'Company / Studio / Brand' },
    { label: '03 Professional Email', placeholder: 'name@company.com' },
    { label: '04 Challenge and Ambition', placeholder: 'Describe the challenge you are solving and the ambition you are after.', isLast: true }
  ];

  return (
    <div style={{
      width: '100vw',
      backgroundColor: '#050505',
      color: '#fff',
      padding: '120px 5vw',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '60px',
      zIndex: 10,
      position: 'relative'
    }}>
      
      {/* Left Column */}
      <Reveal
        style={{
          flex: '1',
          minWidth: '250px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          paddingBottom: '24px'
        }}
      >
        <div>
          <p style={{
            margin: 0,
            fontSize: '22px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            lineHeight: 1.8,
            color: '#fff',
            opacity: 0.8
          }}>
            Most<br/>
            Engagements<br/>
            Begin within<br/>
            a week of<br/>
            inquiry
          </p>
        </div>
        
        <div style={{ marginTop: 'auto', paddingTop: '100px' }}>
          <div style={{ marginBottom: '8px', fontSize: '18px' }}>
            <span style={{ color: '#FF00EE', fontWeight: 400 }}>Email : </span>
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>gspacedesign@gmail.com</span>
          </div>
          <div style={{ fontSize: '18px' }}>
            <span style={{ color: '#FF00EE', fontWeight: 400 }}>Phone : </span>
            <span style={{ fontStyle: 'italic', fontWeight: 300 }}>9988998899</span>
          </div>
        </div>
      </Reveal>

      {/* Right Column */}
      <Reveal
        delay={0.2}
        style={{
          flex: '2.5',
          minWidth: '400px',
          display: 'flex',
          flexDirection: 'column',
          gap: '80px' // big gap between heading and form
        }}
      >
        {/* Huge Headline */}
        <h2 style={{
          fontFamily: 'var(--heading)',
          fontSize: '75px',
          fontWeight: 400,
          margin: 0,
          lineHeight: 1.15,
          letterSpacing: '-0.04em'
        }}>
          We would love<br/>
          to work with <span style={{ fontStyle: 'italic' }}>you.</span>
        </h2>

        {/* Form Fields */}
        <form style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {formFields.map((field, index) => (
            <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <label style={{ fontSize: '13px', opacity: 0.9, letterSpacing: '-0.02em' }}>{field.label}</label>
              <div style={{
                borderBottom: '1px solid rgba(255,255,255,0.15)',
                paddingBottom: '16px',
                display: 'flex',
                alignItems: 'center'
              }}>
                {field.isLast && <span style={{ color: '#FF00EE', marginRight: '8px', fontWeight: 600, fontSize: '12px' }}>|</span>}
                <input 
                  type="text"
                  placeholder={field.placeholder}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: '#fff',
                    fontSize: '13px',
                    width: '100%',
                    outline: 'none',
                    opacity: 0.4,
                    fontWeight: 300
                  }}
                />
              </div>
            </div>
          ))}

          {/* Submit Button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '32px' }}>
            <button
              type="button"
              className="liquid-btn liquid-btn-white"
            >
              <span>SUBMIT TO CONNECT →</span>
            </button>
          </div>
        </form>
      </Reveal>

    </div>
  );
}
