const services = [
  {
    number: "01",
    title: "AI Strategy",
    description: "사업 목표에서 출발해 가장 임팩트 있는 AI 기회를 찾고, 실행 가능한 로드맵으로 설계합니다.",
    tags: ["AI 진단", "유즈케이스 발굴", "ROI 설계"],
  },
  {
    number: "02",
    title: "AI Product",
    description: "아이디어를 빠르게 검증하고, 실제 고객이 사용하는 AI 제품과 업무 도구를 구축합니다.",
    tags: ["PoC", "RAG · Agent", "업무 자동화"],
  },
  {
    number: "03",
    title: "AI Transformation",
    description: "기술 도입을 넘어 조직이 스스로 AI를 활용할 수 있도록 프로세스와 역량을 전환합니다.",
    tags: ["운영 체계", "교육", "변화 관리"],
  },
];

const process = [
  ["01", "Discover", "비즈니스와 현장의 문제를 함께 정의합니다."],
  ["02", "Design", "가설과 데이터, 기술 구조를 설계합니다."],
  ["03", "Build", "작게 만들고 빠르게 검증합니다."],
  ["04", "Scale", "성과가 나는 방식을 조직에 확산합니다."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="주요 메뉴">
        <a className="brand" href="#top" aria-label="NOVA AI 홈">
          <span className="brand-mark">N</span>
          <span>NOVA AI</span>
        </a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#approach">Approach</a>
          <a href="#insight">Insight</a>
        </div>
        <a className="nav-cta" href="#contact">프로젝트 문의 <span>↗</span></a>
      </nav>

      <header className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> AI BUSINESS PARTNER</div>
          <h1>AI를 기술이 아닌<br /><em>성장으로 만듭니다.</em></h1>
          <p className="hero-description">
            전략부터 실행까지. NOVA AI는 기업의 가장 중요한 문제를<br className="desktop" />
            AI로 해결하고, 측정 가능한 비즈니스 성과를 만듭니다.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">AI 프로젝트 시작하기 <span>↗</span></a>
            <a className="text-link" href="#services">서비스 살펴보기 <span>↓</span></a>
          </div>
        </div>

        <div className="hero-visual" aria-label="AI 프로젝트 성장 지표 시각화">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="signal-card card-top">
            <span className="dot cyan" />
            <div><small>OPERATIONAL EFFICIENCY</small><strong>+42%</strong></div>
          </div>
          <div className="core"><span>AI</span><small>IMPACT</small></div>
          <div className="signal-card card-bottom">
            <span className="dot purple" />
            <div><small>TIME TO VALUE</small><strong>8 weeks</strong></div>
          </div>
          <div className="pixel p1" /><div className="pixel p2" /><div className="pixel p3" />
        </div>

        <div className="trust-row">
          <span>TRUSTED BY INNOVATORS</span>
          <div className="logos"><b>ORBIT</b><b>AXIS</b><b>MONO</b><b>VERTEX</b><b>HELIOS</b></div>
        </div>
      </header>

      <section className="services" id="services">
        <div className="shell">
          <div className="section-head">
            <div><div className="eyebrow"><span /> WHAT WE DO</div><h2>가능성을<br />실행으로.</h2></div>
            <p>기술 트렌드를 이야기하는 데 그치지 않습니다.<br />실제 비즈니스가 움직이는 전 과정을 함께합니다.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="card-number">{service.number}</div>
                <div className="service-icon" aria-hidden="true"><span /><span /><span /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <a href="#contact" aria-label={`${service.title} 문의하기`}>자세히 보기 <span>↗</span></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="approach shell" id="approach">
        <div className="approach-intro">
          <div className="eyebrow"><span /> HOW WE WORK</div>
          <h2>작게 시작하고,<br /><em>빠르게 증명합니다.</em></h2>
          <p>긴 보고서보다 작동하는 결과물을 먼저 만듭니다. 검증된 성과를 기반으로 다음 단계에 투자합니다.</p>
          <div className="metric"><strong>8</strong><span>WEEKS<br /><small>평균 첫 성과 도출</small></span></div>
        </div>
        <div className="steps">
          {process.map(([num, title, text]) => (
            <article className="step" key={num}><span>{num}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>

      <section className="insight" id="insight">
        <div className="shell insight-inner">
          <div><div className="eyebrow light"><span /> OUR POINT OF VIEW</div><p className="quote">“좋은 AI 전략은<br />모델이 아니라 <em>문제</em>에서<br />시작합니다.”</p></div>
          <div className="insight-note"><span>2025 AI PLAYBOOK</span><p>AI 투자에서 성과를 만드는 기업들의 5가지 공통점</p><a href="#contact">인사이트 받기 ↗</a></div>
        </div>
      </section>

      <section className="contact shell" id="contact">
        <div className="contact-kicker">READY TO MAKE AN IMPACT?</div>
        <h2>다음 성장을<br /><em>함께 설계할까요?</em></h2>
        <p>아직 문제가 명확하지 않아도 괜찮습니다.<br />30분 대화로 시작점을 함께 찾아보세요.</p>
        <a className="button primary large" href="mailto:hello@nova-ai.kr">무료 상담 신청하기 <span>↗</span></a>
        <div className="contact-meta"><span>hello@nova-ai.kr</span><span>SEOUL · KOREA</span></div>
      </section>

      <footer className="footer shell">
        <div className="brand"><span className="brand-mark">N</span><span>NOVA AI</span></div>
        <p>AI, BUILT FOR BUSINESS.</p>
        <div><a href="#top">LinkedIn</a><a href="#top">Privacy</a><span>© 2025 NOVA AI</span></div>
      </footer>
    </main>
  );
}
