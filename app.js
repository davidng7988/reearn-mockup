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
      description: "Instant $10 voucher code usable on your next order.",
      cost: 1000,
      stock: "Unlimited",
      active: true,
    },
    {
      id: 2,
      title: "15% Off Next Order",
      type: "Discount",
      description: "Save 15% sitewide on your next purchase.",
      cost: 750,
      stock: "Unlimited",
      active: true,
    },
    {
      id: 3,
      title: "Free Signature Tumbler",
      type: "Free Item",
      description: "Insulated stainless steel tumbler shipped free to your door.",
      cost: 1800,
      stock: 42,
      active: true,
    },
    {
      id: 4,
      title: "$25 Store Credit",
      type: "Cash Voucher",
      description: "High-value $25 cash voucher for loyal repeat buyers.",
      cost: 2200,
      stock: "Unlimited",
      active: true,
    },
    {
      id: 5,
      title: "Free Mystery Gift Box",
      type: "Free Item",
      description: "Curated bundle of our best-selling items ($45+ value).",
      cost: 3000,
      stock: 15,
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
        <td><strong>${r.title}</strong></td>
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
  openModal("add-reward-modal");
}

function confirmAddReward() {
  const title = document.getElementById("new-reward-title").value.trim();
  const type = document.getElementById("new-reward-type").value;
  const cost = parseInt(document.getElementById("new-reward-cost").value, 10);
  if (!title || Number.isNaN(cost) || cost <= 0) return;

  state.rewards.push({
    id: Date.now(),
    title,
    type,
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
