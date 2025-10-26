const nome = document.querySelector('.nome');

nome.addEventListener('mouseenter', () => {
  nome.style.textShadow = '0 0 15px #00e0ff';
});

nome.addEventListener('mouseleave', () => {
  nome.style.textShadow = 'none';
});

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.menu-lateral li');
  const panes = {
    sobre: document.getElementById('pane-sobre'),
    competencias: document.getElementById('pane-competencias'),
    habilidades: document.getElementById('pane-habilidades'),
    experiencias: document.getElementById('pane-experiencias'),
  };

  function activate(key) {
    tabs.forEach(li => {
      const isTarget = li.dataset.tab === key;
      li.classList.toggle('ativo', isTarget);
      li.setAttribute('aria-selected', String(isTarget));
      li.setAttribute('tabindex', isTarget ? '0' : '-1');
    });

    Object.entries(panes).forEach(([k, el]) => {
      if (!el) return;
      const show = k === key;
      el.classList.toggle('is-active', show);
      el.hidden = !show;
    });
  }

  if (tabs.length) {
    tabs.forEach(li => {
      li.addEventListener('click', () => activate(li.dataset.tab));
      li.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(li.dataset.tab);
        }
      });
    });
    activate('sobre');
  }

  const form = document.getElementById('contato-form');
  if (form) {
    const DEST_EMAIL = 'carlos@email.com';

    form.addEventListener('submit', e => {
      e.preventDefault();
      const email = (document.getElementById('c-email')?.value || '').trim();
      const tel = (document.getElementById('c-tel')?.value || '').trim();
      const msg = (document.getElementById('c-msg')?.value || '').trim();

      const subject = `Contato via portfólio - ${email || 'visitante'}`;
      const body = `Email: ${email}\nTelefone: ${tel}\n\nObservação:\n${msg}`;
      const mailto = `mailto:${DEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }
});