const app = document.getElementById('app');

const data = {
  roadmap: [
    { label: "Audit", active: true },
    { label: "Identity", active: true },
    { label: "Content", active: true },
    { label: "Scale", active: false }
  ],
  persona: {
    title: "The Visionary COO",
    traits: ["Value-Driven", "Risk-Averse", "Scalability-Obsessed"],
    painPoints: "High operational friction & legacy tech debt."
  },
  metrics: [
    { label: "Auth Score", val: "94/100" },
    { label: "Reach", val: "250K+" },
    { label: "Inbound", val: "12%" }
  ]
};

const render = () => {
  app.innerHTML = `
    <header class="hero animate" style="animation-delay: 0.1s">
      <div class="hero-glow"></div>
      <span class="badge">Assignment Strategy v2.0</span>
      <h1>Orchestrating<br><span class="text-accent">Rudratek</span></h1>
      <p class="subtitle">A premium 30-day brand ecosystem designed for the next era of B2B leadership.</p>
    </header>

    <div class="roadmap animate" style="animation-delay: 0.2s">
      ${data.roadmap.map((s, i) => `
        <div class="step ${s.active ? 'active' : ''}">
          <div class="dot">${i + 1}</div>
          <div style="font-size: 0.8rem; font-weight: 600; text-transform: uppercase;">${s.label}</div>
        </div>
      `).join('')}
    </div>

    <div class="bento">
      <div class="bento-card span-2 animate" style="animation-delay: 0.3s">
        <h3 class="heading-l">Target Persona: <span class="text-accent">${data.persona.title}</span></h3>
        <p class="text-small" style="margin-bottom: 1rem;">Architecting content for the Executive suite requires a balance of empathy and authority.</p>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          ${data.persona.traits.map(t => `<span class="badge" style="margin-bottom: 0;">${t}</span>`).join('')}
        </div>
      </div>

      <div class="bento-card animate" style="animation-delay: 0.4s">
        <h3 class="heading-l">KPI Hub</h3>
        ${data.metrics.map(m => `
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span class="text-small">${m.label}</span>
            <span style="font-weight: 800; color: var(--accent-primary)">${m.val}</span>
          </div>
        `).join('')}
      </div>

      <div class="bento-card animate" style="animation-delay: 0.5s">
        <h3 class="heading-l">The Hook</h3>
        <p class="text-small" style="font-style: italic;">"Your infrastructure shouldn't be your bottleneck. Let Rudratek be your invisible COO."</p>
      </div>

      <div class="mockup-container span-2 span-row-2 animate" style="animation-delay: 0.6s; background-image: url('asset.png')">
        <div class="mockup-overlay"></div>
        <div style="position: relative; z-index: 1;">
          <span class="badge">Visual Direction</span>
          <h3 class="heading-l">B2B Authority Header</h3>
          <p class="text-small">Sleek, Geometric, Institutional. Designed to signal maturity to large-scale enterprises.</p>
        </div>
      </div>

      <div class="bento-card animate" style="animation-delay: 0.7s">
        <h3 class="heading-l">Day 1 Reel</h3>
        <p class="text-small">Topic: "The Hidden Cost of Scaling."<br><br>Format: Minimal dynamic typography over premium workspace b-roll.</p>
      </div>

      <div class="bento-card animate" style="animation-delay: 0.8s">
        <h3 class="heading-l">Next Steps</h3>
        <div class="text-accent" style="font-size: 0.8rem; font-weight: 800; cursor: pointer;">DOWNLOAD FULL PDF →</div>
      </div>
    </div>

    <footer style="text-align: center; margin-top: 4rem;" class="animate" style="animation-delay: 1s">
      <p class="text-small">Rudratek Solutions INC • Brand Strategy Pitch 2026</p>
    </footer>
  `;
};

render();
