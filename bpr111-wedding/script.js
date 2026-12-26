// Wedding Invitation | Yuri & Tomoro
// BPR 111 - Interactive Menu, Scroll Reveal, File Label & RSVP Validation (v1.1 TR)

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile / Drawer Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const menuClose = document.getElementById("menuClose");
  const drawerMenu = document.getElementById("drawerMenu");
  const drawerLinks = document.querySelectorAll(".drawer-link");

  const openMenu = () => {
    drawerMenu.classList.add("is-open");
    drawerMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeMenu = () => {
    drawerMenu.classList.remove("is-open");
    drawerMenu.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (menuToggle && menuClose && drawerMenu) {
    menuToggle.addEventListener("click", openMenu);
    menuClose.addEventListener("click", closeMenu);
    drawerLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawerMenu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  // 2. Scroll Reveal Observer
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // 3. Memory Photo File Name Preview
  const fileInput = document.getElementById("memoryPhoto");
  const fileNameLabel = document.getElementById("fileNameLabel");
  if (fileInput && fileNameLabel) {
    fileInput.addEventListener("change", () => {
      fileNameLabel.textContent =
        fileInput.files.length > 0 ? fileInput.files[0].name : "Dosya seçilmedi";
    });
  }

  // 4. RSVP Form Validation & Demo Submit Feedback
  const form = document.getElementById("rsvpForm");
  const formError = document.getElementById("formError");
  const replySuccess = document.getElementById("replySuccess");
  const successSummary = document.getElementById("successSummary");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      formError.hidden = true;

      const attendance = form.querySelector('input[name="attendance"]:checked');
      const inviter = form.querySelector('input[name="inviter"]:checked');
      const gender = form.querySelector('input[name="gender"]:checked');
      const name = form.name.value.trim();
      const furigana = form.furigana.value.trim();
      const email = form.email.value.trim();
      const notes = form.notes.value.trim();

      if (!attendance || !inviter || !gender || !name || !furigana || !email || !notes) {
        formError.textContent =
          "Lütfen zorunlu alanların (katılım durumu, davet eden taraf, ad, soyad, e-posta, cinsiyet ve notlar) tamamını doldurun.";
        formError.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formError.textContent = "Lütfen geçerli bir e-posta adresi girin.";
        formError.hidden = false;
        return;
      }

      successSummary.textContent = `${name} ${furigana} (${inviter.value} davetlisi) için yanıtınız “${attendance.value}” olarak kaydedildi. (Demo gönderim)`;
      form.hidden = true;
      replySuccess.hidden = false;
    });
  }

  if (resetFormBtn && form && replySuccess) {
    resetFormBtn.addEventListener("click", () => {
      form.reset();
      if (fileNameLabel) fileNameLabel.textContent = "Dosya seçilmedi";
      form.hidden = false;
      replySuccess.hidden = true;
    });
  }
});
