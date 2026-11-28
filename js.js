function toggleAccordion(id, iconId) {
  const el = document.getElementById(id);
  const icon = document.getElementById(iconId);
  el.classList.toggle('open');
  icon.classList.toggle('rotate');
}

const projects = [
  { title: "Avería Shop", desc: "Aplicación web y panel de administración para la gestión operativa, catálogo e inventario de comercio digital." },
  { title: "Página de Invitación de Cumpleaños", desc: "Sitio web interactivo con cuenta regresiva, confirmación de asistencia y diseño responsivo." }
];

function openModal(i) {
  document.getElementById('m-title').innerText = projects[i].title;
  document.getElementById('m-desc').innerText = projects[i].desc;
  document.getElementById('modal').classList.remove('hidden');
  document.getElementById('modal').classList.add('flex');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
  document.getElementById('modal').classList.remove('flex');
}

document.getElementById('photo-upload').addEventListener('change', e => {
  const f = e.target.files[0];
  if (f) {
    const r = new FileReader();
    r.onload = ev => document.getElementById('profile-photo').src = ev.target.result;
    r.readAsDataURL(f);
  }
});

function copyContact(text) {
  navigator.clipboard.writeText(text).then(() => {
    const t = document.getElementById('toast');
    t.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => t.classList.add('translate-y-20', 'opacity-0'), 2000);
  });
}