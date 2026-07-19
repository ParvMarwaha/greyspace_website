import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Reveal from './Reveal';

function ArticleCard({ article, index, total, onHover }: { article: any, index: number, total: number, onHover: () => void }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true);
        onHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        flexShrink: 0,
        height: '186px', // Exactly 1/3 of 560px
        padding: '32px 40px',
        borderBottom: index < total - 1 ? '1px solid rgba(255,255,255,0.2)' : 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        backgroundColor: isHovered ? 'rgba(255,255,255,0.04)' : 'transparent',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px' }}>
        <h4 style={{ fontSize: '18px', fontWeight: 400, margin: 0, lineHeight: 1.4, maxWidth: '280px' }}>
          {article.title}
        </h4>
        <span style={{
          fontSize: '18px',
          color: isHovered ? '#FF00EE' : 'rgba(255,255,255,0.3)',
          fontWeight: 400,
          transition: 'color 0.3s ease'
        }}>
          {article.id}
        </span>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <span className="text-body" style={{ margin: 0 }}>{article.date}</span>
        <span className="text-body" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
          Read Article ↗
        </span>
      </div>
    </div>
  );
}

export default function InsightsFold() {
  const articles = [
    { 
      id: '01', 
      title: 'Why every successful rebrand starts long before design.', 
      date: '24 June 2026',
      desc: 'A strong identity is built on strategic clarity, not aesthetics alone. Discover how research and positioning lay the foundation for brands that remain relevant as they grow.',
      image: '/portfolio/agency_portfolio_1_1783613537974.png'
    },
    { 
      id: '02', 
      title: 'The paradox of choice in digital product experiences.', 
      date: '12 May 2026',
      desc: 'When does more functionality become a burden? We explore how minimalist UX design and reductive interfaces actually increase user engagement.',
      image: '/portfolio/agency_portfolio_7_1783615474397.png'
    },
    { 
      id: '03', 
      title: 'How to position your B2B SaaS for enterprise buyers.', 
      date: '04 April 2026',
      desc: 'Enterprise buyers don\'t buy features, they buy risk mitigation and business transformation. Here is how to evolve your B2B positioning for scale.',
      image: '/portfolio/agency_portfolio_5_1783615080392.png'
    },
    { 
      id: '04', 
      title: 'Typography as a tool for emotional connection.', 
      date: '18 March 2026',
      desc: 'Beyond legibility, typography carries the subconscious tone of your brand. We analyze how typefaces subconsciously shape brand perception.',
      image: '/portfolio/agency_portfolio_2_1783613547324.png'
    },
    { 
      id: '05', 
      title: 'Building brand architecture that scales gracefully.', 
      date: '02 Feb 2026',
      desc: 'As companies acquire products and enter new markets, their brand architecture often breaks. Learn how to strategically structure for the future.',
      image: '/portfolio/agency_portfolio_4_1783613567201.png'
    },
    { 
      id: '06', 
      title: 'The role of subtle motion in modern brand identities.', 
      date: '15 Jan 2026',
      desc: 'Static logos are no longer enough. We dive into how kinetic identities and micro-interactions bring digital brands to life and boost retention.',
      image: '/portfolio/agency_portfolio_6_1783615098514.png'
    }
  ];

  const [activeArticleId, setActiveArticleId] = useState(articles[0].id);
  const activeArticle = articles.find(a => a.id === activeArticleId) || articles[0];

  return (
    <div style={{ backgroundColor: '#050505', color: '#fff', width: '100vw', padding: '120px 5vw' }}>
      
      {/* Header Section */}
      <Reveal style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '40px',
        marginBottom: '60px'
      }}>
        <div style={{ flex: '1.2', minWidth: '400px' }}>
          <span style={{ 
            color: '#FF00EE', 
            fontSize: '22px', 
            letterSpacing: '0.05em', 
            display: 'block', 
            marginBottom: '24px',
            fontWeight: 500,
            textTransform: 'uppercase'
          }}>
            Insights
          </span>
          <h2 style={{
            fontFamily: 'var(--heading)',
            fontSize: '50px',
            fontWeight: 300,
            margin: 0,
            lineHeight: 1.1,
            letterSpacing: '-0.04em',
            color: '#ffffff'
          }}>
            What we are <span style={{ fontStyle: 'italic', fontWeight: 400 }}>thinking about.</span>
          </h2>
        </div>
        
        <p className="text-body" style={{
          margin: 0,
          flex: '1',
          minWidth: '350px',
          paddingTop: '20px' // to push it down slightly to match the image baseline
        }}>
          Just perspectives from the work we do every day on positioning, identity, digital experiences,
          and the decisions that shape brands over time and drive meaningful growth.
        </p>
      </Reveal>

      {/* Main Content Grid */}
      <Reveal delay={0.1} style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'stretch' }}>
        
        {/* Left Column: Featured Article */}
        <div style={{
          flex: '1.4', // Slightly wider than right column
          minWidth: '400px',
          height: '558px', // 3 * 186px
          position: 'relative',
          borderRadius: '16px',
          overflow: 'hidden',
          backgroundColor: '#000000',
          border: '1px solid rgba(255,255,255,0.2)', // Matches right column
          display: 'flex',
          flexDirection: 'column',
        }}>
          {/* Image Section (Top 55%) */}
          <div style={{ height: '55%', position: 'relative', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeArticle.id + "-img"}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={activeArticle.image} 
                alt="Featured Insight" 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </AnimatePresence>
          </div>

          {/* Text Section (Bottom 45%) */}
          <div style={{ 
            height: '45%', 
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            zIndex: 2
          }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeArticle.id + "-text"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <h3 style={{ fontSize: '26px', fontWeight: 400, color: '#FF00EE', margin: 0, lineHeight: 1.3, maxWidth: '90%' }}>
                  {activeArticle.title}
                </h3>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '30px' }}>
                  <p style={{ fontSize: '15px', lineHeight: 1.6, opacity: 0.9, margin: 0, maxWidth: '75%', fontWeight: 300 }}>
                    {activeArticle.desc}
                  </p>
                  <button className="liquid-btn liquid-btn-white" style={{ borderRadius: '8px', padding: '12px 24px' }}>
                    <span>Read Article ↗</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: Article List (Native Scroll) */}
        <div style={{
          flex: '1',
          minWidth: '350px',
          height: '558px', // Exact constrained height to force scroll (3 * 186)
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '16px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#0a0a0a'
        }}>
          {/* Scrollable Track */}
          <div 
            className="hide-scroll"
            style={{ 
              flex: 1,
              overflowY: 'auto', 
              minHeight: 0, 
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
          }}>
            <style>{`.hide-scroll::-webkit-scrollbar { display: none; }`}</style>
            <div style={{ display: 'flex', flexDirection: 'column', paddingBottom: '100px' }}>
              {articles.map((article, index) => (
                <ArticleCard 
                  key={article.id} 
                  article={article} 
                  index={index} 
                  total={articles.length} 
                  onHover={() => setActiveArticleId(article.id)}
                />
              ))}
            </div>
          </div>
          
          {/* Scroll Indicator Gradient */}
          <div style={{
            position: 'absolute',
            bottom: 0, left: 0, right: 0,
            height: '80px',
            background: 'linear-gradient(to top, rgba(10,10,10,1) 0%, rgba(10,10,10,0) 100%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
            paddingBottom: '20px',
            pointerEvents: 'none',
            zIndex: 10
          }}>
            <span style={{ fontSize: '12px', opacity: 0.4, letterSpacing: '0.05em', color: '#fff' }}>
              Scroll for more ↓
            </span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
