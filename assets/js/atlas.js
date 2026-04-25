// ══════════════════════════════════════════════
//  ATLAS CORE — Global Progress & Utility System
//  Overarching Agent: ATLAS
// ══════════════════════════════════════════════

const ATLAS = {
  version: '1.0.0',
  storageKey: 'techsupport_progress',

  // ─── Load all progress from localStorage ───
  load() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      return raw ? JSON.parse(raw) : { tasks: {}, phases: {}, lastVisited: null, startDate: null };
    } catch {
      return { tasks: {}, phases: {}, lastVisited: null, startDate: null };
    }
  },

  // ─── Save progress to localStorage ───
  save(data) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch(e) {
      console.warn('ATLAS: Could not save progress', e);
    }
  },

  // ─── Toggle a task by ID ───
  toggleTask(taskId) {
    const data = this.load();
    if (!data.tasks) data.tasks = {};
    data.tasks[taskId] = !data.tasks[taskId];
    if (!data.startDate) data.startDate = new Date().toISOString();
    this.save(data);
    return data.tasks[taskId];
  },

  // ─── Check if task is complete ───
  isTaskDone(taskId) {
    const data = this.load();
    return !!(data.tasks && data.tasks[taskId]);
  },

  // ─── Get completion % for a phase ───
  getPhaseProgress(phaseId, totalTasks) {
    const data = this.load();
    if (!data.tasks) return 0;
    let done = 0;
    for (let i = 1; i <= totalTasks; i++) {
      if (data.tasks[`${phaseId}_task_${i}`]) done++;
    }
    return totalTasks > 0 ? Math.round((done / totalTasks) * 100) : 0;
  },

  // ─── Mark phase as visited ───
  visitPhase(phaseId) {
    const data = this.load();
    if (!data.phases) data.phases = {};
    data.phases[phaseId] = data.phases[phaseId] || { firstVisit: new Date().toISOString() };
    data.lastVisited = phaseId;
    this.save(data);
  },

  // ─── Get total overall progress across all phases ───
  getTotalProgress() {
    const data = this.load();
    if (!data.tasks) return 0;
    const allTasks = Object.keys(data.tasks);
    const done = allTasks.filter(k => data.tasks[k]).length;
    return allTasks.length > 0 ? Math.round((done / allTasks.length) * 100) : 0;
  },

  // ─── Reset all progress (with confirmation) ───
  resetAll() {
    if (confirm('⚠️ Reset ALL progress? This cannot be undone.')) {
      localStorage.removeItem(this.storageKey);
      location.reload();
    }
  }
};

// ══════════════════════════════════════════════
//  ECHO — UX Agent: Task rendering & interaction
// ══════════════════════════════════════════════

const ECHO = {
  // ─── Initialize all .task-item elements on page ───
  initTasks() {
    const items = document.querySelectorAll('[data-task-id]');
    items.forEach(el => {
      const id = el.getAttribute('data-task-id');
      if (ATLAS.isTaskDone(id)) {
        el.classList.add('completed');
      }
      el.addEventListener('click', () => {
        const done = ATLAS.toggleTask(id);
        el.classList.toggle('completed', done);
        ECHO.updatePageProgress();
        ECHO.triggerCompletionEffect(el, done);
      });
    });
  },

  // ─── Update progress bars on the current page ───
  updatePageProgress() {
    const bars = document.querySelectorAll('[data-progress-bar]');
    bars.forEach(bar => {
      const phaseId = bar.getAttribute('data-progress-bar');
      const total = parseInt(bar.getAttribute('data-total') || '0');
      const pct = ATLAS.getPhaseProgress(phaseId, total);
      const fill = bar.querySelector('.progress-fill');
      const label = bar.querySelector('.progress-label');
      if (fill) fill.style.width = pct + '%';
      if (label) label.textContent = pct + '%';
    });
  },

  // ─── Animate completion state ───
  triggerCompletionEffect(el, isDone) {
    if (isDone) {
      el.style.transition = 'transform 0.15s ease';
      el.style.transform = 'scale(1.01)';
      setTimeout(() => { el.style.transform = ''; }, 150);
    }
  },

  // ─── Highlight active nav link ───
  setActiveNav() {
    const path = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') && path.includes(a.getAttribute('href')));
    });
  }
};

// ══════════════════════════════════════════════
//  SWIFT — Performance: Lazy load & optimization
// ══════════════════════════════════════════════

const SWIFT = {
  init() {
    // Lazy-load images
    if ('IntersectionObserver' in window) {
      const imgs = document.querySelectorAll('img[data-src]');
      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.src = e.target.dataset.src;
            observer.unobserve(e.target);
          }
        });
      });
      imgs.forEach(img => observer.observe(img));
    }

    // Scroll-reveal for animate-on-scroll elements
    if ('IntersectionObserver' in window) {
      const els = document.querySelectorAll('.reveal-on-scroll');
      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed');
            observer.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
      els.forEach(el => observer.observe(el));
    }
  }
};

// ══════════════════════════════════════════════
//  NOVA — UI: Dynamic UI enhancements
// ══════════════════════════════════════════════

const NOVA = {
  // ─── Render a terminal-style typewriter into an element ───
  typewriter(el, text, speed = 30) {
    let i = 0;
    el.textContent = '';
    el.style.borderRight = '2px solid var(--cyan)';
    const interval = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(() => { el.style.borderRight = 'none'; }, 500);
      }
    }, speed);
  },

  // ─── Copy code block to clipboard ───
  initCodeCopy() {
    document.querySelectorAll('.code-block').forEach(block => {
      const btn = document.createElement('button');
      btn.className = 'btn btn-ghost code-copy-btn';
      btn.style.cssText = 'position:absolute;top:8px;right:48px;padding:4px 10px;font-size:0.65rem;';
      btn.textContent = 'COPY';
      block.style.position = 'relative';
      block.appendChild(btn);
      btn.addEventListener('click', async () => {
        const code = block.querySelector('code')?.textContent || '';
        await navigator.clipboard.writeText(code).catch(() => {});
        btn.textContent = 'COPIED!';
        btn.style.color = 'var(--green)';
        setTimeout(() => {
          btn.textContent = 'COPY';
          btn.style.color = '';
        }, 1500);
      });
    });
  },

  // ─── Animate a number counting up ───
  countUp(el, target, duration = 1000) {
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(animate);
      else el.textContent = target;
    };
    requestAnimationFrame(animate);
  }
};

// ══════════════════════════════════════════════
//  SENTINEL — Bug Detection: Runtime error guard
// ══════════════════════════════════════════════

const SENTINEL = {
  init() {
    window.addEventListener('error', (e) => {
      console.error('SENTINEL caught error:', e.message, 'at', e.filename, e.lineno);
    });
    window.addEventListener('unhandledrejection', (e) => {
      console.warn('SENTINEL: Unhandled promise rejection:', e.reason);
    });
  }
};

// ══════════════════════════════════════════════
//  BOOT — Initialize all agents on DOMContentLoaded
// ══════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  SENTINEL.init();
  ECHO.initTasks();
  ECHO.updatePageProgress();
  ECHO.setActiveNav();
  SWIFT.init();
  NOVA.initCodeCopy();

  // Phase visit tracking
  const phaseId = document.body.getAttribute('data-phase-id');
  if (phaseId) ATLAS.visitPhase(phaseId);
});
