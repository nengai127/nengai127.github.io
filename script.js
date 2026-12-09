(() => {
  'use strict';

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* ---------- Profile photo (stays in the browser, nothing is uploaded) ---------- */
  const avatarInput = document.getElementById('avatarInput');
  const avatarImg = document.getElementById('avatarImg');
  const avatarIcon = document.getElementById('avatarIcon');

  avatarInput.addEventListener('change', () => {
    const file = avatarInput.files && avatarInput.files[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      avatarImg.src = reader.result;
      avatarImg.hidden = false;
      avatarIcon.style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  /* ---------- "Learn more" card ---------- */
  const moreBtn = document.getElementById('moreBtn');
  const moreInfo = document.getElementById('moreInfo');

  moreBtn.addEventListener('click', () => {
    const opening = moreInfo.hidden;
    moreInfo.hidden = !opening;
    moreBtn.setAttribute('aria-expanded', String(opening));
    moreBtn.textContent = opening ? 'Show less' : 'Learn more';
  });

  /* ---------- Mind map ---------- */
  const threads = {
    health: {
      title: 'Healthcare',
      text: 'I am working toward a career in obstetrics and gynaecology, where care is deeply personal. I want to practise medicine that is accessible, compassionate and responsive to the communities it serves.'
    },
    music: {
      title: 'Music',
      text: 'I compose every now and then. Music gives me a way to process, celebrate and say what words alone cannot.'
    },
    research: {
      title: 'Research',
      text: 'Qualitative research is how I listen at scale. I focus on child and youth mental health and community health, and I use scientific writing to turn people\u2019s experiences into insight.'
    },
    learning: {
      title: 'Education',
      text: 'At the University of Toronto Scarborough I combine Mental Health Studies with Human Biology, so I can study both the science of the body and the lived experience of the person.'
    }
  };

  const nodes = document.querySelectorAll('.node');
  const nodeTitle = document.getElementById('nodeTitle');
  const nodeText = document.getElementById('nodeText');

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      const data = threads[node.dataset.node];
      if (!data) return;
      nodes.forEach((n) => n.setAttribute('aria-pressed', String(n === node)));
      nodeTitle.textContent = data.title;
      nodeText.textContent = data.text;
    });
  });

  /* ---------- Note form ---------- */
  // Add your email here to open the visitor's mail app with their note filled in.
  // Leave it empty and the form only shows a confirmation (nothing is sent anywhere).
  const CONTACT_EMAIL = '';

  const noteForm = document.getElementById('noteForm');
  const noteText = document.getElementById('noteText');
  const noteStatus = document.getElementById('noteStatus');

  noteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = noteText.value.trim();
    if (!message) {
      noteStatus.textContent = 'Write a few words first, then send.';
      noteText.focus();
      return;
    }
    if (CONTACT_EMAIL) {
      const href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent('A note from your website') +
        '&body=' + encodeURIComponent(message);
      window.location.href = href;
      noteStatus.textContent = 'Opening your email app.';
    } else {
      noteStatus.textContent = 'Thank you, your note is in.';
    }
    noteText.value = '';
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
