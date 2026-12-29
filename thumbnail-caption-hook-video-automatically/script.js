// 60 Single-Use 30-Day Pro Codes (Standalone — No external server or database needed)
// Once a code is entered, it is immediately burned/expired and grants 30 days of Pro access.
const SINGLE_USE_PRO_CODES = [
  "AC-30D-4696",
  "AC-30D-6877",
  "AC-30D-4059",
  "AC-30D-8756",
  "AC-30D-4105",
  "AC-30D-2998",
  "AC-30D-1501",
  "AC-30D-9587",
  "AC-30D-9052",
  "AC-30D-3917",
  "AC-30D-1882",
  "AC-30D-2247",
  "AC-30D-7055",
  "AC-30D-8552",
  "AC-30D-3957",
  "AC-30D-7184",
  "AC-30D-7921",
  "AC-30D-5648",
  "AC-30D-9826",
  "AC-30D-2457",
  "AC-30D-2223",
  "AC-30D-6709",
  "AC-30D-8376",
  "AC-30D-7432",
  "AC-30D-9541",
  "AC-30D-8260",
  "AC-30D-2139",
  "AC-30D-8296",
  "AC-30D-2228",
  "AC-30D-4307",
  "AC-30D-5496",
  "AC-30D-2804",
  "AC-30D-9769",
  "AC-30D-7258",
  "AC-30D-6665",
  "AC-30D-9189",
  "AC-30D-5875",
  "AC-30D-3410",
  "AC-30D-7155",
  "AC-30D-7599",
  "AC-30D-4546",
  "AC-30D-5335",
  "AC-30D-2568",
  "AC-30D-5157",
  "AC-30D-3246",
  "AC-30D-4534",
  "AC-30D-2966",
  "AC-30D-1042",
  "AC-30D-3705",
  "AC-30D-9264",
  "AC-30D-9631",
  "AC-30D-8435",
  "AC-30D-9713",
  "AC-30D-3293",
  "AC-30D-6598",
  "AC-30D-6755",
  "AC-30D-3164",
  "AC-30D-1927",
  "AC-30D-5895",
  "AC-30D-3158"
];

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const DAILY_FREE_LIMIT = 3;

let uploadedMediaType = "none";
let activeHeadline = "";
let currentPostCode = "";
let hookAnimId = null;

const platformConfigs = {
  youtube_long: { label: "YouTube Long Video", width: 1280, height: 720, tag: "#YouTube #VideoTips" },
  youtube_short: { label: "YouTube Shorts", width: 1080, height: 1920, tag: "#Shorts #YouTubeShorts" },
  tiktok_post: { label: "TikTok Post / Cover", width: 1080, height: 1920, tag: "#TikTok #ForYou #FYP" },
  insta_post: { label: "Instagram Post", width: 1080, height: 1080, tag: "#Instagram #Reels #Explore" },
  fb_post: { label: "Facebook Post", width: 1200, height: 630, tag: "#FacebookVideo #Viral" }
};

const themes = {
  fire: { bg1: "#7f1d1d", bg2: "#0f172a", accent: "#facc15", badgeText: "#0f172a" },
  electric: { bg1: "#1d4ed8", bg2: "#090d16", accent: "#38bdf8", badgeText: "#090d16" },
  emerald: { bg1: "#065f46", bg2: "#090d16", accent: "#4ade80", badgeText: "#090d16" },
  royal: { bg1: "#6b21a8", bg2: "#111827", accent: "#f472b6", badgeText: "#111827" }
};

const topicInput = document.getElementById("topicInput");
const mediaUpload = document.getElementById("mediaUpload");
const hookDuration = document.getElementById("hookDuration");
const badgeTextInput = document.getElementById("badgeText");
const themeSelect = document.getElementById("themeSelect");
const generateBtn = document.getElementById("generateBtn");
const errorMsg = document.getElementById("errorMsg");
const resultsSection = document.getElementById("resultsSection");

