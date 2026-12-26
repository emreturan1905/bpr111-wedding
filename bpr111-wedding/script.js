// Wedding Invitation | Yuri & Tomoro
// BPR 111 - Interactive Menu, Scroll Reveal, File Label & RSVP Validation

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
        fileInput.files.length > 0 ? fileInput.files[0].name : "選択されていません";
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
        formError.textContent = "必須項目（出席の可否・招待元・お名前・ふりがな・メール・性別・備考）をすべてご入力ください。";
        formError.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formError.textContent = "正しいメールアドレスの形式で入力してください。";
        formError.hidden = false;
        return;
      }

      successSummary.textContent = `${name} 様（${inviter.value}招待）の「${attendance.value}」として受け付けました。（デモ送信）`;
      form.hidden = true;
      replySuccess.hidden = false;
    });
  }

  if (resetFormBtn && form && replySuccess) {
    resetFormBtn.addEventListener("click", () => {
      form.reset();
      if (fileNameLabel) fileNameLabel.textContent = "選択されていません";
      form.hidden = false;
      replySuccess.hidden = true;
    });
  }
});
