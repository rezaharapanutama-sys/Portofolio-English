'use strict';

/* ═══ LOADER ═══ */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader')?.classList.add('gone'), 1800);
});
setTimeout(() => document.getElementById('loader')?.classList.add('gone'), 3000);

/* ═══ CURSOR ═══ */
(function () {
  const dot = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  document.addEventListener('mousemove', e => {
    dot.style.left = ring.style.left = e.clientX + 'px';
    dot.style.top  = ring.style.top  = e.clientY + 'px';
  });
  document.addEventListener('mousedown', () => {
    dot.style.transform  = 'translate(-50%,-50%) scale(1.8)';
    ring.style.transform = 'translate(-50%,-50%) scale(0.7)';
  });
  document.addEventListener('mouseup', () => {
    dot.style.transform = ring.style.transform = 'translate(-50%,-50%) scale(1)';
  });
})();

/* ═══ SCROLL PROGRESS ═══ */
window.addEventListener('scroll', () => {
  const bar = document.getElementById('prog');
  if (!bar) return;
  const max = document.body.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
});

/* ═══ NAV SHADOW ═══ */
window.addEventListener('scroll', () => {
  document.getElementById('nav')?.classList.toggle('scrolled', window.scrollY > 10);
});

/* ═══ HAMBURGER ═══ */
window.toggleMenu = function () {
  document.getElementById('hb')?.classList.toggle('open');
  document.getElementById('mobnav')?.classList.toggle('open');
};

/* ═══ SMOOTH SCROLL ═══ */
window.goTo = function (id) {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: 'smooth' });
  document.getElementById('hb')?.classList.remove('open');
  document.getElementById('mobnav')?.classList.remove('open');
};

/* ═══ ACTIVE NAV ═══ */
(function () {
  const ids = ['hero','about','services','portfolio','projects','blog','contact'];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        document.querySelectorAll('[data-sec]').forEach(b => {
          b.classList.toggle('on', b.dataset.sec === e.target.id);
        });
      }
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.addEventListener('DOMContentLoaded', () => {
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
  });
})();

/* ═══ SCROLL REVEAL ═══ */
document.addEventListener('DOMContentLoaded', () => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal,.reveal-l,.reveal-r').forEach(el => obs.observe(el));

  const bobs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); bobs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  document.querySelectorAll('.sb-fill').forEach(b => bobs.observe(b));
});

/* ═══ BACK TO TOP ═══ */
window.addEventListener('scroll', () => {
  document.getElementById('btt')?.classList.toggle('on', window.scrollY > 500);
});
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btt')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});

/* ═══ DARK / LIGHT THEME ═══ */
(function () {
  const saved = localStorage.getItem('reza-theme') || 'dark';
  if (saved === 'light') document.body.classList.add('light');
  updateThemeIcon();
})();

function updateThemeIcon() {
  const light = document.body.classList.contains('light');
  ['thbtn', 'thbtn2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = light ? '🌙' : '☀️';
      el.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    }
  });
}
window.toggleTheme = function () {
  document.body.classList.toggle('light');
  localStorage.setItem('reza-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeIcon();
};

/* ═══ TYPEWRITER ═══ */
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('tw');
  if (!el) return;
  const words = ['IT Specialist.', 'Web Developer.', 'Problem Solver.', 'Freelancer.'];
  let wi = 0, ci = 0, del = false;
  function tick() {
    const w = words[wi];
    el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
    let ms = del ? 60 : 110;
    if (!del && ci === w.length)  { ms = 1800; del = true; }
    else if (del && ci === 0)     { del = false; wi = (wi + 1) % words.length; ms = 400; }
    setTimeout(tick, ms);
  }
  setTimeout(tick, 1400);
});

/* ═══ TOAST ═══ */
function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('on');
  setTimeout(() => t.classList.remove('on'), 3800);
}