const hookMetaLabel = document.getElementById("hookMetaLabel");
const hookCanvas = document.getElementById("hookCanvas");
const hookCtx = hookCanvas.getContext("2d");
const previewHookBtn = document.getElementById("previewHookBtn");
const downloadHookBtn = document.getElementById("downloadHookBtn");
const hookStatus = document.getElementById("hookStatus");

const platformSelect = document.getElementById("platformSelect");
const thumbSizeLabel = document.getElementById("thumbSizeLabel");
const thumbCanvas = document.getElementById("thumbCanvas");
const thumbCtx = thumbCanvas.getContext("2d");
const downloadThumbBtn = document.getElementById("downloadThumbBtn");
const videoFrameControls = document.getElementById("videoFrameControls");
const frameSlider = document.getElementById("frameSlider");
const framePercentLabel = document.getElementById("framePercentLabel");

const titlesList = document.getElementById("titlesList");
const srtOutput = document.getElementById("srtOutput");
const downloadSrtBtn = document.getElementById("downloadSrtBtn");

const socialCaption = document.getElementById("socialCaption");
const copyCaptionBtn = document.getElementById("copyCaptionBtn");
const regenCaptionBtn = document.getElementById("regenCaptionBtn");
const captionStyleSelect = document.getElementById("captionStyleSelect");
const postCodeBadge = document.getElementById("postCodeBadge");
const usageBadge = document.getElementById("usageBadge");
const openUpgradeBtn = document.getElementById("openUpgradeBtn");

const hiddenVideo = document.getElementById("hiddenVideo");
const hiddenImage = document.getElementById("hiddenImage");

const upgradeModal = document.getElementById("upgradeModal");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeModalBtn = document.getElementById("closeModalBtn");
const copyEmailBtn = document.getElementById("copyEmailBtn");
const ownerEmail = document.getElementById("ownerEmail");
const activationCodeInput = document.getElementById("activationCodeInput");
const activateCodeBtn = document.getElementById("activateCodeBtn");
const codeStatusMsg = document.getElementById("codeStatusMsg");

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getCreditsLeftToday() {
  const savedDate = localStorage.getItem("tchv_credit_date");
  const today = getTodayKey();
  if (savedDate !== today) {
    localStorage.setItem("tchv_credit_date", today);
    localStorage.setItem("tchv_credits_left", String(DAILY_FREE_LIMIT));
    return DAILY_FREE_LIMIT;
  }
  const val = parseInt(localStorage.getItem("tchv_credits_left"), 10);
  return isNaN(val) ? DAILY_FREE_LIMIT : val;
}

function setCreditsLeftToday(count) {
  localStorage.setItem("tchv_credit_date", getTodayKey());
  localStorage.setItem("tchv_credits_left", String(Math.max(0, count)));
}

function getMonthlyProStatus() {
  const expiryStr = localStorage.getItem("tchv_pro_expiry");
  if (!expiryStr) {
    return { active: false, expired: false, daysLeft: 0, expiryDate: "" };
  }
  const expiryTime = parseInt(expiryStr, 10);
  if (Date.now() < expiryTime) {
    const daysLeft = Math.ceil((expiryTime - Date.now()) / (24 * 60 * 60 * 1000));
    const expiryDate = new Date(expiryTime).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
    return { active: true, expired: false, daysLeft, expiryDate };
  } else {
    return { active: false, expired: true, daysLeft: 0, expiryDate: "" };
  }
}

function updateUsageBadge() {
  const status = getMonthlyProStatus();
  usageBadge.classList.remove("pro-active", "pro-expired");

  if (status.active) {
    usageBadge.textContent = `PRO ACTIVE • ${status.daysLeft} Days Left (Expires ${status.expiryDate})`;
    usageBadge.classList.add("pro-active");
    openUpgradeBtn.classList.add("hidden");
  } else if (status.expired) {
    usageBadge.textContent = "Monthly Plan Expired • Renew to Continue";
    usageBadge.classList.add("pro-expired");
    openUpgradeBtn.classList.remove("hidden");
  } else {
    const left = getCreditsLeftToday();
    usageBadge.textContent = `Free Credits Left Today: ${left} / 3`;
    openUpgradeBtn.classList.remove("hidden");
  }
}

