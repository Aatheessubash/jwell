import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Gem, Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      id="about"
      style={{
        backgroundColor: '#161514',
        color: '#FAF7F2',
        padding: '90px 48px 48px',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(197, 160, 89, 0.25)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            paddingBottom: '60px',
            borderBottom: '1px solid rgba(197, 160, 89, 0.18)',
            marginBottom: '60px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Sparkles size={16} color="#DFBF77" />
              <span
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: '20px',
                  letterSpacing: '0.3em',
                  color: '#FAF7F2',
                  fontWeight: 600,
                }}
              >
                LUSTUM NURES
              </span>
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '17px',
                color: '#AAA59C',
                lineHeight: 1.6,
                maxWidth: '340px',
              }}
            >
              Created for the connoisseur of rare natural beauty. Every gem is hand-selected and meticulously sculpted to unveil its eternal brilliance.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#DFBF77',
                marginBottom: '16px',
                fontWeight: 600,
              }}
            >
              Private Salons & Ateliers
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#AAA59C' }}>
              <li>Place Vendôme, Paris</li>
              <li>Rue du Rhône, Geneva</li>
              <li>Madison Avenue, New York</li>
              <li>Ginza Central, Tokyo</li>
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#DFBF77',
                marginBottom: '16px',
                fontWeight: 600,
              }}
            >
              Haute Joaillerie Standards
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#AAA59C' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Gem size={14} color="#C5A059" />
                <span>GIA & HRD Antwerp Certified</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={14} color="#C5A059" />
                <span>100% Traceable Conflict-Free Diamonds</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Compass size={14} color="#C5A059" />
                <span>RJCC Responsible Jewellery Council Member</span>
              </div>
            </div>
          </div>

          <div>
            <h4
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '11px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#DFBF77',
                marginBottom: '16px',
                fontWeight: 600,
              }}
            >
              Private Salon Inquiries
            </h4>
            <p style={{ fontSize: '12px', color: '#AAA59C', marginBottom: '14px' }}>
              Receive private salon invitations and early access to archival releases.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="email"
                placeholder="Enter private email"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(197, 160, 89, 0.3)',
                  padding: '10px 14px',
                  borderRadius: '20px',
                  color: '#FAF7F2',
                  fontSize: '11px',
                  fontFamily: "'Montserrat', sans-serif",
                  flex: 1,
                  outline: 'none',
                }}
              />
              <button
                className="btn-gold"
                style={{
                  padding: '10px 16px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '11px',
            color: '#6B665F',
            fontFamily: "'Montserrat', sans-serif",
            gap: '16px',
          }}
        >
          <div>
            © {new Date().getFullYear()} LUSTUM NURES HAUTE JOAILLERIE. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '24px' }}>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>Terms of Salon Service</span>
            <span style={{ cursor: 'pointer' }}>Certificate Verification</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
