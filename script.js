const form = document.getElementById("familyForm");
const overlay = document.getElementById("overlay");
const progressFill = document.getElementById("progressFill");
const clearBtn = document.getElementById("clearBtn");

const hasPartner = document.getElementById("hasPartner");
const partnerBlock = document.getElementById("partnerBlock");

function setPartnerVisibility() {
  partnerBlock.style.display = hasPartner.checked ? "block" : "none";
}
hasPartner.addEventListener("change", setPartnerVisibility);
setPartnerVisibility();

function readForm() {
  const fd = new FormData(form);
  const data = {};
  for (const [k, v] of fd.entries()) data[k] = (v ?? "").toString().trim();
  data.hasPartner = hasPartner.checked ? "1" : "0";
  return data;
}

function save(data) {
  localStorage.setItem("familyTreeDataV2", JSON.stringify(data));
}

function showLoaderThenGo() {
  overlay.classList.remove("hidden");
  progressFill.style.width = "0%";

  let p = 0;
  const tick = setInterval(() => {
    p += Math.random() * 12 + 6; // 6..18
    if (p > 92) p = 92;
    progressFill.style.width = `${p}%`;
  }, 140);

  setTimeout(() => {
    clearInterval(tick);
    progressFill.style.width = "100%";
    setTimeout(() => (window.location.href = "tree.html"), 220);
  }, 950);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = readForm();
  save(data);
  showLoaderThenGo();
});

clearBtn.addEventListener("click", () => {
  form.reset();
  localStorage.removeItem("familyTreeDataV2");
  hasPartner.checked = false;
  setPartnerVisibility();
});