updateUsageBadge();

function openProModal(expiredMode = false) {
  if (expiredMode) {
    modalTitle.textContent = "Your 30-Day Pro Plan Has Expired";
    modalDesc.innerHTML = "Renew for another 30 days by paying <strong>NPR 1,000</strong> via Fonepay QR and entering a new single-use code.";
  } else {
    modalTitle.textContent = "Upgrade to Pro Unlimited (30 Days)";
    modalDesc.innerHTML = "Scan the Fonepay QR below to pay <strong>NPR 1,000 / month</strong>, then send your payment screenshot to receive a one-time 30-day Pro code.";
  }
  upgradeModal.classList.remove("hidden");
}

openUpgradeBtn.addEventListener("click", () => {
  const status = getMonthlyProStatus();
  openProModal(status.expired);
});

function generatePostTrackingCode(platformKey) {
  const prefixMap = {
    youtube_long: "YT",
    youtube_short: "YTS",
    tiktok_post: "TT",
    insta_post: "IG",
    fb_post: "FB"
  };
  const prefix = prefixMap[platformKey] || "AC";
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `#${prefix}-${randomNum}`;
}

function formatTopic(text) {
  const cleaned = text.trim();
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function buildAutomaticCaption() {
  const rawTopic = topicInput.value.trim();
  if (!rawTopic) return;

  const cleanTopic = formatTopic(rawTopic);
  const headline = activeHeadline || cleanTopic;
  const platformKey = platformSelect.value;
  const platformTag = platformConfigs[platformKey].tag;
  const style = captionStyleSelect.value;

  const words = cleanTopic
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const mainTag = "#" + (words.slice(0, 2).join("") || "Creator");
  const secondTag = words[0] ? `#${words[0]}` : "#Trending";

  let bodyText = "";
  if (style === "engaging") {
    bodyText = `${headline}\n\nMost people miss the easiest part of ${rawTopic.toLowerCase()}. Watch till the end and tell me your thoughts in the comments!`;
  } else if (style === "tutorial") {
    bodyText = `${headline}\n\nQuick breakdown:\n1. Start with the basics of ${rawTopic.toLowerCase()}\n2. Avoid common beginner mistakes\n3. Save this post so you can follow along later!`;
  } else if (style === "viral") {
    bodyText = `${headline}\n\nTag someone who needs to see this right now! Save & share before you scroll.`;
  } else {
    bodyText = `${headline}\n\nWant more tips on ${rawTopic.toLowerCase()}? Follow for daily updates and check the link in bio!`;
  }

  postCodeBadge.textContent = `Post ID: ${currentPostCode}`;
  socialCaption.textContent = `${bodyText}\n\n${mainTag} ${secondTag} ${platformTag} #Viral2026\nPost Ref: ${currentPostCode}`;
}

function buildSrtSubtitles(rawTopic) {
  const words = rawTopic.trim().split(/\s+/);
  const totalDuration = (uploadedMediaType === "video" && hiddenVideo.duration) ? hiddenVideo.duration : Math.max(6, words.length * 0.45);
  const chunks = [];
  for (let i = 0; i < words.length; i += 4) {
    chunks.push(words.slice(i, i + 4).join(" "));
  }
  const step = totalDuration / Math.max(1, chunks.length);
  const lines = chunks.map((chunk, idx) => {
    const start = idx * step;
    const end = (idx + 1) * step;
    return `${idx + 1}\n${formatSrtTime(start)} --> ${formatSrtTime(end)}\n${chunk.toUpperCase()}\n`;
  });
  srtOutput.value = lines.join("\n");
}

function formatSrtTime(seconds) {
  const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const secs = String(Math.floor(seconds % 60)).padStart(2, "0");
  const ms = String(Math.floor((seconds % 1) * 1000)).padStart(3, "0");
  return `${hrs}:${mins}:${secs},${ms}`;
}

mediaUpload.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) {
    uploadedMediaType = "none";
    videoFrameControls.classList.add("hidden");
    return;
  }

  if (!topicInput.value.trim()) {
    const baseName = file.name.replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ");
    topicInput.value = formatTopic(baseName);
  }

  const fileURL = URL.createObjectURL(file);

  if (file.type.startsWith("video/")) {
    uploadedMediaType = "video";
    hiddenVideo.src = fileURL;
    hiddenVideo.onloadedmetadata = () => {
      videoFrameControls.classList.remove("hidden");
      hiddenVideo.currentTime = Math.min(1.5, hiddenVideo.duration * 0.15);
    };
    hiddenVideo.onseeked = () => {
      if (!resultsSection.classList.contains("hidden")) {
        renderThumbnail();
        drawHookFrame(1);
      }
    };
  } else if (file.type.startsWith("image/")) {
    uploadedMediaType = "image";
    videoFrameControls.classList.add("hidden");
    hiddenImage.src = fileURL;
    hiddenImage.onload = () => {
      if (!resultsSection.classList.contains("hidden")) {
        renderThumbnail();
        drawHookFrame(1);
      }
    };
  }
});

