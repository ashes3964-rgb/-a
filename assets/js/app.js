const pageKey = document.body.dataset.page || "home";
const headerSlot = document.querySelector("[data-site-header]");
const footerSlot = document.querySelector("[data-site-footer]");

const navItems = [
  { key: "home", href: "index.html", label: "Home" },
  { key: "services", href: "services.html", label: "Services" },
  { key: "projects", href: "projects.html", label: "Projects" },
  { key: "about", href: "about.html", label: "About" },
  { key: "careers", href: "careers.html", label: "Careers" },
  { key: "blogs", href: "blogs.html", label: "Blogs" },
  { key: "contact", href: "contact.html", label: "Contact Us", accent: true }
];

const navMarkup = navItems
  .map((item) => {
    const active = pageKey === item.key ? " is-active" : "";
    const accent = item.accent ? " nav-accent" : "";
    return `<a class="nav-chip${accent}${active}" href="${item.href}">${item.label}</a>`;
  })
  .join("");

if (headerSlot) {
  headerSlot.innerHTML = `
    <header class="site-header">
      <a class="brand-mark" href="index.html"><img src="assets/img/logo.png" alt="NexGen"></a>
      <nav class="top-nav">${navMarkup}</nav>
      <button class="mobile-toggle" type="button" data-mobile-toggle aria-label="Open menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
    <div class="mobile-panel" data-mobile-panel>${navMarkup}</div>
  `;
}

if (footerSlot) {
  footerSlot.innerHTML = `
    <footer class="page-wrap">
      <div class="ticker-bar panel">
        <div>
          <span>Follow us on social media</span>
          <span>Follow us on social media</span>
          <span>Follow us on social media</span>
          <span>Follow us on social media</span>
          <span>Follow us on social media</span>
        </div>
      </div>
      <div class="footer-grid">
        <div class="footer-social-grid">
          <div class="footer-card">
            <div class="footer-head"><span class="social-icon">IG</span><span class="tiny-action">-></span></div>
            <h3>Instagram</h3>
            <p>Share visually appealing snippets of our latest web projects.</p>
          </div>
          <div class="footer-card">
            <div class="footer-head"><span class="social-icon">TW</span><span class="tiny-action">-></span></div>
            <h3>Twitter</h3>
            <p>Tweet about interesting coding challenges you have overcome.</p>
          </div>
          <div class="footer-card">
            <div class="footer-columns">
              <div class="footer-col">
                <h4>Home</h4>
                <a href="index.html">Why Us</a>
                <a href="about.html">About Us</a>
                <a href="index.html#testimonials">Testimonials</a>
                <a href="contact.html#faq">FAQ's</a>
              </div>
              <div class="footer-col">
                <h4>Services</h4>
                <a href="services.html">Web Development</a>
                <a href="services.html">App Development</a>
                <a href="services.html">Web Design</a>
                <a href="services.html">Digital Marketing</a>
              </div>
              <div class="footer-col">
                <h4>Projects</h4>
                <a href="projects.html">Klothink</a>
                <a href="projects.html">Zenith</a>
                <a href="projects.html">Novus</a>
                <a href="projects.html">Apex</a>
              </div>
              <div class="footer-col">
                <h4>Blogs</h4>
                <a href="blogs.html">Business</a>
                <a href="blogs.html">Design</a>
                <a href="blogs.html">Development</a>
                <a href="blog.html">Open Blog</a>
              </div>
            </div>
          </div>
        </div>
        <div class="footer-social-grid">
          <div class="footer-card">
            <div class="footer-head"><span class="social-icon">DB</span><span class="tiny-action">-></span></div>
            <h3>Dribbble</h3>
            <p>Showcase design elements of our web projects.</p>
          </div>
          <div class="footer-card">
            <div class="footer-head"><span class="social-icon">BE</span><span class="tiny-action">-></span></div>
            <h3>Behance</h3>
            <p>Create detailed presentations for our projects.</p>
          </div>
          <div class="footer-card footer-news">
            <div>
              <h4>Newsletter</h4>
              <h3>Subscribe To Our Newsletter</h3>
            </div>
            <div class="newsletter-line">
              <input type="email" placeholder="Enter your email">
              <button class="tiny-action" type="button">-></button>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-end panel">
        <span>(c) 2024 NexGen. All rights reserved.</span>
        <div>
          <a href="contact.html">Terms & Conditions</a>
          <a href="contact.html">Privacy Policy</a>
        </div>
      </div>
    </footer>
  `;
}

