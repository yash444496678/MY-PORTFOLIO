document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     Mobile nav toggle
  ----------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');

  function closeMenu() {
    sidebar.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      backdrop.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    backdrop.addEventListener('click', closeMenu);

    document.querySelectorAll('[data-nav]').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* -----------------------------------------
     Scroll-spy: highlight active nav link
  ----------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* -----------------------------------------
     Hero console — one-time typing sequence
  ----------------------------------------- */
  const consoleBody = document.getElementById('consoleBody');

  const consoleScript = [
    { prompt: '$', text: 'whoami', type: 'cmd' },
    { text: 'Yash Kumawat', type: 'out' },
    { prompt: '$', text: 'role', type: 'cmd' },
    { text: 'Backend Developer · Python & AI Enthusiast', type: 'out' },
    { prompt: '$', text: 'status', type: 'cmd' },
    { text: 'B.Tech CSE student, building in public', type: 'out dim' },
  ];

  function typeConsole(lines, container) {
    let lineIndex = 0;

    function nextLine() {
      if (lineIndex >= lines.length) return;
      const item = lines[lineIndex];
      const row = document.createElement('div');
      row.className = 'console-line';

      if (item.type === 'cmd') {
        const promptSpan = document.createElement('span');
        promptSpan.className = 'console-prompt';
        promptSpan.textContent = item.prompt;
        const cmdSpan = document.createElement('span');
        cmdSpan.className = 'console-out';
        row.append(promptSpan, cmdSpan);
        container.appendChild(row);
        requestAnimationFrame(() => row.classList.add('is-shown'));
        typeText(cmdSpan, item.text, () => {
          lineIndex += 1;
          setTimeout(nextLine, 220);
        });
      } else {
        const outSpan = document.createElement('span');
        outSpan.className = item.type === 'out dim' ? 'console-out dim' : 'console-out';
        outSpan.textContent = item.text;
        row.appendChild(outSpan);
        container.appendChild(row);
        requestAnimationFrame(() => row.classList.add('is-shown'));
        lineIndex += 1;
        setTimeout(nextLine, 320);
      }
    }

    nextLine();
  }

  function typeText(el, text, onDone) {
    let i = 0;
    const speed = 34;
    const caret = document.createElement('span');
    caret.className = 'caret';

    function step() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        el.appendChild(caret);
        i += 1;
        setTimeout(step, speed);
      } else {
        caret.remove();
        if (onDone) onDone();
      }
    }
    step();
  }

  if (consoleBody) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      consoleScript.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'console-line is-shown';
        if (item.type === 'cmd') {
          row.innerHTML = `<span class="console-prompt">${item.prompt}</span><span class="console-out">${item.text}</span>`;
        } else {
          row.innerHTML = `<span class="console-out ${item.type === 'out dim' ? 'dim' : ''}">${item.text}</span>`;
        }
        consoleBody.appendChild(row);
      });
    } else {
      typeConsole(consoleScript, consoleBody);
    }
  }

  /* -----------------------------------------
     Project cards — click to expand
  ----------------------------------------- */
  document.querySelectorAll('[data-project]').forEach((card) => {
    const toggle = card.querySelector('[data-project-toggle]');
    const body = card.querySelector('.project-body');
    if (!toggle || !body) return;

    toggle.addEventListener('click', () => {
      const isOpen = card.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      body.style.maxHeight = isOpen ? `${body.scrollHeight}px` : '0px';
    });
  });

  /* -----------------------------------------
     Copy email to clipboard
  ----------------------------------------- */
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyHint = document.getElementById('copyHint');

  if (copyBtn && copyHint) {
    const defaultHint = copyHint.textContent;
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(email);
        copyHint.textContent = 'copied!';
      } catch (err) {
        copyHint.textContent = email;
      }
      setTimeout(() => {
        copyHint.textContent = defaultHint;
      }, 1800);
    });
  }

});