frameSlider.addEventListener("input", () => {
  framePercentLabel.textContent = `${frameSlider.value}%`;
  if (uploadedMediaType === "video" && hiddenVideo.duration) {
    hiddenVideo.currentTime = (frameSlider.value / 100) * hiddenVideo.duration;
  }
});

platformSelect.addEventListener("change", () => {
  if (!resultsSection.classList.contains("hidden")) renderThumbnail();
});
themeSelect.addEventListener("change", () => {
  if (!resultsSection.classList.contains("hidden")) {
    renderThumbnail();
    drawHookFrame(1);
  }
});
badgeTextInput.addEventListener("input", () => {
  if (!resultsSection.classList.contains("hidden")) {
    renderThumbnail();
    drawHookFrame(1);
  }
});
hookDuration.addEventListener("change", () => {
  hookMetaLabel.textContent = `${hookDuration.value} Seconds • 540 × 960 px • Zero Watermark`;
});

captionStyleSelect.addEventListener("change", buildAutomaticCaption);
regenCaptionBtn.addEventListener("click", () => {
  currentPostCode = generatePostTrackingCode(platformSelect.value);
  buildAutomaticCaption();
});

function createTitles(topic) {
  const clean = formatTopic(topic);
  return [
    `STOP! ${clean}`,
    `Nobody Tells You This About ${clean}...`,
    `3 Secrets About ${clean} Right Now`,
    `I Tried ${clean} — Watch What Happened!`,
    `Why 99% Fail at ${clean} (Fix This)`
  ];
}

function scoreTitle(title) {
  let score = 72;
  let reasons = [];
  if (title.length <= 58) {
    score += 12;
    reasons.push("Clean mobile hook");
  }
  const powerWords = ["stop", "secret", "nobody", "watch", "3", "99%", "tried"];
  if (powerWords.some((w) => title.toLowerCase().includes(w))) {
    score += 13;
    reasons.push("High-retention trigger");
  }
  return { score: Math.min(99, score), reason: reasons.join(" • ") || "Strong topic match" };
}

function drawMediaCover(ctx, source, srcW, srcH, dstW, dstH) {
  const scale = Math.max(dstW / srcW, dstH / srcH);
  const drawW = srcW * scale;
  const drawH = srcH * scale;
  const offsetX = (dstW - drawW) / 2;
  const offsetY = (dstH - drawH) / 2;
  ctx.drawImage(source, offsetX, offsetY, drawW, drawH);
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(" ");
  let line = "";
  let lines = [];

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      lines.push(line.trim());
      line = words[n] + " ";
    } else {
      line = testLine;
    }
  }
  lines.push(line.trim());
  lines = lines.slice(0, maxLines);

  lines.forEach((l, idx) => {
    const lineY = y + idx * lineHeight;
    ctx.strokeText(l, x, lineY);
    ctx.fillText(l, x, lineY);
  });
}

