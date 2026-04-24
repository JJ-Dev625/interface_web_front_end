import './style.css'

const tools = [
  { name: "Figma", desc: "Outil de design collaboratif pour créer des maquettes." },
  { name: "Vite", desc: "Outil de build ultra-rapide pour le développement moderne." },
  { name: "Tailwind", desc: "Framework CSS pour styliser rapidement via des classes." }
];

const app = document.querySelector('#app');

// Affichage des cartes
app.innerHTML = tools.map(tool => `
  <article class="card">
    <h2>${tool.name}</h2>
    <p>${tool.desc}</p>
  </article>
`).join('');

// Gestion du bouton
const btn = document.querySelector('#theme-toggle');
btn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});