/**
 * 嶼光手作蛋糕 Yu Kwong Patisserie — 主互動腳本
 * 包含：手機版選單、產品分類篩選、FAQ 手風琴、GTM dataLayer 事件 (whatsapp_click)
 */

(function () {
  "use strict";

  // 確保 dataLayer 已經初始化，方便未貼上正式 GTM ID 前亦可測試
  window.dataLayer = window.dataLayer || [];

  /**
   * 1. 手機版導覽列切換
   */
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // 點擊導覽項目後自動收合手機選單
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /**
   * 2. GTM / GA4 dataLayer 事件追蹤：whatsapp_click
   * 監聽所有 wa.me 連結或帶有 [data-wa-track] 屬性的按鈕
   */
  document.addEventListener("click", function (event) {
    const waLink = event.target.closest('a[href*="wa.me"], [data-wa-track]');
    if (!waLink) return;

    const payload = {
      event: "whatsapp_click",
      button_location: waLink.getAttribute("data-wa-location") || "unknown",
      cake_name: waLink.getAttribute("data-cake-name") || "general_inquiry",
      page_path: window.location.pathname,
      page_title: document.title,
      link_url: waLink.href || ""
    };

    window.dataLayer.push(payload);
  });

  /**
   * 3. 產品頁面分類篩選 (products.html)
   */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".cake-card[data-category]");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (item) {
          item.classList.remove("active");
          item.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        productCards.forEach(function (card) {
          const category = card.getAttribute("data-category");
          if (selected === "all" || category === selected) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  /**
   * 4. 常見問題 FAQ 手風琴 (about.html)
   */
  const faqButtons = document.querySelectorAll(".faq-question");
  if (faqButtons.length > 0) {
    faqButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const item = btn.closest(".faq-item");
        if (!item) return;

        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /**
   * 5. 頁尾版權年份自動更新
   */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