function renderThumbnail() {
  const platformKey = platformSelect.value;
  const cfg = platformConfigs[platformKey];
  const theme = themes[themeSelect.value];

  thumbCanvas.width = cfg.width;
  thumbCanvas.height = cfg.height;
  thumbSizeLabel.textContent = `${cfg.label} • ${cfg.width} × ${cfg.height} px`;

  const w = cfg.width;
  const h = cfg.height;

  if (uploadedMediaType === "video" && hiddenVideo.videoWidth > 0) {
    drawMediaCover(thumbCtx, hiddenVideo, hiddenVideo.videoWidth, hiddenVideo.videoHeight, w, h);
  } else if (uploadedMediaType === "image" && hiddenImage.naturalWidth > 0) {
    drawMediaCover(thumbCtx, hiddenImage, hiddenImage.naturalWidth, hiddenImage.naturalHeight, w, h);
  } else {
    const grad = thumbCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, theme.bg1);
    grad.addColorStop(1, theme.bg2);
    thumbCtx.fillStyle = grad;
    thumbCtx.fillRect(0, 0, w, h);
  }

  const overlay = thumbCtx.createLinearGradient(0, h * 0.2, 0, h);
  overlay.addColorStop(0, "rgba(0, 0, 0, 0.25)");
  overlay.addColorStop(1, "rgba(0, 0, 0, 0.88)");
  thumbCtx.fillStyle = overlay;
  thumbCtx.fillRect(0, 0, w, h);

  thumbCtx.strokeStyle = theme.accent;
  thumbCtx.lineWidth = Math.max(12, Math.round(w * 0.012));
  thumbCtx.strokeRect(0, 0, w, h);

  const pad = Math.round(w * 0.06);
  const badge = (badgeTextInput.value || "MUST WATCH!").toUpperCase();
  const badgeFontSize = Math.round(w * 0.036);
  thumbCtx.font = `900 ${badgeFontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
  const badgeW = thumbCtx.measureText(badge).width + pad * 0.9;
  const badgeH = badgeFontSize * 1.8;

  thumbCtx.fillStyle = theme.accent;
  thumbCtx.beginPath();
  thumbCtx.roundRect(pad, pad, badgeW, badgeH, 12);
  thumbCtx.fill();

  thumbCtx.fillStyle = theme.badgeText;
  thumbCtx.textBaseline = "middle";
  thumbCtx.fillText(badge, pad + pad * 0.45, pad + badgeH / 2);

  const headline = (activeHeadline || formatTopic(topicInput.value)).toUpperCase();
  const titleFontSize = Math.round(w * (h > w ? 0.078 : 0.065));
  thumbCtx.font = `900 ${titleFontSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
  thumbCtx.fillStyle = "#ffffff";
  thumbCtx.strokeStyle = "#000000";
  thumbCtx.lineWidth = Math.max(6, Math.round(titleFontSize * 0.12));
  thumbCtx.lineJoin = "round";
  thumbCtx.textBaseline = "top";

  const textStartY = h > w ? h * 0.56 : h * 0.44;
  drawWrappedText(thumbCtx, headline, pad, textStartY, w - pad * 2, titleFontSize * 1.18, 3);
}

