/* =========================================================
   AMARAVATHI HOSPITALS GUDUR — VANILLA JAVASCRIPT INTERACTIONS
   ========================================================= */

const HOSPITAL_CONFIG = {
  name: "Amaravathi Hospitals, Gudur",
  phoneDisplay: "08624-250055",
  phoneDial: "08624250055",
  // Replace with official WhatsApp mobile number with country code (e.g. "919848012345")
  whatsappNumber: "",
  email: "amaravathihospitalgudur@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/Sg9jNo294Wj8BH8eA?g_st=ac"
};

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Graceful SVG fallback when local Google Maps photos haven't been dropped into assets/images/ yet
  document.querySelectorAll("img[data-fallback-label]").forEach((img) => {
    img.addEventListener("error", function handleImgError() {
      this.removeEventListener("error", handleImgError);
      const label = this.getAttribute("data-fallback-label") || "Amaravathi Hospitals Photo";
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#EBF5FF"/>
              <stop offset="100%" stop-color="#D9ECFF"/>
            </linearGradient>
          </defs>
          <rect width="800" height="520" fill="url(#g)"/>
          <rect x="372" y="175" width="56" height="56" rx="14" fill="#0878C9"/>
          <path d="M400 189V217M386 203H414" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
          <text x="400" y="268" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="20" font-weight="600" fill="#102A43">AMARAVATHI HOSPITALS, GUDUR</text>
          <text x="400" y="298" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="14" fill="#486581">${label}</text>
        </svg>`;
      this.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
    });
  });

  // Sticky Header Shadow & Back-to-Top Visibility
  const header = document.getElementById("siteHeader");
  const backToTopBtn = document.getElementById("backToTopBtn");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 450);
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Mobile Slide-In Navigation
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  function openMobileMenu() {
    mobileDrawer.classList.add("open");
    mobileBackdrop.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    hamburgerBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove("open");
    mobileBackdrop.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openMobileMenu);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", closeMobileMenu);

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  // About Section Read More Toggle
  const readMoreBtn = document.getElementById("aboutReadMoreBtn");
  const aboutMoreText = document.getElementById("aboutMoreText");

  if (readMoreBtn && aboutMoreText) {
    readMoreBtn.addEventListener("click", () => {
      const isHidden = aboutMoreText.hasAttribute("hidden");
      if (isHidden) {
        aboutMoreText.removeAttribute("hidden");
        readMoreBtn.setAttribute("aria-expanded", "true");
        readMoreBtn.innerHTML = 'Show Less <i data-lucide="chevron-up"></i>';
      } else {
        aboutMoreText.setAttribute("hidden", "");
        readMoreBtn.setAttribute("aria-expanded", "false");
        readMoreBtn.innerHTML = 'Read More <i data-lucide="chevron-down"></i>';
      }
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // Department Learn More Modal
  const deptModal = document.getElementById("deptModal");
  const deptModalTitle = document.getElementById("deptModalTitle");
  const deptModalDesc = document.getElementById("deptModalDesc");
  const closeDeptModal = document.getElementById("closeDeptModal");
  const modalBookBtn = document.getElementById("modalBookBtn");
  const departmentSelect = document.getElementById("departmentSelect");

  document.querySelectorAll(".dept-learn-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const deptName = btn.getAttribute("data-dept");
      const detail = btn.getAttribute("data-detail");
      deptModalTitle.textContent = deptName;
      deptModalDesc.textContent = detail;
      deptModal.removeAttribute("hidden");
      if (modalBookBtn && departmentSelect) {
        modalBookBtn.onclick = () => {
          deptModal.setAttribute("hidden", "");
          Array.from(departmentSelect.options).forEach((opt) => {
            if (opt.value.toLowerCase().includes(deptName.toLowerCase().split(" ")[0])) {
              departmentSelect.value = opt.value;
            }
          });
        };
      }
    });
  });

  if (closeDeptModal) {
    closeDeptModal.addEventListener("click", () => deptModal.setAttribute("hidden", ""));
  }
  if (deptModal) {
    deptModal.addEventListener("click", (e) => {
      if (e.target === deptModal) deptModal.setAttribute("hidden", "");
    });
  }

  // Gallery Lightbox
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = item.getAttribute("data-caption") || img.alt;
      lightbox.removeAttribute("hidden");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", () => lightbox.setAttribute("hidden", ""));
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.setAttribute("hidden", "");
    });
  }

  // FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (expanded) {
        answer.setAttribute("hidden", "");
      } else {
        answer.removeAttribute("hidden");
      }
    });
  });

  // Appointment Static Enquiry Form -> Email or WhatsApp
  const appointmentForm = document.getElementById("appointmentForm");
  const whatsappSubmitBtn = document.getElementById("whatsappSubmitBtn");
  const formFeedback = document.getElementById("formFeedback");
  const preferredDateInput = document.getElementById("preferredDate");

  if (preferredDateInput) {
    preferredDateInput.min = new Date().toISOString().split("T")[0];
  }

  function buildEnquiryPayload() {
    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();
    const email = document.getElementById("patientEmail").value.trim();
    const dept = document.getElementById("departmentSelect").value;
    const date = document.getElementById("preferredDate").value;
    const message = document.getElementById("patientMessage").value.trim();

    if (!name || !phone || !dept || !date) {
      formFeedback.textContent = "Please fill in Patient Name, Phone Number, Department, and Preferred Date.";
      formFeedback.className = "form-feedback error";
      return null;
    }

    const summary = [
      `Appointment Enquiry — ${HOSPITAL_CONFIG.name}`,
      `Patient Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Department: ${dept}`,
      `Preferred Date: ${date}`,
      message ? `Notes: ${message}` : null
    ].filter(Boolean).join("\n");

    return { name, dept, date, summary };
  }

  if (appointmentForm) {
    appointmentForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = buildEnquiryPayload();
      if (!payload) return;

      const subject = encodeURIComponent(`Appointment Enquiry: ${payload.name} (${payload.dept})`);
      const body = encodeURIComponent(payload.summary);
      formFeedback.textContent = "Opening your email client with your prepared appointment enquiry...";
      formFeedback.className = "form-feedback success";
      window.location.href = `mailto:${HOSPITAL_CONFIG.email}?subject=${subject}&body=${body}`;
    });
  }

  function openWhatsAppWithText(text) {
    const encoded = encodeURIComponent(text);
    const waBase = HOSPITAL_CONFIG.whatsappNumber
      ? `https://wa.me/${HOSPITAL_CONFIG.whatsappNumber}?text=${encoded}`
      : `https://api.whatsapp.com/send?text=${encoded}`;
    window.open(waBase, "_blank", "noopener,noreferrer");
  }

  if (whatsappSubmitBtn) {
    whatsappSubmitBtn.addEventListener("click", () => {
      const payload = buildEnquiryPayload();
      if (!payload) return;
      formFeedback.textContent = "Opening WhatsApp with your prepared appointment enquiry...";
      formFeedback.className = "form-feedback success";
      openWhatsAppWithText(payload.summary);
    });
  }

  // Floating & Contact WhatsApp Buttons
  const defaultWaMsg = `Hello ${HOSPITAL_CONFIG.name}, I would like to enquire about doctor availability / services.`;
  const floatingWaBtn = document.getElementById("floatingWaBtn");
  const directWhatsappBtn = document.getElementById("directWhatsappBtn");

  if (floatingWaBtn) {
    floatingWaBtn.addEventListener("click", () => openWhatsAppWithText(defaultWaMsg));
  }
  if (directWhatsappBtn) {
    directWhatsappBtn.addEventListener("click", () => openWhatsAppWithText(defaultWaMsg));
  }

  // Privacy & Terms Modal
  const legalModal = document.getElementById("legalModal");
  const legalModalTitle = document.getElementById("legalModalTitle");
  const legalModalBody = document.getElementById("legalModalBody");
  const closeLegalModal = document.getElementById("closeLegalModal");

  const legalContent = {
    privacy: {
      title: "Privacy Policy",
      body: "<p>Amaravathi Hospitals, Gudur respects patient privacy. This static website does not store personal health records or form submissions in a database. When you submit an enquiry via Email or WhatsApp, your details are transmitted directly through your chosen communication app to the hospital reception.</p>"
    },
    terms: {
      title: "Terms and Conditions",
      body: "<p>Information on this website is provided for patient education and hospital service orientation. In case of a medical emergency, please visit our 24/7 Casualty Department at #14/267, Church Street, Puritipalem, Gudur or call 08624-250055 immediately.</p>"
    }
  };

  document.querySelectorAll("[data-legal]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const key = link.getAttribute("data-legal");
      if (legalContent[key]) {
        legalModalTitle.textContent = legalContent[key].title;
        legalModalBody.innerHTML = legalContent[key].body;
        legalModal.removeAttribute("hidden");
      }
    });
  });

  if (closeLegalModal) {
    closeLegalModal.addEventListener("click", () => legalModal.setAttribute("hidden", ""));
  }
  if (legalModal) {
    legalModal.addEventListener("click", (e) => {
      if (e.target === legalModal) legalModal.setAttribute("hidden", "");
    });
  }

  // Escape key closes open modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (deptModal) deptModal.setAttribute("hidden", "");
      if (lightbox) lightbox.setAttribute("hidden", "");
      if (legalModal) legalModal.setAttribute("hidden", "");
      closeMobileMenu();
    }
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
});
