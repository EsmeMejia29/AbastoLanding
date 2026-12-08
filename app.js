document.addEventListener("DOMContentLoaded", () => {
  // 1. Registrar ScrollTrigger de GSAP
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Animación inicial del Hero
    gsap.fromTo(
      ".gsap-hero",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out", clearProps: "transform" }
    );

    gsap.fromTo(
      ".gsap-hero-card",
      { y: 30, scale: 0.97, opacity: 0 },
      { y: 0, scale: 1, opacity: 1, duration: 0.8, delay: 0.2, ease: "back.out(1.3)" }
    );

    // Flotación continua muy sutil en la tarjeta interactiva del Hero
    gsap.to(".terminal-card", {
      y: -7,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Títulos y subtítulos de secciones
    gsap.utils.toArray(".gsap-fade").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true
          },
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "all"
        }
      );
    });

    // Tarjetas de vista previa
    gsap.fromTo(
      ".gsap-card",
      { y: 24, opacity: 0 },
      {
        scrollTrigger: {
          trigger: "#viewRestaurante",
          start: "top 90%",
          once: true
        },
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all"
      }
    );

    // Barras de gastos animadas
    gsap.utils.toArray(".gsap-bar").forEach((bar) => {
      const targetWidth = bar.getAttribute("data-width") || "60%";
      gsap.to(bar, {
        scrollTrigger: {
          trigger: bar,
          start: "top 94%",
          once: true
        },
        width: targetWidth,
        duration: 1.0,
        ease: "power2.out"
      });
    });

    // Comparativa Antes vs Ahora
    gsap.fromTo(
      ".gsap-compare-left",
      { x: -24, opacity: 0 },
      {
        scrollTrigger: {
          trigger: ".visual-comparison-grid",
          start: "top 90%",
          once: true
        },
        x: 0,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "all"
      }
    );

    gsap.fromTo(
      ".gsap-compare-right",
      { x: 24, opacity: 0 },
      {
        scrollTrigger: {
          trigger: ".visual-comparison-grid",
          start: "top 90%",
          once: true
        },
        x: 0,
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "all"
      }
    );

    // Pasos de "Cómo funciona" (con clearProps para evitar que queden ocultos)
    gsap.fromTo(
      ".gsap-step",
      { y: 24, opacity: 0 },
      {
        scrollTrigger: {
          trigger: "#como-funciona",
          start: "top 90%",
          once: true
        },
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "all"
      }
    );

    // Preguntas frecuentes
    gsap.fromTo(
      ".gsap-faq",
      { y: 18, opacity: 0 },
      {
        scrollTrigger: {
          trigger: "#faqList",
          start: "top 92%",
          once: true
        },
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "all"
      }
    );

    // Banner CTA final
    gsap.fromTo(
      ".gsap-cta",
      { scale: 0.96, y: 20, opacity: 0 },
      {
        scrollTrigger: {
          trigger: ".cta-final",
          start: "top 92%",
          once: true
        },
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: "back.out(1.2)",
        clearProps: "all"
      }
    );

    ScrollTrigger.refresh();
  }

  // 2. Menú móvil
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // 3. Selector interactivo de Rol en el Terminal del Hero
  const roleData = {
    restaurante: {
      icon: "🏪",
      title: "Perfil: Restaurante",
      desc: "Compara precios por rubro, arma pedidos en minutos, chatea directo por orden y controla cuánto gastas cada mes.",
      btnText: "Entrar como Restaurante"
    },
    distribuidor: {
      icon: "🚚",
      title: "Perfil: Distribuidor",
      desc: "Sube tu catálogo gratis, recibe pedidos ya pagados vía Wompi y cobra tus ventas consolidadas cada viernes.",
      btnText: "Registrarme como Distribuidor"
    }
  };

  const profileTabs = document.querySelectorAll(".profile-tab");
  const rolePreviewCard = document.getElementById("rolePreviewCard");
  const rfIcon = document.getElementById("rfIcon");
  const roleTitle = document.getElementById("roleTitle");
  const roleDescription = document.getElementById("roleDescription");
  const btnLaunchTarget = document.getElementById("btnLaunchTarget");

  profileTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      profileTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const role = tab.getAttribute("data-role");
      const info = roleData[role];
      if (!info) return;

      if (typeof gsap !== "undefined" && rolePreviewCard) {
        gsap.to(rolePreviewCard, {
          opacity: 0,
          y: 6,
          duration: 0.15,
          onComplete: () => {
            rfIcon.textContent = info.icon;
            roleTitle.textContent = info.title;
            roleDescription.textContent = info.desc;
            if (btnLaunchTarget) {
              btnLaunchTarget.querySelector("span").textContent = info.btnText;
            }
            gsap.to(rolePreviewCard, { opacity: 1, y: 0, duration: 0.25 });
          }
        });
      } else {
        rfIcon.textContent = info.icon;
        roleTitle.textContent = info.title;
        roleDescription.textContent = info.desc;
      }
    });
  });

  // 4. Pestañas de Vista Previa (Restaurante vs Distribuidor)
  const showcaseTabs = document.querySelectorAll(".showcase-tab");
  const viewRestaurante = document.getElementById("viewRestaurante");
  const viewDistribuidor = document.getElementById("viewDistribuidor");

  showcaseTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      showcaseTabs.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const target = btn.getAttribute("data-showcase");
      const activeView = target === "restaurante" ? viewRestaurante : viewDistribuidor;
      const hiddenView = target === "restaurante" ? viewDistribuidor : viewRestaurante;

      hiddenView.classList.remove("active");
      activeView.classList.add("active");

      if (typeof gsap !== "undefined") {
        gsap.fromTo(
          activeView.querySelectorAll(".feature-mock-card"),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.1, ease: "power2.out", clearProps: "all" }
        );
      }
    });
  });

  // 5. Acordeón de Preguntas Frecuentes (FAQ) animado con GSAP
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item, index) => {
    const questionBtn = item.querySelector(".faq-question");
    const answerEl = item.querySelector(".faq-answer");

    if (index === 0) {
      item.classList.add("open");
      answerEl.style.height = "auto";
    }

    questionBtn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      faqItems.forEach((otherItem) => {
        if (otherItem !== item && otherItem.classList.contains("open")) {
          otherItem.classList.remove("open");
          const otherAnswer = otherItem.querySelector(".faq-answer");
          if (typeof gsap !== "undefined") {
            gsap.to(otherAnswer, { height: 0, duration: 0.3, ease: "power2.inOut" });
          } else {
            otherAnswer.style.height = "0px";
          }
        }
      });

      if (isOpen) {
        item.classList.remove("open");
        if (typeof gsap !== "undefined") {
          gsap.to(answerEl, { height: 0, duration: 0.3, ease: "power2.inOut" });
        } else {
          answerEl.style.height = "0px";
        }
      } else {
        item.classList.add("open");
        if (typeof gsap !== "undefined") {
          gsap.set(answerEl, { height: "auto" });
          const fullHeight = answerEl.offsetHeight;
          gsap.fromTo(
            answerEl,
            { height: 0 },
            {
              height: fullHeight,
              duration: 0.35,
              ease: "power2.out",
              onComplete: () => {
                answerEl.style.height = "auto";
              }
            }
          );
        } else {
          answerEl.style.height = "auto";
        }
      }
    });
  });

  // 6. Filtro por rol en Preguntas Frecuentes
  const faqFilterBtns = document.querySelectorAll(".faq-tab-btn");
  faqFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      faqFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-faq-filter");
      faqItems.forEach((item) => {
        const cat = item.getAttribute("data-category");
        const shouldShow = filter === "all" || cat === filter;
        item.style.display = shouldShow ? "block" : "none";
      });
    });
  });
});