function drawHookFrame(progress) {
  const w = hookCanvas.width;
  const h = hookCanvas.height;
  const theme = themes[themeSelect.value];

  hookCtx.clearRect(0, 0, w, h);
  const zoom = 1 + Math.min(progress * 2, 1) * 0.12;

  hookCtx.save();
  hookCtx.translate(w / 2, h / 2);
  hookCtx.scale(zoom, zoom);
  hookCtx.translate(-w / 2, -h / 2);

  if (uploadedMediaType === "video" && hiddenVideo.videoWidth > 0) {
    drawMediaCover(hookCtx, hiddenVideo, hiddenVideo.videoWidth, hiddenVideo.videoHeight, w, h);
    hookCtx.fillStyle = "rgba(0, 0, 0, 0.42)";
    hookCtx.fillRect(0, 0, w, h);
  } else if (uploadedMediaType === "image" && hiddenImage.naturalWidth > 0) {
    drawMediaCover(hookCtx, hiddenImage, hiddenImage.naturalWidth, hiddenImage.naturalHeight, w, h);
    hookCtx.fillStyle = "rgba(0, 0, 0, 0.42)";
    hookCtx.fillRect(0, 0, w, h);
  } else {
    const grad = hookCtx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, theme.bg1);
    grad.addColorStop(1, theme.bg2);
    hookCtx.fillStyle = grad;
    hookCtx.fillRect(0, 0, w, h);
  }
  hookCtx.restore();

  const badge = (badgeTextInput.value || "MUST WATCH!").toUpperCase();
  hookCtx.fillStyle = theme.accent;
  hookCtx.beginPath();
  hookCtx.roundRect(w / 2 - 140, 140, 280, 48, 24);
  hookCtx.fill();

  hookCtx.fillStyle = theme.badgeText;
  hookCtx.font = "900 22px -apple-system, BlinkMacSystemFont, sans-serif";
  hookCtx.textAlign = "center";
  hookCtx.textBaseline = "middle";
  hookCtx.fillText(badge, w / 2, 164);

  const textScale = Math.min(1, progress * 6);
  const headline = (activeHeadline || formatTopic(topicInput.value)).toUpperCase();
  hookCtx.save();
  hookCtx.translate(w / 2, h / 2);
  hookCtx.scale(textScale, textScale);
  hookCtx.font = "900 44px -apple-system, BlinkMacSystemFont, sans-serif";
  hookCtx.fillStyle = "#ffffff";
  hookCtx.strokeStyle = "#000000";
  hookCtx.lineWidth = 10;
  hookCtx.lineJoin = "round";
  hookCtx.textAlign = "center";
  hookCtx.textBaseline = "middle";
  drawWrappedText(hookCtx, headline, 0, -30, w - 70, 56, 4);
  hookCtx.restore();

  hookCtx.fillStyle = "rgba(255, 255, 255, 0.25)";
  hookCtx.fillRect(40, h - 60, w - 80, 14);
  hookCtx.fillStyle = theme.accent;
  hookCtx.fillRect(40, h - 60, (w - 80) * progress, 14);
  hookCtx.textAlign = "left";
}

function playWhooshSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(520, audioCtx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.23);
  } catch (e) {}
}

function playHookPreview(onComplete) {
  if (hookAnimId) cancelAnimationFrame(hookAnimId);
  const durationMs = Number(hookDuration.value) * 1000;
  const startTime = performance.now();

  if (uploadedMediaType === "video") {
    hiddenVideo.currentTime = 0;
    hiddenVideo.play().catch(() => {});
  }
  playWhooshSound();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    drawHookFrame(progress);

    if (progress < 1) {
      hookAnimId = requestAnimationFrame(step);
    } else {
      if (uploadedMediaType === "video") hiddenVideo.pause();
      if (onComplete) onComplete();
    }
  }
  hookAnimId = requestAnimationFrame(step);
}

