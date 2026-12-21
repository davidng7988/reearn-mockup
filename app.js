const ILLUSTRATIONS = {
  voucher: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="20" width="64" height="40" rx="8" fill="#EEF2FF" stroke="#4F46E5" stroke-width="2.5"/>
    <circle cx="8" cy="40" r="6" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.5"/>
    <circle cx="72" cy="40" r="6" fill="#FFFFFF" stroke="#4F46E5" stroke-width="2.5"/>
    <circle cx="40" cy="40" r="12" fill="#4F46E5"/>
    <text x="40" y="45" text-anchor="middle" fill="#FFFFFF" font-size="14" font-weight="700" font-family="Inter, sans-serif">$</text>
  </svg>`,
  discount: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 18H42L64 40L40 64L18 42V18Z" fill="#ECFDF5" stroke="#059669" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="28" cy="28" r="4" fill="#059669"/>
    <text x="41" y="47" text-anchor="middle" fill="#059669" font-size="16" font-weight="800" font-family="Inter, sans-serif">%</text>
  </svg>`,
  tumbler: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="26" y="12" width="28" height="8" rx="3" fill="#0F172A"/>
    <path d="M27 20H53L49 66C48.8 68.2 47 70 44.8 70H35.2C33 70 31.2 68.2 31 66L27 20Z" fill="#E0E7FF" stroke="#4F46E5" stroke-width="2.5"/>
    <rect x="30" y="34" width="20" height="14" rx="4" fill="#4F46E5"/>
    <path d="M36 41L39 44L45 38" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  giftbox: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="30" width="52" height="36" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
    <rect x="10" y="22" width="60" height="10" rx="4" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
    <rect x="36" y="22" width="8" height="44" fill="#F59E0B"/>
    <path d="M40 22C34 12 24 12 24 18C24 22 33 22 40 22Z" fill="#F59E0B"/>
    <path d="M40 22C46 12 56 12 56 18C56 22 47 22 40 22Z" fill="#F59E0B"/>
  </svg>`,
};

function getRewardMediaHtml(reward) {
  const fallback =
    reward.illustration && ILLUSTRATIONS[reward.illustration]
      ? ILLUSTRATIONS[reward.illustration]
      : reward.type === "Free Item"
      ? ILLUSTRATIONS.giftbox
      : reward.type === "Discount"
      ? ILLUSTRATIONS.discount
      : ILLUSTRATIONS.voucher;

  if (reward.imageUrl) {
    const cls = reward.imageFit === "contain" ? ` class="reward-contain"` : "";
    return `<img src="${reward.imageUrl}" alt="${reward.title}"${cls} onerror="this.parentElement.innerHTML=decodeURIComponent('${encodeURIComponent(fallback)}')" />`;
  }
  return fallback;
}

const state = {
  currentCustomerEmail: "sarah.johnson@example.com",
  pendingPoints: 300,
  redeemedTotalCount: 418,
  selectedRewardId: null,
  adjustCustomerEmail: null,
  rewards: [
    {
      id: 1,
      title: "$10 Cash Voucher",
      type: "Cash Voucher",
      illustration: "voucher",
      imageUrl: "assets/cash-voucher-10.svg",
      imageFit: "contain",
      description: "Instant $10 voucher code usable on your next order.",
      cost: 1000,
      stock: "Unlimited",
      active: true,
    },
    {
      id: 2,
      title: "15% Off Next Order",
      type: "Discount",
      illustration: "discount",
      imageUrl: "assets/discount-15.jpg",
      imageFit: "contain",
      description: "Save 15% sitewide on your next purchase.",
      cost: 750,
      stock: "Unlimited",
      active: true,
    },
    {
      id: 3,
      title: "Free Signature Tumbler",
      type: "Free Item",
      illustration: "tumbler",
      imageUrl: "assets/tumbler-ticket.svg",
      imageFit: "contain",
      description: "Insulated stainless steel tumbler shipped free to your door.",
      cost: 1800,
      stock: 42,
      active: true,
    },
    {
      id: 4,
      title: "$25 Store Credit",
      type: "Cash Voucher",
      illustration: "voucher",
      imageUrl: "assets/store-credit-25.svg",
      imageFit: "contain",
      description: "High-value $25 cash voucher for loyal repeat buyers.",
      cost: 2200,
      stock: "Unlimited",
      active: true,
    },
    {
      id: 5,
      title: "Free Mystery Gift Box",
      type: "Free Item",
      illustration: "giftbox",
      imageUrl: "assets/free-gift.jpg",
      imageFit: "contain",
      description: "Curated bundle of our best-selling items ($45+ value).",
      cost: 3000,
      stock: 15,
      active: true,
    },
    {
      id: 6,
      title: "Free Shipping Voucher",
      type: "Cash Voucher",
      illustration: "voucher",
      imageUrl: "assets/free-shipping.jpg",
      imageFit: "contain",
      description: "Complimentary standard shipping on your next order.",
      cost: 500,
      stock: "Unlimited",
      active: true,
    },
  ],
  orders: [
    { id: "#SHP-88412", channel: "Shopify Store", date: "Dec 12, 2026", total: "$30.00", points: "+300 pts", status: "Pending Window" },
    { id: "#ECM-55210", channel: "Marketplace Channel A", date: "Nov 28, 2026", total: "$85.00", points: "+850 pts", status: "Credited" },
    { id: "#SHP-87901", channel: "Shopify Store", date: "Nov 14, 2026", total: "$120.00", points: "+1,200 pts", status: "Credited" },
    { id: "#ECM-54002", channel: "Marketplace Channel B", date: "Oct 30, 2026", total: "$40.00", points: "+400 pts", status: "Credited" },
    { id: "#SHP-87110", channel: "Shopify Store", date: "Oct 10, 2026", total: "$50.00", points: "0 pts (Refunded)", status: "Adjusted" },
  ],
  customers: [
    { email: "sarah.johnson@example.com", name: "Sarah Johnson", orders: 5, twoFA: true, points: 2450 },
    { email: "mike.chen@example.com", name: "Mike Chen", orders: 8, twoFA: true, points: 4120 },
    { email: "emily.davis@example.com", name: "Emily Davis", orders: 3, twoFA: true, points: 980 },
    { email: "alex.rodriguez@example.com", name: "Alex Rodriguez", orders: 6, twoFA: false, points: 1750 },
  ],
  redemptions: [
    {
      id: 101,
      date: "Dec 14, 2026",
      email: "mike.chen@example.com",
      reward: "Free Signature Tumbler",
      type: "Free Item",
      points: 1800,
      details: "120 Market St, San Francisco, CA 94105",
      status: "Pending Approval",
    },
    {
      id: 102,
      date: "Dec 02, 2026",
      email: "sarah.johnson@example.com",
      reward: "$10 Cash Voucher",
      type: "Cash Voucher",
      points: 1000,
      details: "Code: REEARN-10-XK92",
      status: "Issued",
    },
  ],
};

function getCurrentCustomer() {
  return state.customers.find((c) => c.email === state.currentCustomerEmail);
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function switchView(view) {
  document.querySelectorAll(".view-container").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".switch-btn").forEach((el) => el.classList.remove("active"));
  document.getElementById(`${view}-view`).classList.add("active");
  document.querySelector(`.switch-btn[data-view="${view}"]`).classList.add("active");
}

function switchCustomerTab(tab) {
  document.querySelectorAll(".ctab-panel").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".sub-tab").forEach((el) => el.classList.remove("active"));
  document.getElementById(`ctab-${tab}`).classList.add("active");
  document.querySelector(`.sub-tab[data-ctab="${tab}"]`).classList.add("active");
}

function switchAdminTab(tab) {
  document.querySelectorAll(".atab-panel").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".admin-nav-btn").forEach((el) => el.classList.remove("active"));
  document.getElementById(`atab-${tab}`).classList.add("active");
  document.querySelector(`.admin-nav-btn[data-atab="${tab}"]`).classList.add("active");
}

function openModal(id) {
  document.getElementById(id).hidden = false;
}

function closeModal(id) {
  document.getElementById(id).hidden = true;
}

function open2FAModal() {
  openModal("twofa-modal");
}

function verify2FADemo() {
  closeModal("twofa-modal");
  showToast("2FA verified! Account secured via email unique key.");
}

function renderCustomerPortal() {
  const customer = getCurrentCustomer();
  const pts = customer ? customer.points : 0;
  document.getElementById("cust-available-pts").textContent = pts.toLocaleString();
  document.getElementById("cust-pending-pts").textContent = `${state.pendingPoints} pts`;

  const pct = Math.min(100, Math.round((pts / 3000) * 100));
  document.getElementById("cust-progress-pct").textContent = `${pct}%`;
  document.getElementById("cust-progress-fill").style.width = `${pct}%`;

  const grid = document.getElementById("customer-rewards-grid");
  grid.innerHTML = state.rewards
    .filter((r) => r.active)
    .map((r) => {
      const canRedeem = pts >= r.cost;
      return `
        <div class="reward-card">
          <div>
            <div class="reward-media">${getRewardMediaHtml(r)}</div>
            <span class="reward-type">${r.type}</span>
            <h3>${r.title}</h3>
            <p>${r.description}</p>
          </div>
          <div class="reward-foot">
            <span class="reward-cost">${r.cost.toLocaleString()} pts</span>
            <button class="btn btn-primary btn-sm" ${canRedeem ? "" : "disabled"} onclick="openRedeemModal(${r.id})">
              ${canRedeem ? "Redeem" : "Need More Pts"}
            </button>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("customer-orders-tbody").innerHTML = state.orders
    .map((o) => {
      const tagClass =
        o.status === "Credited" ? "status-green" : o.status === "Pending Window" ? "status-amber" : "status-red";
      return `
        <tr>
          <td><strong>${o.id}</strong></td>
          <td>${o.channel}</td>
          <td>${o.date}</td>
          <td>${o.total}</td>
          <td><strong>${o.points}</strong></td>
          <td><span class="status-tag ${tagClass}">${o.status}</span></td>
        </tr>
      `;
    })
    .join("");

  const myRedemptions = state.redemptions.filter((r) => r.email === state.currentCustomerEmail);
  document.getElementById("customer-redemptions-tbody").innerHTML = myRedemptions
    .map((r) => {
      const tagClass = r.status === "Pending Approval" ? "status-amber" : "status-green";
      return `
        <tr>
          <td>${r.date}</td>
          <td><strong>${r.reward}</strong></td>
          <td>${r.points.toLocaleString()} pts</td>
          <td>${r.details}</td>
          <td><span class="status-tag ${tagClass}">${r.status}</span></td>
        </tr>
      `;
    })
    .join("");
}