/* ═══ ORDER MODAL ═══ */
window.openOrder = function (name, price) {
  document.getElementById('m-ttl').textContent = 'Order: ' + name;
  document.getElementById('m-price').textContent = price;
  document.getElementById('m-ov').classList.add('on');
  document.body.style.overflow = 'hidden';
};
window.closeOrder = function () {
  document.getElementById('m-ov').classList.remove('on');
  document.body.style.overflow = '';
};
window.submitOrder = function () {
  const name  = document.getElementById('o-name').value.trim();
  const email = document.getElementById('o-email').value.trim();
  if (!name || !email) { toast('⚠️ Please enter your name and email first!'); return; }
  closeOrder();
  toast("✅ Order submitted! I'll get back to you within 24 hours.");
  ['o-name','o-email','o-phone','o-desc'].forEach(id => {
    const e = document.getElementById(id); if (e) e.value = '';
  });
};
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('m-ov')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeOrder();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeOrder(); closeBlog(); }
  });
});

/* ═══ CONTACT FORM ═══ */
window.submitForm = function () {
  const name  = document.getElementById('cf-n').value.trim();
  const email = document.getElementById('cf-e').value.trim();
  const msg   = document.getElementById('cf-m').value.trim();
  if (!name || !email || !msg) { toast('⚠️ Please fill in all required fields!'); return; }
  toast("✅ Message sent! I'll reply within 24 hours.");
  ['cf-n','cf-e','cf-s','cf-m'].forEach(id => {
    const e = document.getElementById(id); if (e) e.value = '';
  });
};

/* ═══ PROJECT FILTER ═══ */
window.filterProj = function (cat, btn) {
  document.querySelectorAll('.flt').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  document.querySelectorAll('.pj-card').forEach(c => {
    c.style.display = (cat === 'all' || c.dataset.cat === cat) ? '' : 'none';
  });
};

