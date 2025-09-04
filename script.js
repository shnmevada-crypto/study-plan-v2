document.addEventListener('DOMContentLoaded', () => {
  renderPlatformCards();
  renderSubjectTracker();
});

function renderPlatformCards() {
  const platforms = [
    { name: 'Seneca Learning', url: 'https://www.senecalearning.com', icon: 'seneca.png' },
    { name: 'Google Classroom', url: 'https://classroom.google.com', icon: 'classroom.png' },
    { name: 'Satchel One', url: 'https://www.satchelone.com', icon: 'satchel.png' },
    { name: 'MathWatch', url: 'https://vle.mathswatch.co.uk', icon: 'mathwatch.png' },
    { name: 'BBC Bitesize', url: 'https://www.bbc.co.uk/bitesize', icon: 'english.png' },
    { name: 'Outlook', url: 'https://outlook.office.com', icon: 'outlook.png' },
    { name: 'Greenford High', url: 'https://www.greenford.ealing.sch.uk', icon: 'greenford.png' }
  ];
  const section = document.createElement('section');
  section.innerHTML = `<h2>🌐 Resource Access Hub</h2>`;
  platforms.forEach(p => {
    const card = document.createElement('div');
    card.className = 'platform-card';
    card.innerHTML = `<img src="assets/icons/${p.icon}" alt="${p.name}" /><strong>${p.name}</strong><a href="${p.url}" target="_blank">Visit</a>`;
    section.appendChild(card);
  });
  document.body.appendChild(section);
}

function renderSubjectTracker() {
  const subjects = [
    { name: 'Maths Edexcel GCSE', icon: 'maths.png' },
    { name: 'English Language AQA GCSE', icon: 'english.png' },
    { name: 'English Literature AQA GCSE', icon: 'english.png' },
    { name: 'French GCSE', icon: 'french.png' },
    { name: 'Business Edexcel GCSE', icon: 'business.png' },
    { name: 'Computer Science AQA GCSE', icon: 'computing.png' },
    { name: 'Physical Education AQA GCSE', icon: 'pe.png' },
    { name: 'Combined Science AQA GCSE', icon: 'science.png' }
  ];
  const section = document.createElement('section');
  section.innerHTML = `<h2>📚 Curriculum Mission Tracker</h2>`;
  subjects.forEach(s => {
    const percent = Math.floor(Math.random() * 100);
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.innerHTML = `
      <img src="assets/icons/${s.icon}" alt="${s.name}" />
      <div>
        <strong>${s.name}</strong><br />
        Status: In Progress
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${percent}%; background: ${getProgressColor(percent)}"></div>
        </div>
      </div>
    `;
    section.appendChild(card);
  });
  document.body.appendChild(section);
}

function getProgressColor(percent) {
  if (percent < 40) return '#f44336';
  if (percent < 70) return '#ffeb3b';
  return '#4caf50';
}