function openRedeemModal(rewardId) {
  const reward = state.rewards.find((r) => r.id === rewardId);
  if (!reward) return;
  state.selectedRewardId = rewardId;
  document.getElementById("redeem-modal-title").textContent = `Redeem: ${reward.title}`;
  document.getElementById("redeem-modal-media").innerHTML = getRewardMediaHtml(reward);
  document.getElementById("redeem-modal-desc").textContent = `Use ${reward.cost.toLocaleString()} points to claim "${reward.title}".`;
  document.getElementById("redeem-shipping-wrap").hidden = reward.type !== "Free Item";
  openModal("redeem-modal");
}

function confirmRedeem() {
  const reward = state.rewards.find((r) => r.id === state.selectedRewardId);
  const customer = getCurrentCustomer();
  if (!reward || !customer || customer.points < reward.cost) return;

  customer.points -= reward.cost;
  state.redeemedTotalCount += 1;

  const isPhysical = reward.type === "Free Item";
  const code = `REEARN-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  const address = document.getElementById("redeem-address").value.trim() || "US Shipping Address";

  state.redemptions.unshift({
    id: Date.now(),
    date: "Dec 16, 2026",
    email: customer.email,
    reward: reward.title,
    type: reward.type,
    points: reward.cost,
    details: isPhysical ? address : `Code: ${code}`,
    status: isPhysical ? "Pending Approval" : "Issued",
  });

  closeModal("redeem-modal");
  renderAll();
  showToast(isPhysical ? "Gift redemption submitted for fulfillment!" : `Voucher issued! Code: ${code}`);
}

function renderAdminCustomers() {
  const query = (document.getElementById("customer-search").value || "").toLowerCase();
  const rows = state.customers.filter(
    (c) => c.email.toLowerCase().includes(query) || c.name.toLowerCase().includes(query)
  );
  document.getElementById("admin-customers-tbody").innerHTML = rows
    .map(
      (c) => `
      <tr>
        <td><strong>${c.email}</strong></td>
        <td>${c.name}</td>
        <td>${c.orders}</td>
        <td><span class="status-tag ${c.twoFA ? "status-green" : "status-amber"}">${c.twoFA ? "2FA Active" : "Email Only"}</span></td>
        <td><strong>${c.points.toLocaleString()} pts</strong></td>
        <td><button class="btn btn-outline btn-sm" onclick="openAdjustModal('${c.email}')">Adjust Points</button></td>
      </tr>
    `
    )
    .join("");
}

function openAdjustModal(email) {
  state.adjustCustomerEmail = email;
  document.getElementById("adjust-customer-email").textContent = email;
  openModal("adjust-modal");
}

function confirmAdjustPoints() {
  const delta = parseInt(document.getElementById("adjust-amount").value, 10);
  const customer = state.customers.find((c) => c.email === state.adjustCustomerEmail);
  if (!customer || Number.isNaN(delta)) return;
  customer.points = Math.max(0, customer.points + delta);
  closeModal("adjust-modal");
  renderAll();
  showToast(`Updated ${customer.email} by ${delta >= 0 ? "+" : ""}${delta} pts.`);
}

function renderAdminCatalog() {
  document.getElementById("admin-catalog-tbody").innerHTML = state.rewards
    .map(
      (r) => `
      <tr>
        <td>
          <div class="reward-title-cell">
            <div class="reward-thumb">${getRewardMediaHtml(r)}</div>
            <strong>${r.title}</strong>
          </div>
        </td>
        <td>${r.type}</td>
        <td>${r.cost.toLocaleString()} pts</td>
        <td>${r.stock}</td>
        <td><span class="status-tag ${r.active ? "status-green" : "status-amber"}">${r.active ? "Active" : "Paused"}</span></td>
        <td><button class="btn btn-outline btn-sm" onclick="toggleReward(${r.id})">${r.active ? "Pause" : "Activate"}</button></td>
      </tr>
    `
    )
    .join("");
}

function toggleReward(id) {
  const reward = state.rewards.find((r) => r.id === id);
  if (!reward) return;
  reward.active = !reward.active;
  renderAll();
  showToast(`${reward.title} is now ${reward.active ? "Active" : "Paused"}.`);
}

function openAddRewardModal() {
  document.getElementById("new-reward-title").value = "";
  document.getElementById("new-reward-image").value = "";
  openModal("add-reward-modal");
}

function confirmAddReward() {
  const title = document.getElementById("new-reward-title").value.trim();
  const type = document.getElementById("new-reward-type").value;
  const cost = parseInt(document.getElementById("new-reward-cost").value, 10);
  const imageUrl = document.getElementById("new-reward-image").value.trim();
  if (!title || Number.isNaN(cost) || cost <= 0) return;

  state.rewards.push({
    id: Date.now(),
    title,
    type,
    illustration: type === "Free Item" ? "giftbox" : type === "Discount" ? "discount" : "voucher",
    imageUrl,
    description: `Custom ${type.toLowerCase()} configured in Admin Console.`,
    cost,
    stock: type === "Free Item" ? 25 : "Unlimited",
    active: true,
  });
  closeModal("add-reward-modal");
  renderAll();
  showToast(`Added "${title}" to rewards catalog.`);
}

function renderAdminFulfillment() {
  const pendingCount = state.redemptions.filter((r) => r.status === "Pending Approval").length;
  document.getElementById("pending-count-badge").textContent = pendingCount;
  document.getElementById("admin-redeemed-count").textContent = state.redeemedTotalCount;

  document.getElementById("admin-fulfillment-tbody").innerHTML = state.redemptions
    .map((r) => {
      const isPending = r.status === "Pending Approval";
      return `
        <tr>
          <td>${r.date}</td>
          <td>${r.email}</td>
          <td><strong>${r.reward}</strong></td>
          <td>${r.details}</td>
          <td><span class="status-tag ${isPending ? "status-amber" : "status-green"}">${r.status}</span></td>
          <td>
            ${
              isPending
                ? `<button class="btn btn-primary btn-sm" onclick="approveRedemption(${r.id})">Approve &amp; Ship</button>`
                : `<span class="muted-sm">Completed</span>`
            }
          </td>
        </tr>
      `;
    })
    .join("");
}

function approveRedemption(id) {
  const item = state.redemptions.find((r) => r.id === id);
  if (!item) return;
  item.status = "Shipped (USPS #9400111899)";
  renderAll();
  showToast(`Approved "${item.reward}" and updated tracking!`);
}

function simulateSync() {
  showToast("Synced latest orders from Shopify & connected channels!");
}

function saveSettings() {
  const pts = document.getElementById("setting-pts-per-dollar").value;
  const days = document.getElementById("setting-hold-days").value;
  showToast(`Saved rules: ${pts} pts/$1, ${days}-day return hold, 2FA enabled.`);
}

function renderAll() {
  renderCustomerPortal();
  renderAdminCustomers();
  renderAdminCatalog();
  renderAdminFulfillment();
}

renderAll();


// ===== Subtle Holiday Snowfall Canvas Engine =====
(function initSnowfall() {
  const canvas = document.getElementById("snowCanvas");
  const toggleBtn = document.getElementById("holidayFxBtn");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let holidayFx = true;
  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    const count = Math.min(75, Math.max(28, Math.floor(width / 22)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 1.1,
      drift: (Math.random() - 0.5) * 0.6,
      alpha: 0.35 + Math.random() * 0.5,
      tint: Math.random() > 0.75 ? "#66bed7" : "#dce8df",
    }));
  }

  function step() {
    if (!holidayFx) return;
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += f.speedY;
      f.x += f.drift + Math.sin(f.y * 0.015) * 0.25;
      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 6) f.x = -6;
      if (f.x < -6) f.x = width + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = f.tint;
      ctx.globalAlpha = f.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(step);
  }

  resize();
  window.addEventListener("resize", resize);
  step();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      holidayFx = !holidayFx;
      document.body.classList.toggle("holiday-off", !holidayFx);
      toggleBtn.textContent = holidayFx ? "❄️ Holiday FX: On" : "❄️ Holiday FX: Off";
      if (holidayFx) {
        step();
      } else {
        cancelAnimationFrame(rafId);
        ctx.clearRect(0, 0, width, height);
      }
      showToast(holidayFx ? "Holiday effects enabled 🎄" : "Holiday effects paused");
    });
  }
})();