/* ═══ BLOG DATA (English) ═══ */
const posts = [
  {
    id: 1, emoji: '⚡', tag: 'Performance',
    title: 'How I Cut Website Load Time from 4.3s to 1.1s',
    date: 'Jan 2025', time: '5 min read',
    body: `
      <p>When a client came to me complaining that their website "felt slow," I ran a quick PageSpeed Insights scan. The result? A painful 4.3-second load time and a performance score of 38. Here's exactly how I fixed it.</p>
      <h3>Step 1: Convert Images to WebP</h3>
      <p>The biggest win came from image optimization. The site had 12 PNG files totalling 8.4MB. After converting them all to WebP using Squoosh, the same images weighed just 1.2MB — an 85% reduction with no visible quality loss.</p>
      <h3>Step 2: Minify CSS and JavaScript</h3>
      <p>The site had multiple unminified CSS and JS files. Using an online minifier and combining them into single bundles reduced HTTP requests from 18 down to 4. This alone shaved off 0.8 seconds.</p>
      <h3>Step 3: Implement Lazy Loading</h3>
      <p>I added the <code>loading="lazy"</code> attribute to all images below the fold. This tells the browser to only load images when they're about to enter the viewport, dramatically reducing the initial page weight.</p>
      <h3>Step 4: Browser Caching Headers</h3>
      <p>I added cache-control headers via .htaccess so returning visitors load assets from their local cache instead of the server. For a site with regular visitors, this is a massive win.</p>
      <h3>Final Result</h3>
      <p>Load time dropped from 4.3s to 1.1s. Performance score jumped from 38 to 97. The client was thrilled — and bounce rate dropped 31% in the following month.</p>
    `
  },
  {
    id: 2, emoji: '🔒', tag: 'IT Security',
    title: 'Basic Network Security Checklist for Small Offices',
    date: 'Dec 2024', time: '7 min read',
    body: `
      <p>After auditing dozens of small office networks, I keep seeing the same vulnerabilities come up again and again. The good news: most of them can be fixed in under an hour.</p>
      <h3>1. Change Default Router Credentials</h3>
      <p>Shockingly, most office routers still use the default admin username and password. "admin / admin" gives anyone on the network full control of your router. Change this immediately.</p>
      <h3>2. Separate Guest and Staff Wi-Fi</h3>
      <p>Your guest Wi-Fi should be completely isolated from your main network. If a guest's device is infected with malware, you don't want it communicating with your business computers and file servers.</p>
      <h3>3. Update Firmware on All Devices</h3>
      <p>Routers, switches, printers, and IP cameras all run firmware. During my audits, I typically find at least one device running firmware that's 2+ years out of date with unpatched security holes.</p>
      <h3>4. Scan for Open Ports</h3>
      <p>Using a free tool like Nmap, you can see which ports are open on your network. Any port that doesn't need to be open should be closed — open ports are potential entry points for attackers.</p>
      <h3>5. Enable WPA3 (or at Minimum WPA2)</h3>
      <p>If your router still uses WEP or old WPA, it's critically insecure. Upgrade to WPA3 if your hardware supports it, or WPA2-AES as a minimum. Never use WEP — it can be cracked in minutes.</p>
    `
  },
  {
    id: 3, emoji: '📱', tag: 'Web Design',
    title: 'Why I Always Build Mobile-First (And You Should Too)',
    date: 'Nov 2024', time: '4 min read',
    body: `
      <p>When I first started building websites, I'd design the desktop version first and "make it responsive" afterwards. The result was always a mess of media query patches and layout hacks. Switching to mobile-first changed everything.</p>
      <h3>What Mobile-First Actually Means</h3>
      <p>Mobile-first means you write your base CSS for small screens and use min-width media queries to progressively enhance the layout for larger screens. It's the opposite of the traditional "desktop-down" approach.</p>
      <h3>Why It Produces Better Results</h3>
      <p>When you start small, you're forced to prioritize content. There's no room for decorative fluff on a 375px screen — only the essential elements survive. This constraint naturally produces cleaner, faster, more focused designs.</p>
      <h3>Google Agrees</h3>
      <p>Google uses mobile-first indexing, meaning it primarily uses the mobile version of your content for ranking. A site that looks great on desktop but struggles on mobile will rank lower in search results.</p>
      <h3>My Workflow</h3>
      <p>I start every project by sketching the mobile layout on paper. Only when I'm satisfied at 375px do I start coding. Desktop enhancements come last. The result is always a site that works beautifully on every device.</p>
    `
  },
  {
    id: 4, emoji: '🛠', tag: 'IT Tips',
    title: 'Setting Up Remote Desktop Support the Right Way',
    date: 'Oct 2024', time: '6 min read',
    body: `
      <p>One of the most valuable things I've done for my IT clients is setting up a reliable remote desktop solution. Instead of driving across town for a problem that takes 5 minutes to fix, I can resolve it in seconds from my desk.</p>
      <h3>Choosing the Right Tool</h3>
      <p>I use AnyDesk for most clients because it's lightweight, fast, and has a free tier. For Windows-to-Windows support, the built-in Windows Quick Assist works well for one-off sessions without installing anything.</p>
      <h3>Security Considerations</h3>
      <p>Remote access tools can be a security risk if misconfigured. I always set up unattended access with a strong password, enable two-factor authentication where available, and make sure the client understands exactly when I'll be accessing their machine.</p>
      <h3>The Setup Process</h3>
      <p>My standard setup takes about 20 minutes per client: install AnyDesk, configure unattended access, create a dedicated support account with limited permissions, test the connection, and document the credentials securely.</p>
      <h3>What I Can Do Remotely</h3>
      <p>About 80% of common IT issues can be resolved remotely: software installation and updates, virus removal, driver updates, network configuration, email setup, and general troubleshooting. The remaining 20% that truly requires physical presence is usually hardware-related.</p>
    `
  },
  {
    id: 5, emoji: '🌐', tag: 'Web Dev',
    title: 'HTML, CSS & JS: Do You Really Need a Framework?',
    date: 'Sep 2024', time: '5 min read',
    body: `
      <p>Every junior developer I talk to asks the same question: "Should I learn React first?" My honest answer: learn the fundamentals first, and you'll be surprised how far they take you.</p>
      <h3>What Frameworks Actually Solve</h3>
      <p>Frameworks like React solve real problems: managing complex UI state, component reusability, virtual DOM diffing for large data sets. These are genuine challenges in large-scale applications like dashboards and real-time tools.</p>
      <h3>What Most Client Sites Actually Need</h3>
      <p>A local restaurant website. A freelancer portfolio. A small business landing page. A personal blog. None of these require a JavaScript framework. They need clean HTML, good CSS, and maybe a few lines of JS for a mobile menu and contact form.</p>
      <h3>The Performance Argument</h3>
      <p>A vanilla HTML site with no build step, no bundle, and no hydration delay will almost always outperform a React equivalent. When Lighthouse scores matter — and for SEO and conversions they absolutely do — vanilla wins.</p>
      <h3>When to Use a Framework</h3>
      <p>When your UI has complex state that changes frequently. When you have a team working on the same components. When you're building something more like an application than a website. Those are the right contexts for a framework.</p>
      <h3>My Recommendation</h3>
      <p>Learn HTML, CSS, and JavaScript deeply first. Build real projects without frameworks. Then pick up a framework. You'll understand why it makes certain choices, and you'll write far better code with it as a result.</p>
    `
  },
  {
    id: 6, emoji: '🎯', tag: 'Freelance',
    title: 'How to Price Your Freelance Web Development Services',
    date: 'Aug 2024', time: '6 min read',
    body: `
      <p>When I started freelancing, I had no idea how to price my work. I'd either charge too little and resent the project, or quote too high and lose the client. After dozens of projects, I've developed a framework that actually works.</p>
      <h3>Don't Price by the Hour (At First)</h3>
      <p>Hourly pricing penalizes you for getting faster. If a landing page takes me 3 hours now instead of 8 hours like it used to, I shouldn't earn less. Price by value and deliverable, not by time spent.</p>
      <h3>Understand the Client's Budget Range</h3>
      <p>Before quoting, ask: "Do you have a budget in mind for this project?" Most clients will tell you, and it anchors the conversation productively. If they say $500 and your minimum is $400, you're aligned.</p>
      <h3>Break Down the Scope Clearly</h3>
      <p>Scope creep is the silent killer of freelance profitability. Write down exactly what's included in your quote: number of pages, revision rounds, what happens if requirements change, and the timeline. Be specific.</p>
      <h3>Always Add a Buffer</h3>
      <p>Whatever time estimate you make, add 30%. Projects always take longer than expected. Client feedback takes time. Revisions happen. Build the buffer in and you'll consistently deliver on time without burning out.</p>
      <h3>Starting Prices Are Just Starting Points</h3>
      <p>The prices I list on my website are starting points, not fixed prices. Every project is different. A 5-page site for a solo photographer is very different from a 5-page site with a booking system and CMS. Always quote per project after a discovery conversation.</p>
    `
  }
];

window.openBlog = function (id) {
  const p = posts.find(x => x.id === id);
  if (!p) return;
  document.getElementById('br-tag').textContent  = p.emoji + ' ' + p.tag;
  document.getElementById('br-ttl').textContent  = p.title;
  document.getElementById('br-date').textContent = '📅 ' + p.date;
  document.getElementById('br-time').textContent = '⏱ ' + p.time;
  document.getElementById('br-body').innerHTML   = p.body;
  document.getElementById('br-ov').classList.add('on');
  document.body.style.overflow = 'hidden';
};
window.closeBlog = function () {
  document.getElementById('br-ov').classList.remove('on');
  document.body.style.overflow = '';
};
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('br-ov')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeBlog();
  });
});

/* mobile theme toggle */
document.addEventListener('DOMContentLoaded', () => {
  const mq = window.matchMedia('(max-width:960px)');
  const check = e => {
    const el = document.getElementById('thbtn2');
    if (el) el.style.display = e.matches ? 'flex' : 'none';
  };
  mq.addEventListener('change', check);
  check(mq);
});