const mobileButton = document.querySelector("[data-mobile-toggle]");
const mobilePanel = document.querySelector("[data-mobile-panel]");

if (mobileButton && mobilePanel) {
  mobileButton.addEventListener("click", () => {
    const open = mobilePanel.classList.toggle("is-open");
    mobileButton.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

document.querySelectorAll("[data-faq-item]").forEach((item, index) => {
  const button = item.querySelector("[data-faq-button]");
  if (!button) return;

  if (index === 0) {
    item.classList.add("is-open");
    button.textContent = "-";
  } else {
    button.textContent = "+";
  }

  button.addEventListener("click", () => {
    const open = item.classList.contains("is-open");
    item.classList.toggle("is-open");
    button.textContent = open ? "+" : "-";
  });
});

const tabButtons = document.querySelectorAll("[data-contact-tab]");
const tabPanels = document.querySelectorAll("[data-contact-panel]");

if (tabButtons.length && tabPanels.length) {
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.contactTab;
      tabButtons.forEach((item) => item.classList.remove("is-active"));
      tabPanels.forEach((panel) => panel.classList.remove("is-active"));
      button.classList.add("is-active");
      const activePanel = document.querySelector(`[data-contact-panel="${key}"]`);
      if (activePanel) activePanel.classList.add("is-active");
    });
  });
}

document.querySelectorAll("[data-demo-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = form.querySelector("[data-form-note]");
    if (note) {
      note.textContent = "Message saved. This is a demo form.";
    }
    form.reset();
  });
});

const blogCards = Array.from(document.querySelectorAll("[data-blog-card]"));
const filterButtons = Array.from(document.querySelectorAll("[data-blog-filter]"));
const pageButtons = Array.from(document.querySelectorAll("[data-page-button]"));
const prevButton = document.querySelector("[data-page-prev]");
const nextButton = document.querySelector("[data-page-next]");

if (blogCards.length && filterButtons.length && pageButtons.length) {
  let currentCategory = "all";
  let currentPage = 1;

  const renderBlogs = () => {
    const visibleCards = blogCards.filter((card) => {
      const matchCategory =
        currentCategory === "all" || card.dataset.category === currentCategory;
      const matchPage = Number(card.dataset.page) === currentPage;
      return matchCategory && matchPage;
    });

    blogCards.forEach((card) => {
      card.classList.add("page-hidden");
    });

    visibleCards.forEach((card) => {
      card.classList.remove("page-hidden");
    });

    pageButtons.forEach((button) => {
      const active = Number(button.dataset.pageButton) === currentPage;
      button.classList.toggle("is-current", active);
    });

    filterButtons.forEach((button) => {
      const active = button.dataset.blogFilter === currentCategory;
      button.classList.toggle("is-active", active);
    });

    if (prevButton) prevButton.disabled = currentPage === 1;
    if (nextButton) nextButton.disabled = currentPage === pageButtons.length;
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentCategory = button.dataset.blogFilter;
      currentPage = 1;
      renderBlogs();
    });
  });

  pageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentPage = Number(button.dataset.pageButton);
      renderBlogs();
    });
  });

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      currentPage = Math.max(1, currentPage - 1);
      renderBlogs();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      currentPage = Math.min(pageButtons.length, currentPage + 1);
      renderBlogs();
    });
  }

  renderBlogs();
}

const showcaseButtons = Array.from(document.querySelectorAll("[data-showcase-filter]"));
const showcaseItems = Array.from(document.querySelectorAll("[data-showcase-item]"));

if (showcaseButtons.length && showcaseItems.length) {
  showcaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.showcaseFilter;
      showcaseButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      showcaseItems.forEach((card) => {
        const same = key === "all" || card.dataset.showcaseItem === key;
        card.classList.toggle("page-hidden", !same);
      });
    });
  });
}
