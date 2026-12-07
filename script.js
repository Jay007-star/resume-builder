const DEFAULT = {
  template: 'classic', accent: '#2f5bea',
  name: 'Ratan Jay Valabhai', title: 'Web Developer Intern | B.Tech CSE Student',
  email: '', phone: '', location: '',
  linkedin: 'linkedin.com/in/ratan-jay-ab4694280', github: 'github.com/Jay007-star',
  summary: 'Computer Science student with a Diploma in Computer Engineering, skilled in HTML, CSS and JavaScript. Interning at Codomax Digital Solutions and building responsive web projects.',
  skills: 'HTML, CSS, JavaScript, Responsive Design, Git, GitHub',
  education: [
    { degree: 'B.Tech in Computer Science and Engineering', school: 'Indus University', year: '2026 - Present', score: '' },
    { degree: 'Diploma in Computer Engineering', school: 'Aditya Silver Oak Institute of Technology', year: '2023 - 2026', score: 'CGPA 7.80' }
  ],
  experience: [
    { role: 'Web Development Intern', org: 'Codomax Digital Solutions', period: '2026', desc: 'Building responsive websites and web projects using HTML, CSS and JavaScript.' }
  ],
  projects: [
    { name: 'Personal Portfolio Website', desc: 'Responsive portfolio with dark mode, animated skill bars and a validated contact form.', link: 'github.com/Jay007-star' }
  ]
};
const LISTS = {
  education: [['degree', 'Degree / course'], ['school', 'Institute'], ['year', 'Years'], ['score', 'Score (optional)']],
  experience: [['role', 'Role'], ['org', 'Company'], ['period', 'Period'], ['desc', 'What did you do?']],
  projects: [['name', 'Project name'], ['desc', 'Short description'], ['link', 'Link (optional)']]
};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let data;
try { data = JSON.parse(localStorage.getItem('resume')) || structuredClone(DEFAULT); } catch (e) { data = structuredClone(DEFAULT); }
const save = () => localStorage.setItem('resume', JSON.stringify(data));

function buildLists() {
  Object.keys(LISTS).forEach(key => {
    $('list-' + key).innerHTML = data[key].map((item, i) => `
      <div class="item">
        ${LISTS[key].map(([f, label]) => `<label>${label}<input data-list="${key}" data-i="${i}" data-f="${f}" value="${esc(item[f])}"></label>`).join('')}
        <button type="button" class="rm" data-rm="${key}" data-i="${i}">Remove</button>
      </div>`).join('');
  });
}

function fillBasics() {
  document.querySelectorAll('[data-key]').forEach(el => { el.value = data[el.dataset.key] ?? ''; });
}

function render() {
  const d = data;
  const r = $('resume');
  r.className = 'resume ' + d.template;
  r.style.setProperty('--accent', d.accent);
  const contact = [d.email, d.phone, d.location, d.linkedin, d.github].filter(Boolean).map(esc).join(' | ');
  const skills = d.skills.split(',').map(s => s.trim()).filter(Boolean);
  const sec = (title, body) => body ? `<section><h2>${title}</h2>${body}</section>` : '';

  r.innerHTML = `
    <header>
      <h1>${esc(d.name) || 'Your Name'}</h1>
      ${d.title ? `<div class="headline">${esc(d.title)}</div>` : ''}
      ${contact ? `<div class="contact">${contact}</div>` : ''}
    </header>
    ${sec('Summary', d.summary ? `<p>${esc(d.summary)}</p>` : '')}
    ${sec('Skills', skills.length ? `<p>${skills.map(esc).join(' &bull; ')}</p>` : '')}
    ${sec('Experience', d.experience.filter(x => x.role || x.org).map(x => `
      <div class="entry"><div class="entry-head"><span>${esc(x.role)}</span><span>${esc(x.period)}</span></div>
      <div class="sub">${esc(x.org)}</div>${x.desc ? `<p>${esc(x.desc)}</p>` : ''}</div>`).join(''))}
    ${sec('Projects', d.projects.filter(x => x.name).map(x => `
      <div class="entry"><div class="entry-head"><span>${esc(x.name)}</span><span>${esc(x.link)}</span></div>
      ${x.desc ? `<p>${esc(x.desc)}</p>` : ''}</div>`).join(''))}
    ${sec('Education', d.education.filter(x => x.degree || x.school).map(x => `
      <div class="entry"><div class="entry-head"><span>${esc(x.degree)}</span><span>${esc(x.year)}</span></div>
      <div class="sub">${esc(x.school)}${x.score ? ' | ' + esc(x.score) : ''}</div></div>`).join(''))}`;
}

$('editor').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.key) data[t.dataset.key] = t.value;
  else if (t.dataset.list) data[t.dataset.list][t.dataset.i][t.dataset.f] = t.value;
  save(); render();
});

$('editor').addEventListener('click', e => {
  const t = e.target;
  if (t.dataset.add) {
    data[t.dataset.add].push(Object.fromEntries(LISTS[t.dataset.add].map(([f]) => [f, ''])));
    buildLists(); save(); render();
  } else if (t.dataset.rm) {
    data[t.dataset.rm].splice(t.dataset.i, 1);
    buildLists(); save(); render();
  }
});

$('printBtn').addEventListener('click', () => {
  document.title = (data.name || 'Resume').replace(/\s+/g, '_') + '_Resume';
  window.print();
});

$('resetBtn').addEventListener('click', () => {
  if (!confirm('Reset everything to the default resume?')) return;
  data = structuredClone(DEFAULT);
  save(); fillBasics(); buildLists(); render();
});

fillBasics(); buildLists(); render();
