// ==== Typed.js Effect ====
const typed = new Typed(".text", {
  strings: ["Web Developer", "Full Stack Developer", "AI Enthusiast"],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true
});

// ==== Dark Mode Toggle with localStorage ====
const toggleDark = document.getElementById('toggleDark');
const body = document.querySelector('body');

// Load dark mode preference on page load
if (localStorage.getItem('dark-mode') === 'true') {
  body.classList.add('dark-mode');
  toggleDark.checked = true;
}

toggleDark.addEventListener('change', () => {
  body.classList.toggle('dark-mode');
  localStorage.setItem('dark-mode', body.classList.contains('dark-mode'));
});

// ==== ScrollReveal Setup ====
const sr = ScrollReveal({
  reset: true,
  distance: '60px',
  duration: 2000,
  delay: 200,
  easing: 'ease-in-out'
});

// ==== Fetch Projects from Backend ====
let projects = {};

fetch("http://localhost:8080/api/projects")
  .then(response => response.json())
  .then(data => {
    data.forEach((project, index) => {
      projects[`project-${index}`] = {
        title: project.title,
        image: project.imageUrl,
        description: project.description,
        tech: project.techStack, // Array expected
        liveLink: project.liveLink || "#",
        codeLink: project.codeLink || "#"
      };
    });

    renderProjectCards();
  })
  .catch(error => console.error("Error fetching projects:", error));

// ==== Render Project Cards Dynamically ====
function renderProjectCards() {
  const container = document.querySelector('.Portfolio-content');
  container.innerHTML = ''; // Clear existing

  Object.entries(projects).forEach(([id, project]) => {
    const card = document.createElement('div');
    card.className = 'project-box';
    card.innerHTML = `
      <img src="${project.image}" alt="${project.title}">
      <div class="project-info">
        <h4>${project.title}</h4>
        <button onclick="openModal('${id}')">View Details</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// ==== Contact Form Email Send ====
function sendEmail(event) {
  event.preventDefault();

  emailjs.sendForm('portfolio_187', 'template_e5p6kuc', this)
    .then(() => {
      alert('Email sent successfully!');
    }, (error) => {
      alert('Failed to send email. Please try again later.');
    });
}

// ==== Modal Functions ====
function openModal(projectId) {
  const project = projects[projectId];
  const modal = document.getElementById("projectModal");

  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalImage").src = project.image;
  document.getElementById("modalImage").alt = project.title;
  document.getElementById("modalDescription").innerHTML = project.description;

  const techContainer = document.getElementById("modalTechStack");
  techContainer.innerHTML = '';
  project.tech.forEach(tech => {
    const tag = document.createElement('span');
    tag.className = 'tech-tag';
    tag.textContent = tech;
    techContainer.appendChild(tag);
  });

  document.getElementById("modalLiveLink").href = project.liveLink;
  document.getElementById("modalCodeLink").href = project.codeLink;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("projectModal").style.display = "none";
  document.body.style.overflow = "auto";
}

function handleOutsideClick(event) {
  const modal = document.getElementById("projectModal");
  if (event.target === modal) {
    closeModal();
  }
}

window.addEventListener('click', handleOutsideClick);
window.addEventListener('touchstart', handleOutsideClick);

document.addEventListener('keydown', function (event) {
  if (event.key === "Escape") {
    closeModal();
  }
});

console.log("Server running on http://localhost:3001");
console.log("Connected to MySQL");



// ==== ScrollReveal Targets ====
sr.reveal('.home-content h1, .heading1', { origin: 'top' });
sr.reveal('.home-content p, .about-3d-image', { origin: 'left' });
sr.reveal('.about-3d-text, .skills-container', { origin: 'right' });
sr.reveal('.services-list div', { interval: 200 });
sr.reveal('.technical-skills', { origin: 'left', delay: 400 });
sr.reveal('.professional-skills', { origin: 'right', delay: 500 });
sr.reveal('.Portfolio-content', { origin: 'bottom', delay: 600 });