generateBtn.addEventListener("click", () => {
  const rawTopic = topicInput.value;
  if (!rawTopic.trim()) {
    errorMsg.classList.remove("hidden");
    return;
  }
  errorMsg.classList.add("hidden");

  const status = getMonthlyProStatus();
  const creditsLeft = getCreditsLeftToday();
  updateUsageBadge();

  if (!status.active && (status.expired || creditsLeft <= 0)) {
    openProModal(status.expired);
    return;
  }

  if (!status.active) {
    setCreditsLeftToday(creditsLeft - 1);
    updateUsageBadge();
  }

  const titles = createTitles(rawTopic);
  const scored = titles
    .map((text) => ({ text, ...scoreTitle(text) }))
    .sort((a, b) => b.score - a.score);

  activeHeadline = scored[0].text;
  currentPostCode = generatePostTrackingCode(platformSelect.value);
  buildAutomaticCaption();
  buildSrtSubtitles(rawTopic);
  hookMetaLabel.textContent = `${hookDuration.value} Seconds • 540 × 960 px • Zero Watermark`;

  titlesList.innerHTML = "";
  scored.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "title-item" + (index === 0 ? " active" : "");
    const badgeClass = item.score >= 85 ? "score-high" : "score-mid";

    div.innerHTML = `
      <div class="title-top">
        <span class="title-text">${item.text}</span>
        <span class="score-pill ${badgeClass}">${item.score}/100</span>
      </div>
      <div class="title-reason">${item.reason}</div>
    `;

    div.addEventListener("click", () => {
      document.querySelectorAll(".title-item").forEach((el) => el.classList.remove("active"));
      div.classList.add("active");
      activeHeadline = item.text;
      renderThumbnail();
      buildAutomaticCaption();
      playHookPreview();
    });

    titlesList.appendChild(div);
  });

  resultsSection.classList.remove("hidden");
  renderThumbnail();
  playHookPreview();
});

previewHookBtn.addEventListener("click", () => playHookPreview());

downloadHookBtn.addEventListener("click", () => {
  hookStatus.textContent = "Rendering your clean 3–5s Hook Video... Please wait.";
  const stream = hookCanvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
  const chunks = [];

  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: "video/webm" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `hook-video-${hookDuration.value}s.webm`;
    a.click();
    hookStatus.textContent = "Hook Video downloaded (zero watermark)!";
  };

  recorder.start();
  playHookPreview(() => recorder.stop());
});

downloadThumbBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `thumbnail-${platformSelect.value}.png`;
  link.href = thumbCanvas.toDataURL("image/png");
  link.click();
});

downloadSrtBtn.addEventListener("click", () => {
  if (!srtOutput.value.trim()) return;
  const blob = new Blob([srtOutput.value], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "subtitles.srt";
  a.click();
});

copyCaptionBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(socialCaption.textContent);
  copyCaptionBtn.textContent = "Copied!";
  setTimeout(() => (copyCaptionBtn.textContent = "Copy All"), 1500);
});

copyEmailBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(ownerEmail.textContent);
  copyEmailBtn.textContent = "Copied!";
  setTimeout(() => (copyEmailBtn.textContent = "Copy Email"), 1500);
});

activateCodeBtn.addEventListener("click", () => {
  const entered = activationCodeInput.value.trim().toUpperCase();
  const burnedCodes = JSON.parse(localStorage.getItem("tchv_burned_codes") || "[]");
  codeStatusMsg.classList.remove("hidden");

  if (!SINGLE_USE_PRO_CODES.includes(entered)) {
    codeStatusMsg.style.color = "#dc2626";
    codeStatusMsg.textContent = "Invalid code. Send payment proof to aadityadhakal346@gmail.com to get a valid code.";
    return;
  }

  if (burnedCodes.includes(entered)) {
    codeStatusMsg.style.color = "#dc2626";
    codeStatusMsg.textContent = "This code has ALREADY been used and is expired. Pay NPR 1,000 for a new code.";
    return;
  }

  burnedCodes.push(entered);
  localStorage.setItem("tchv_burned_codes", JSON.stringify(burnedCodes));

  const newExpiry = Date.now() + THIRTY_DAYS_MS;
  localStorage.setItem("tchv_pro_expiry", String(newExpiry));

  updateUsageBadge();
  const status = getMonthlyProStatus();
  codeStatusMsg.style.color = "#166534";
  codeStatusMsg.textContent = `Code accepted & burned! Pro active for 30 days (until ${status.expiryDate}).`;
  activationCodeInput.value = "";

  setTimeout(() => {
    upgradeModal.classList.add("hidden");
    codeStatusMsg.classList.add("hidden");
  }, 1300);
});

closeModalBtn.addEventListener("click", () => {
  upgradeModal.classList.add("hidden");
});
