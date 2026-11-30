"use strict";
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("#software-list a[href]").forEach(function (link) {
    link.setAttribute("aria-label", "دانلود " + link.textContent.trim());
  });
});