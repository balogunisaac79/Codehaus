// Console test
console.log("✅ Codehaus JavaScript is connected!");

// Scroll fade-in animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.2,
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Load portfolio dynamically
async function loadProjects() {
  try {
    const response = await fetch('projects.json');
    const projects = await response.json();
    const container = document.getElementById('project-container');

    projects.forEach(project => {
      const card = document.createElement('div');
      card.classList.add('project-card');

      let linkButton = '';
      if (project.link) {
        linkButton = `<a href="${project.link}" class="btn" style="display:inline-block; margin-top: 15px; font-size: 0.85rem; padding: 6px 15px; background: #0078ff; color: white;">View Live</a>`;
      }

      card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        ${linkButton}
      `;
      container.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading projects:", error);
  }
}

loadProjects();

// Typing effect
const roles = ["Web Developer", "UI/UX Designer", "Freelancer", "Creator"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");

function typeEffect() {
  if (typingElement) {
    if (charIndex < roles[roleIndex].length) {
      typingElement.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, 100);
    } else {
      setTimeout(eraseEffect, 2000);
    }
  }
}

function eraseEffect() {
  if (typingElement) {
    if (charIndex > 0) {
      typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(eraseEffect, 50);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 500);
    }
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Contact form handler
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thanks for reaching out! I'll get back to you soon. 😊");
    this.reset();
  });
}
