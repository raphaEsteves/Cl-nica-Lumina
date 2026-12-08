// Dados do simulador interativo de tratamentos
const treatmentsData = {
  alinhadores: {
    badge: 'Ortodontia Digital',
    duration: 'Duração média: 4 a 10 meses',
    title: 'Alinhadores Invisíveis',
    desc: 'Placas transparentes removíveis projetadas digitalmente para alinhar os dentes com discrição, previsibilidade e facilidade na higienização diária.',
    ideal: 'Apinhamento leve a moderado e fechamento de espaços',
    followup: 'Retornos rápidos a cada 3 a 4 semanas'
  },
  clareamento: {
    badge: 'Estética Conservadora',
    duration: 'Duração média: 2 a 3 semanas',
    title: 'Clareamento e Estética Natural',
    desc: 'Protocolos personalizados que devolvem luminosidade ao sorriso respeitando a estrutura natural do esmalte e controlando a sensibilidade.',
    ideal: 'Manchas superficiais e escurecimento gradual do esmalte',
    followup: 'Acompanhamento supervisionado em consultório e em casa'
  },
  implantes: {
    badge: 'Reabilitação Oral',
    duration: 'Planejamento guiado em 3D',
    title: 'Implantes e Reabilitação',
    desc: 'Soluções seguras para repor dentes ausentes com estabilidade mastigatória, conforto e aparência natural integrada ao sorriso.',
    ideal: 'Perda unitária ou múltipla e estabilização de próteses',
    followup: 'Etapas planejadas com acompanhamento pós-operatório próximo'
  },
  prevencao: {
    badge: 'Saúde Contínua',
    duration: 'Sessão única de 45 a 60 min',
    title: 'Check-up Preventivo e Limpeza',
    desc: 'Profilaxia completa com ultrassom, avaliação preventiva e orientações práticas para evitar problemas futuros antes que causem dor.',
    ideal: 'Manutenção semestral e prevenção de cáries e gengivite',
    followup: 'Lembrete preventivo a cada 6 meses'
  }
};

// Alterna o painel interativo e sincroniza o select do formulário
const treatmentButtons = document.querySelectorAll('.treatment-btn');
const simBadge = document.getElementById('sim-badge');
const simDuration = document.getElementById('sim-duration');
const simTitle = document.getElementById('sim-title');
const simDesc = document.getElementById('sim-desc');
const simIdeal = document.getElementById('sim-ideal');
const simFollowup = document.getElementById('sim-followup');
const simCta = document.getElementById('sim-cta');
const interesseSelect = document.getElementById('interesse');

treatmentButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.treatment;
    const item = treatmentsData[key];
    if (!item) return;

    treatmentButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    if (simBadge) simBadge.textContent = item.badge;
    if (simDuration) simDuration.textContent = item.duration;
    if (simTitle) simTitle.textContent = item.title;
    if (simDesc) simDesc.textContent = item.desc;
    if (simIdeal) simIdeal.textContent = item.ideal;
    if (simFollowup) simFollowup.textContent = item.followup;
    if (simCta) simCta.textContent = `Agendar avaliação para ${item.title}`;
    if (interesseSelect) interesseSelect.value = item.title;
  });
});

// Fecha menu mobile Bootstrap ao clicar em um link
const navbarCollapse = document.getElementById('navbarLumina');
if (navbarCollapse) {
  navbarCollapse.querySelectorAll('.nav-link, .btn').forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse.classList.contains('show') && window.bootstrap) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });
}

// Formulário de pré-agendamento (demonstração)
const bookingForm = document.getElementById('booking-form');
const formStatus = document.getElementById('form-status');

if (bookingForm && formStatus) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = bookingForm.nome.value.trim();
    const whatsapp = bookingForm.whatsapp.value.trim();
    const turno = bookingForm.turno.value;
    const interesse = bookingForm.interesse.value;

    if (!nome || !whatsapp) {
      formStatus.textContent = 'Preencha seu nome e WhatsApp para solicitar o horário.';
      formStatus.className = 'form-status mt-3 mb-0 is-error';
      return;
    }

    formStatus.textContent = `Solicitação registrada para ${nome} (${interesse} — ${turno}). Nesta demonstração de portfólio, o envio pode ser conectado direto à API do WhatsApp ou CRM da clínica.`;
    formStatus.className = 'form-status mt-3 mb-0 is-success';
    bookingForm.reset();
  });
}

// Animação suave de revelação ao rolar
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Botão flutuante Voltar ao Topo
const floatTopBtn = document.getElementById('back-to-top-float');
if (floatTopBtn) {
  const toggleFloatTopBtn = () => {
    floatTopBtn.classList.toggle('is-visible', window.scrollY > 320);
  };

  window.addEventListener('scroll', toggleFloatTopBtn, { passive: true });
  toggleFloatTopBtn();
}