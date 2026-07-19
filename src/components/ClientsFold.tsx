import React from 'react';
import Reveal from './Reveal';

export default function ClientsFold() {
  const logosRow1 = [
    { name: 'Logo 3', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34640a85efdcace5d9ef_50116b5069c9d9a1e1a4ebda12e9d7a1_3.webp' },
    { name: 'Logo 21', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34658d1d65accee1ea5a_00f7d14e086abdbff32d692de5af5d96_21.webp' },
    { name: 'Logo 20', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3464b655ec275701f9c2_fa0244d1d71ee9c77a8ed48b5e8acd46_20.webp' },
    { name: 'Logo 18', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34633d693ffbcb40b667_9e8f0a39d99fc4d61f56155243a97bd3_18.webp' },
    { name: 'Logo 17', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34636183a8366ef7e2d5_0798370c5988ee2c367e85a711e94721_17.webp' },
    { name: 'Logo 11', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34676183a8366ef7e370_239365bcc2ce5397a46c22d4f4c03380_11.webp' },
    { name: 'Logo 16', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34633be86ad00d29bcda_952cd6dc2328e4167b4f99bc4b9c003f_16.webp' },
    { name: 'Logo 15', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c346389ae8a5b886ff52c_642bbed956ddf39643c226703afb6064_15.webp' },
    { name: 'Logo 22', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c346480510b6120ecc48f_9953d2d503cc2f53863f62b76cc7a5c1_22.webp' },
    { name: 'Logo 9', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3467d5cd0cbe221d0f98_1524c43487ac0a0a439bb5a4c1a96020_9.webp' },
    { name: 'Logo 14', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3463798d6660aecb7fa1_b854a0c3902127f51284df09912345cd_14.webp' },
    { name: 'Logo 4', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34653bacf15121369377_3890d4ef606bbded9be5cf5f991afb5f_4.webp' }
  ];

  const logosRow2 = [
    { name: 'Logo 13', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34639dc3c0a8577ba693_1cbecba6666eff5aeb38664136ce2708_13.webp' },
    { name: 'Logo 7', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34675181f5e5ef370b13_115aca7a73152d35fb9cddd8c4ea8356_7.webp' },
    { name: 'Logo 8', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3467781f05dbe1605256_09ed6c5131789f85c411a271ea60fb44_8.webp' },
    { name: 'Assembly', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c46f5da2e9face60f6bba_fa8406df672e15ea37bcaa4507d5599b_Assembly.webp' },
    { name: 'Logo 10', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34674c144835110044b0_93e0da42eb56052560297334bc59dbb4_10.webp' },
    { name: 'Logo 19', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3463e12054eb143154fa_9bb7d02fc6983983a646a26cb65e4580_19.webp' },
    { name: 'Logo 5', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3465823ceddfc819bf49_f0d6ba684aaab23fe30b3a59c609a8f2_5.webp' },
    { name: 'Logo 2', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34643bacf15121369339_27a666cc333e2344b569a3e59cd05087_2.webp' },
    { name: 'Logo 1', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c3465733cc01e875bf447_691c28d35cbd08d5c7169620a0eb00ec_1.webp' },
    { name: 'Logo 12', url: 'https://cdn.prod.website-files.com/5fb66f27ac4ca586233ee142/6a0c34622cd95b44481b72ec_2a986b6472e2f45865b2e77bfd517d62_12.webp' }
  ];

  const marqueeStyle: React.CSSProperties = {
    display: 'flex',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    position: 'relative',
    width: '100%',
    padding: '20px 0',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    borderBottom: '1px solid rgba(255,255,255,0.1)',
    marginTop: '-1px' // Overlap borders
  };

  const trackStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    width: 'max-content'
  };

  const logoGroupStyle: React.CSSProperties = {
    display: 'flex',
    gap: '120px',
    paddingRight: '120px',
    alignItems: 'center'
  };

  const imgStyle: React.CSSProperties = {
    height: '130px', // Increased size
    width: 'auto',
    objectFit: 'contain',
    filter: 'brightness(0) invert(1)'
  };

  return (
    <div style={{
      width: '100vw',
      backgroundColor: '#050505',
      color: '#fff',
      padding: '120px 0',
      position: 'relative',
      zIndex: 10
    }}>
      {/* CSS for marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>

      <div style={{ padding: '0 5vw', marginBottom: '80px' }}>
        <Reveal>
          <h3 className="eyebrow" style={{ marginBottom: '24px', color: '#FF00EE', opacity: 1, letterSpacing: '0.05em' }}>
            CLIENTS
          </h3>
          <h2 style={{
            fontFamily: 'var(--heading)',
            fontSize: '75px',
            fontWeight: 300,
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: '-0.04em',
            color: '#fff'
          }}>
            Clients that <span style={{ color: '#FF00EE', fontStyle: 'italic', fontWeight: 400 }}>trust</span><br/>
            us with their <span style={{ color: '#FF00EE', fontStyle: 'italic', fontWeight: 400 }}>brands</span>
          </h2>
          <p className="text-body" style={{ maxWidth: '1000px', fontSize: 'clamp(14px, 1.5vw, 16px)', lineHeight: 1.6, opacity: 0.8, margin: 0, fontWeight: 300 }}>
            Six engagements where the brand changed how the business was perceived, positioned, or chosen. Six engagements where the brand changed how the business was perceived. Six engagements where the brand changed how the business was perceived, positioned, or chosen.Six engagements where the brand changed how the business was perceived, positioned, or chosen.Six
          </p>
        </Reveal>
      </div>

      <div style={marqueeStyle}>
        <div style={{ ...trackStyle, animation: 'marquee 30s linear infinite' }}>
          <div style={logoGroupStyle}>
            {logosRow1.map((logo, j) => (
              <img key={`1-a-${j}`} src={logo.url} alt={logo.name} style={imgStyle} />
            ))}
          </div>
          <div style={logoGroupStyle}>
            {logosRow1.map((logo, j) => (
              <img key={`1-b-${j}`} src={logo.url} alt={logo.name} style={imgStyle} />
            ))}
          </div>
        </div>
      </div>

      <div style={{ ...marqueeStyle, borderTop: 'none' }}>
        <div style={{ ...trackStyle, animation: 'marqueeReverse 30s linear infinite' }}>
          <div style={logoGroupStyle}>
            {logosRow2.map((logo, j) => (
              <img key={`2-a-${j}`} src={logo.url} alt={logo.name} style={imgStyle} />
            ))}
          </div>
          <div style={logoGroupStyle}>
            {logosRow2.map((logo, j) => (
              <img key={`2-b-${j}`} src={logo.url} alt={logo.name} style={imgStyle} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
