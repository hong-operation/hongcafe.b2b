import { useState, useRef, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { X, ChevronLeft, ChevronRight, Info } from "lucide-react";

import MobileUniTaro from "@/components/mobile/pages/MobileUniTaro";
import { useIsMobile } from "@/hooks/useMobile";
export default function UniTaro() {
  const isMobile = useIsMobile();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);
  const [showCTA, setShowCTA] = useState(true);
  const ctaSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ctaSectionRef.current) {
        const ctaRect = ctaSectionRef.current.getBoundingClientRect();
        setShowCTA(ctaRect.top > window.innerHeight);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isMobile) return <MobileUniTaro />;

  const galleryImages = [
    {
      src: "https://www.notion.so/image/attachment%3A7535bce3-5f8a-4ee2-983c-7277cfa06952%3A%EC%9C%A0%EB%8B%88%ED%83%80%EB%A1%9C2.png?table=block&id=3c953279-2277-805d-b9bf-f2d055355146&spaceId=e7653279-2277-81ad-86c9-00037a3d3339&width=2000&userId=&cache=v2",
      title: "유니타로 사진1",
    },
    {
      src: "https://www.notion.so/image/attachment%3A72d4a700-7556-4d39-bf94-a2b01eeebf6e%3A%EC%9C%A0%EB%8B%88%ED%83%80%EB%A1%9C3.png?table=block&id=3c953279-2277-80b3-975c-c47dd7270033&spaceId=e7653279-2277-81ad-86c9-00037a3d3339&width=2000&userId=&cache=v2",
      title: "유니타로 사진2",
    },
    {
      src: "https://www.notion.so/image/attachment%3Aa9cea4b8-ed16-42e5-a9dc-c8d4a9566eaa%3A%EC%9C%A0%EB%8B%88%ED%83%80%EB%A1%9C4.png?table=block&id=3c953279-2277-8078-a26f-fb7f6f9cb0c2&spaceId=e7653279-2277-81ad-86c9-00037a3d3339&width=2000&userId=&cache=v2",
      title: "유니타로 사진3",
    },
    {
      src: "https://www.notion.so/image/attachment%3A96fe6268-ff0e-4707-bccc-00fa2b728fd3%3A%EC%9C%A0%EB%8B%88%ED%83%80%EB%A1%9C1.png?table=block&id=3c953279-2277-805c-9cb9-e9f12db64815&spaceId=e7653279-2277-81ad-86c9-00037a3d3339&width=2000&userId=&cache=v2",
      title: "유니타로 사진4",
    },
    {
      src: "https://www.notion.so/image/attachment%3A2303e317-9547-4e2d-b21e-f99a7da3c6c6%3A%EC%9C%A0%EB%8B%88%ED%83%80%EB%A1%9C6.jpg?table=block&id=3c953279-2277-8007-93b7-e50abebcbcd1&spaceId=e7653279-2277-81ad-86c9-00037a3d3339&width=2000&userId=&cache=v2",
      title: "유니타로 사진5",
    },
    {
      src: "https://www.notion.so/image/attachment%3A2e4bc20f-12d6-492c-9036-88bfd940708e%3A%EC%9C%A0%EB%8B%88%ED%83%80%EB%A1%9C6.png?table=block&id=3c953279-2277-80e4-bdb9-d08e60c7c0e4&spaceId=e7653279-2277-81ad-86c9-00037a3d3339&width=2000&userId=&cache=v2",
      title: "유니타로 사진6",
    },
  ];

  const handlePrevImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((prev) =>
        prev === null ? 0 : prev === 0 ? galleryImages.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (selectedImageIdx !== null) {
      setSelectedImageIdx((prev) =>
        prev === null ? 0 : prev === galleryImages.length - 1 ? 0 : prev + 1
      );
    }
  };

  return (
    <div className="site-page page-unitaro" style={{ minHeight: '100vh', background: '#FFFFFF' }}>
      <Header />

      {/* Hero Section - 2 Column Layout */}
      <section
        className="unitaro-hero"
        style={{
          padding: '120px 40px 72px',
          maxWidth: '1080px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: '72px',
          alignItems: 'start',
          marginTop: '60px'
        }}
      >
        {/* Left Column */}
        <div>
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontSize: '10px',
              letterSpacing: '2.5px',
              textTransform: 'uppercase',
              color: '#C8A97A',
              border: '1px solid rgba(200,169,122,0.18)',
              borderRadius: '2px',
              padding: '5px 12px',
              marginBottom: '22px'
            }}
          >
            Program 02 · UniTaro
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "'Noto Serif KR', serif",
              fontSize: 'clamp(30px, 4vw, 52px)',
              fontWeight: 300,
              lineHeight: 1.3,
              marginBottom: '24px',
              color: '#0E0E0E'
            }}
          >
            타로는 이야기를<br />
            꺼내는 <em style={{ fontStyle: 'normal', color: '#C8A97A', fontWeight: 600 }}>창구</em>입니다
          </h1>

          {/* Lead */}
          <p
            className="unitaro-lead mobile-flow-copy"
            style={{
              fontSize: '15px',
              color: 'rgba(14,14,14,.6)',
              lineHeight: 1.9,
              maxWidth: '580px',
              marginBottom: '40px'
            }}
          >
            홍카페는 타로 상담이 사회적 고립을 겪는 분들에게 자신의 이야기를 꺼내고<br />
            감정을 표현할 수 있는 하나의 창구가 될 수 있다고 생각합니다.<br />
            이를 바탕으로 대학 동아리·타로 교육·스터디·모임 등 다양한 활동과<br />
            협업하며 타로 상담의 긍정적인 가치를 확산합니다.
          </p>

          {/* CTA Button */}
          <a
            href="https://forms.gle/RamLCbA7SbhehbUw8"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#C8A97A',
              color: '#fff',
              border: 'none',
              padding: '13px 30px',
              borderRadius: '2px',
              fontSize: '13.5px',
              fontWeight: 500,
              textDecoration: 'none',
              cursor: 'pointer',
              display: 'inline-block',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#9A7850';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#C8A97A';
            }}
          >
            협업 제안하기
          </a>
        </div>

        {/* Right Column - Info Card */}
        <div
          className="unitaro-overview-card"
          style={{
            background: '#0E0E0E',
            padding: '40px',
            borderRadius: '2px',
            border: '1px solid rgba(200,169,122,0.2)'
          }}
        >
          <div style={{ marginBottom: '32px' }}>
            <div
              style={{
                fontSize: '11px',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#C8A97A',
                marginBottom: '12px'
              }}
            >
              Program Overview
            </div>
            <h3
              style={{
                fontFamily: "'Noto Serif KR', serif",
                fontSize: '24px',
                fontWeight: 300,
                color: '#FFFFFF',
                marginBottom: '16px'
              }}
            >
              유니타로
            </h3>
            <p
              style={{
                fontSize: '13px',
                color: 'rgba(255,255,255,.6)',
                lineHeight: 1.8
              }}
            >
              대학 동아리, 타로 교육·스터디·모임 등 커뮤니티 지원 프로그램
            </p>
          </div>

          <div style={{ borderTop: '1px solid rgba(200,169,122,0.2)', paddingTop: '24px' }}>
            <div style={{ marginBottom: '20px' }}>
              <div
                style={{
                  fontSize: '11px',
                  color: '#C8A97A',
                  marginBottom: '6px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                Target
              </div>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}
              >
                <li style={{ fontSize: '13px', color: 'rgba(255,255,255,.7)', marginBottom: '8px' }}>• 대학 타로 동아리 및 학생 커뮤니티</li>
                <li style={{ fontSize: '13px', color: 'rgba(255,255,255,.7)', marginBottom: '8px' }}>• 타로 교육 및 스터디 활동</li>
                <li style={{ fontSize: '13px', color: 'rgba(255,255,255,.7)' }}>• 타로 모임 및 커뮤니티</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Activity Types Section */}
      <section
        className="unitaro-activity-section"
        style={{
          padding: '80px 40px',
          background: '#FFFFFF'
        }}
      >
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div
            style={{
              fontSize: '9.5px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#C8A97A',
              marginBottom: '16px'
            }}
          >
            Who We Support
          </div>
          <h2
            style={{
              fontFamily: "'Noto Serif KR', serif",
              fontSize: 'clamp(28px, 3.5vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.3,
              marginBottom: '18px',
              color: '#0E0E0E'
            }}
          >
            유니타로가<br />
            <strong style={{ fontWeight: 600 }}>지원하는 분야</strong>
          </h2>
          <p
            style={{
              fontSize: '14px',
              color: 'rgba(14,14,14,.58)',
              lineHeight: 1.8,
              marginBottom: '44px'
            }}
          >
            대학, 타로 교육, 스터디, 모임 등 타로를 배우고 나누는 다양한 활동과 함께합니다.
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '16px'
            }}
          >
            {[
              { label: '01', title: '대학 타로 활동', desc: '대학 내 타로 동아리 및 학생 커뮤니티 활동' },
              { label: '02', title: '타로 교육', desc: '타로 이론과 실습을 중심으로 하는 교육 활동' },
              { label: '03', title: '타로 스터디', desc: '타로 학습과 리딩 경험을 공유하는 스터디 활동' },
              { label: '04', title: '타로 모임', desc: '타로를 매개로 소통하고 교류하는 커뮤니티 활동' }
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  borderTop: '1px solid #C8A97A',
                  padding: '22px 18px 20px',
                  background: '#FAFAF8',
                  minHeight: '156px'
                }}
              >
                <span
                  style={{
                    display: 'block',
                    fontSize: '10px',
                    letterSpacing: '1.2px',
                    color: '#C8A97A',
                    marginBottom: '24px'
                  }}
                >
                  {item.label}
                </span>
                <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '10px', color: '#0E0E0E' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '13px', lineHeight: 1.65, color: 'rgba(14,14,14,.58)', margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details Section */}
      <section
        className="unitaro-provide-section"
        style={{
          padding: '88px 40px',
          background: '#EEECE7',
          borderTop: '1px solid #E1DED7',
          borderBottom: '1px solid #E1DED7'
        }}
      >
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          {/* Eyebrow */}
          <div
            style={{
              fontSize: '9.5px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#C8A97A',
              marginBottom: '16px'
            }}
          >
            What We Provide
          </div>

          {/* Section Title */}
          <h2
            style={{
              fontFamily: "'Noto Serif KR', serif",
              fontSize: 'clamp(28px, 3.5vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.3,
              marginBottom: '56px',
              color: '#0E0E0E'
            }}
          >
            유니타로가<br />
            제공하는 것
          </h2>

          {/* Support Boxes Grid */}
          <div
            className="unitaro-support-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '32px'
            }}
          >
            {[
              {
                title: '👤 담당 매니저의 1:1 관리',
                desc: '담당 매니저와의 지속적인 소통을 통해 원활한 활동을 지원합니다.'
              },
              {
                title: '📦 운세 활동 물품 지원',
                desc: '활동 목적과 특성에 맞는 다양한 운세 관련 물품을 지원합니다.'
              },
              {
                title: '📋 활동 콘텐츠 및 운영 방향 지원',
                desc: '지속적이고 안정적인 활동을 위해 콘텐츠 기획 및 운영 방향을 함께 고민합니다.'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: '32px',
                  border: '1px solid rgba(14,14,14,0.1)',
                  borderRadius: '2px',
                  background: '#FFFFFF',
                  transition: 'background 0.3s, transform 0.3s',
                  cursor: 'pointer',
                  marginTop: '0'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#F5F5F5';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#FFFFFF';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#0E0E0E',
                    marginBottom: '12px',
                    wordBreak: 'keep-all',
                    overflowWrap: 'break-word'
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    color: 'rgba(14,14,14,.6)',
                    lineHeight: 1.6,
                    wordBreak: 'keep-all',
                    overflowWrap: 'break-word'
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          <aside
            aria-label="유니타로 지원 안내"
            style={{
              display: 'flex', alignItems: 'center', gap: '16px',
              marginTop: '24px', padding: '20px 24px',
              background: '#F8F7F4', border: '1px solid #D9D3C8',
              borderRadius: '2px', textAlign: 'left'
            }}
          >
            <Info size={24} strokeWidth={1.6} aria-hidden="true" style={{ color: '#A68A60', flexShrink: 0 }} />
            <div style={{ minWidth: 0, flex: 1, wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
              <h3 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600, lineHeight: 1.5, color: '#1F2328' }}>
                유니타로 지원 안내
              </h3>
              <p style={{ margin: 0, fontSize: '16px', fontWeight: 400, lineHeight: 1.7, color: '#514C44' }}>
                세부 지원 내용은 담당 매니저를 통해 안내받으실 수 있습니다.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Collaboration Cases Section */}
      <section className="unitaro-gallery-section" style={{ padding: '88px 40px' }}>
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          {/* Eyebrow */}
          <div
            style={{
              fontSize: '9.5px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#C8A97A',
              marginBottom: '16px'
            }}
          >
            Collaboration Cases
          </div>

          {/* Section Title */}
          <h2
            style={{
              fontFamily: "'Noto Serif KR', serif",
              fontSize: 'clamp(28px, 3.5vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.3,
              marginBottom: '56px',
              color: '#0E0E0E'
            }}
          >
            협업 사례
          </h2>

          {/* Gallery Grid */}
          <div
            className="unitaro-gallery-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px'
            }}
          >
            {galleryImages.map((img, idx) => (
              <div
                key={idx}
                style={{
                  position: 'relative',
                  paddingBottom: '100%',
                  overflow: 'hidden',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  background: '#F5F5F5'
                }}
                onClick={() => setSelectedImageIdx(idx)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImageIdx !== null && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
          onClick={() => setSelectedImageIdx(null)}
        >
          <button
            onClick={() => setSelectedImageIdx(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '24px'
            }}
          >
            <X size={32} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrevImage();
            }}
            style={{
              position: 'absolute',
              left: '20px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '12px',
              borderRadius: '2px'
            }}
          >
            <ChevronLeft size={24} />
          </button>

          <img
            src={galleryImages[selectedImageIdx].src}
            alt="Modal"
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
              objectFit: 'contain'
            }}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNextImage();
            }}
            style={{
              position: 'absolute',
              right: '20px',
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              padding: '12px',
              borderRadius: '2px'
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* CTA Section */}
      <section
        ref={ctaSectionRef}
        className="unitaro-cta-section"
        style={{
          width: '100%',
          background: '#0E0E0E',
          padding: '80px 40px',
          textAlign: 'center'
        }}
      >
        <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: "'Noto Serif KR', serif",
              fontSize: 'clamp(24px, 3vw, 40px)',
              fontWeight: 300,
              color: '#FFFFFF',
              marginBottom: '14px',
              lineHeight: 1.4
            }}
          >
            협업 <em style={{ fontStyle: 'normal', color: '#C8A97A', fontWeight: 600 }}>제안하기</em>
          </h2>
          <p
            style={{
              fontSize: '13.5px',
              color: 'rgba(255,255,255,.4)',
              marginBottom: '36px',
              lineHeight: 1.8
            }}
          >
            대학, 타로 교육·스터디·모임 등 다양한 타로 활동과의 협업을 기다립니다.
          </p>
          <a
            href="https://forms.gle/RamLCbA7SbhehbUw8"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#C8A97A',
              color: '#0E0E0E',
              border: 'none',
              padding: '15px 40px',
              borderRadius: '2px',
              fontSize: '14px',
              fontWeight: 500,
              textDecoration: 'none',
              display: 'inline-block',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#9A7850';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#C8A97A';
            }}
          >
            협업 제안하기
          </a>
        </div>
      </section>

      {/* Sticky CTA Button */}
      {showCTA && (
        <a
          className="unitaro-sticky-cta"
          href="https://forms.gle/RamLCbA7SbhehbUw8"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: '#C8A97A',
            color: '#FFFFFF',
            padding: '12px 24px',
            borderRadius: '9999px',
            fontWeight: 600,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            zIndex: 40,
            transition: 'all 0.3s',
            cursor: 'pointer',
            fontSize: '14px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#9A7850';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#C8A97A';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
          }}
        >
          협업 제안하기
        </a>
      )}

      <Footer />
    </div>
  );
}
