import { useCallback, useState } from "react";
import UniTaroCarousel from "@/components/UniTaroCarousel";
import { unitaroGalleryImages as gallery } from "@/lib/unitaroGallery";
import { Info, GraduationCap, BookOpen, Library, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MobileCard, MobileEyebrow, MobileLead, MobileMain, MobileSection, MobileTitle } from "../MobileUI";
import MobileImageLightbox from "../MobileImageLightbox";

export default function MobileUniTaro() {
  const [preview, setPreview] = useState<{ src: string; title: string } | null>(null);

  const closePreview = useCallback(() => setPreview(null), []);

  return <div className="mobile-page-shell"><Header /><MobileMain>
    <MobileSection className="m-first-section"><MobileEyebrow>Program 02 · UniTaro</MobileEyebrow><MobileTitle as="h1">타로는 이야기를 꺼내는 <span className="m-gold">창구</span>입니다</MobileTitle><MobileLead>홍카페는 타로 상담이 사회적 고립을 겪는 분들에게 자신의 이야기를 꺼내고 감정을 표현할 수 있는 하나의 창구가 될 수 있다고 생각합니다. 이를 바탕으로 대학 동아리·타로 교육·스터디·모임 등 다양한 활동과 협업하며 타로 상담의 긍정적인 가치를 확산합니다.</MobileLead><a href="https://forms.gle/RamLCbA7SbhehbUw8" target="_blank" rel="noopener noreferrer" className="m-btn m-btn-primary">협업 제안하기</a>
      <MobileCard className="m-overview-card"><span className="m-small-label">PROGRAM OVERVIEW</span><h3>유니타로</h3><p>대학 동아리, 타로 교육·스터디·모임 등 커뮤니티 지원 프로그램</p><div className="m-divider" /><span className="m-small-label">TARGET</span><ul className="m-clean-list"><li>대학 타로 동아리 및 학생 커뮤니티</li><li>타로 교육 및 스터디 활동</li><li>타로 모임 및 커뮤니티</li></ul></MobileCard>
    </MobileSection>

    <MobileSection>
      <MobileEyebrow>Who We Support</MobileEyebrow>
      <MobileTitle>유니타로가 <strong>지원하는 분야</strong></MobileTitle>
      <MobileLead>대학, 타로 교육, 스터디, 모임 등 타로를 배우고 나누는 다양한 활동과 함께합니다.</MobileLead>
      <div className="m-stack">
        {[
          { icon: GraduationCap, title: "대학 타로 활동", desc: "대학 내 타로 동아리 및 학생 커뮤니티 활동" },
          { icon: BookOpen, title: "타로 교육", desc: "타로 이론과 실습을 중심으로 하는 교육 활동" },
          { icon: Library, title: "타로 스터디", desc: "타로 학습과 리딩 경험을 공유하는 스터디 활동" },
          { icon: Users, title: "타로 모임", desc: "타로를 매개로 소통하고 교류하는 커뮤니티 활동" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="m-card" style={{ background: '#FAFAF8', border: '1px solid #E6DFD3', cursor: 'default' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
              <span aria-hidden="true" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '44px', height: '44px', flexShrink: 0, background: '#F1EDE5', borderRadius: '3px', color: '#A68A60' }}>
                <Icon size={24} strokeWidth={1.5} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ margin: '0 0 5px', fontSize: '16px', lineHeight: 1.45 }}>{title}</h3>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.7, color: '#605D57', wordBreak: 'keep-all', overflowWrap: 'break-word' }}>{desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MobileSection>

    <MobileSection tone="soft"><MobileEyebrow>What We Provide</MobileEyebrow><MobileTitle>유니타로가 <strong>제공하는 것</strong></MobileTitle><div className="m-stack">{[["👤","담당 매니저의 1:1 관리","담당 매니저와의 지속적인 소통을 통해 원활한 활동을 지원합니다."],["📦","운세 활동 물품 지원","활동 목적과 특성에 맞는 다양한 운세 관련 물품을 지원합니다."],["📋","활동 콘텐츠 및 운영 방향 지원","지속적이고 안정적인 활동을 위해 콘텐츠 기획 및 운영 방향을 함께 고민합니다."]].map(([icon,title,desc])=><MobileCard className="m-inline-card" key={title}><span className="m-icon" aria-hidden="true">{icon}</span><div style={{ minWidth: 0, overflowWrap: 'break-word' }}><h3>{title}</h3><p>{desc}</p></div></MobileCard>)}</div>
      <aside
        aria-label="유니타로 지원 안내"
        style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          marginTop: '24px', padding: '16px',
          background: '#F8F7F4', border: '1px solid #D9D3C8',
          borderRadius: '2px', textAlign: 'left'
        }}
      >
        <Info size={22} strokeWidth={1.6} aria-hidden="true" style={{ color: '#A68A60', flexShrink: 0 }} />
        <div style={{ minWidth: 0, flex: 1, wordBreak: 'keep-all', overflowWrap: 'break-word' }}>
          <h3 style={{ margin: '0 0 4px', fontSize: '15px', fontWeight: 600, lineHeight: 1.5, color: '#1F2328' }}>
            유니타로 지원 안내
          </h3>
          <p style={{ margin: 0, fontSize: '15px', fontWeight: 400, lineHeight: 1.7, color: '#514C44' }}>
            세부 지원 내용은 담당 매니저를 통해 안내받으실 수 있습니다.
          </p>
        </div>
      </aside>
    </MobileSection>

    <MobileSection><MobileEyebrow>Collaboration Cases</MobileEyebrow><MobileTitle>협업 <strong>사례</strong></MobileTitle><UniTaroCarousel images={gallery} mobile previewOpen={preview !== null} onOpen={(index) => setPreview(gallery[index])} /></MobileSection>

    <MobileSection tone="dark" className="m-center"><MobileTitle>협업 <span className="m-gold">제안하기</span></MobileTitle><MobileLead light>대학, 타로 교육·스터디·모임 등 다양한 타로 활동과의 협업을 기다립니다.</MobileLead><a href="https://forms.gle/RamLCbA7SbhehbUw8" target="_blank" rel="noopener noreferrer" className="m-btn m-btn-primary">협업 제안하기</a></MobileSection>
  </MobileMain><Footer /><MobileImageLightbox src={preview?.src ?? null} alt={preview?.title ?? "유니타로 사진"} showTitle={false} onClose={closePreview} /></div>;
}
