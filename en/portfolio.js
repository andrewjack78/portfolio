const projects = [
  {
    id: 'integrasa', org: 'Integrasa', mark: 'IN', color: 'integrasa',
    name: 'Customer Portal', label: 'INTERACTIVE WEB PROTOTYPE',
    summary: 'A self-service portal that brings payment history, digital membership cards, and appointment requests together.',
    role: 'I designed and built the prototype to demonstrate how members could manage routine tasks online.',
    tools: ['JavaScript', 'Web application'],
    demo: 'integrasa/', note: 'Independent prototype with simulated payments and appointments.'
  },
  {
    id: 'integral', org: 'Dois Amigos', mark: 'DA', color: 'dois-amigos',
    name: 'Integral Clínica', label: 'CLINIC MANAGEMENT SOFTWARE',
    summary: 'A desktop application that brings patient registration, records, scheduling, inventory, and financial tracking into one place.',
    role: 'I developed the application through Dois Amigos Soluções Digitais.',
    tools: ['React', 'Node.js', 'Electron'],
    images: [['integral-inicio.png', 'Clinic overview'], ['integral-agenda.png', 'Appointment calendar'], ['integral-financeiro.png', 'Financial overview']],
    note: 'Illustrative screenshots with fictional data. The original interface is in Portuguese.'
  },
  {
    id: 'aurora', org: 'EducaDados', mark: 'ED', color: 'educadados',
    name: 'Project Aurora', label: 'POWER BI · BOOTCAMP PROJECT',
    summary: 'A Power BI dashboard that compares sales revenue and volume with targets across a dental care network. The executive view shows trends and rankings, while the detailed view breaks down performance by location, salesperson, practitioner, and service.',
    role: 'I modeled the data and wrote DAX measures as part of the EducaDados team project.',
    tools: ['Power BI', 'DAX', 'Data modeling'],
    images: [['aurora.png', 'Executive Overview'], ['aurora-analise-detalhada.png', 'Detailed Analysis']],
    note: 'Screenshots of the original Portuguese report. Salesperson names are hidden.'
  }
];

const sections = [...document.querySelectorAll('main > section')];
const tabs = [...document.querySelectorAll('[data-tab]')];
const list = document.querySelector('#project-list');
const stage = document.querySelector('#project-stage');
const dialog = document.querySelector('dialog');
const viewer = dialog.querySelector('.viewer-body');
const media = file => '../project-media/' + file;

function showPreview(project) {
  dialog.querySelector('#viewer-org').textContent = project.org;
  dialog.querySelector('#viewer-title').textContent = project.name;
  viewer.innerHTML = project.demo
    ? `<p class="embed-note">${project.note} <a href="${project.demo}" target="_blank" rel="noopener">Open in a new tab ↗</a></p><iframe title="Integrasa customer portal demo" src="${project.demo}" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-downloads"></iframe>`
    : `<p class="embed-note">${project.note}</p><div class="aurora-gallery">${project.images.map(([file, caption]) => `<figure><a href="${media(file)}" target="_blank" rel="noopener"><img src="${media(file)}" alt="${caption}"><span>Enlarge ${caption} ↗</span></a></figure>`).join('')}</div>`;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}

dialog.addEventListener('close', () => {
  viewer.replaceChildren();
  document.body.style.overflow = '';
});

function renderProject(project) {
  list.innerHTML = projects.map(item => `<div class="project-group"><h3><span aria-hidden="true" class="organization-mark ${item.color}">${item.mark}</span>${item.org}</h3><button type="button" data-project="${item.id}" class="${item === project ? 'selected' : ''}" aria-pressed="${item === project}"><div><strong>${item.name}</strong><span>${item.demo ? 'Interactive demo' : 'Screenshots'}</span></div><b aria-hidden="true">↗</b></button></div>`).join('');
  const cover = project.images
    ? `<div class="screenshot-cover"><img src="${media(project.images[0][0])}" alt="${project.images[0][1]}"></div>`
    : '<div class="cover integrasa"><div class="cover-top">Integrasa<small>DEMO</small></div><h4>Your health plan,<br>all in one place.</h4><div class="cover-modules"><span>Payments</span><span>Member ID</span><span>Appointments</span></div></div>';
  stage.innerHTML = `<div class="stage-cover">${cover}</div><div class="stage-info"><div class="eyebrow">${project.label}</div><h2>${project.name}</h2><span class="project-overview-label">ABOUT THE PROJECT</span><p>${project.summary}</p><p class="project-role">${project.role}</p><div class="stage-bottom"><div class="tags">${project.tools.map(tool => `<span>${tool}</span>`).join('')}</div><button class="button dark" id="open-preview">${project.demo ? 'Open Interactive Demo' : 'View Screenshots'} ↗</button></div><small class="preview-disclosure">${project.note}</small></div>`;
  stage.querySelector('#open-preview').addEventListener('click', () => showPreview(project));
}

function renderLocation() {
  const target = location.hash.slice(1);
  const project = projects.find(item => item.id === target);
  const section = project ? 'projects' : ['projects', 'about'].includes(target) ? target : 'home';
  sections.forEach(item => { item.hidden = item.id !== section; });
  tabs.filter(button => button.closest('nav')).forEach(button => {
    const active = button.dataset.tab === section;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (section === 'projects') renderProject(project ?? projects[0]);
}

tabs.forEach(button => button.addEventListener('click', () => {
  location.hash = button.dataset.tab;
  window.scrollTo(0, 0);
}));

list.addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  location.hash = button.dataset.project;
});

window.addEventListener('hashchange', renderLocation);
renderLocation();
