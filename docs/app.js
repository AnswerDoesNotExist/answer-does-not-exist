const TARGET_HEIGHT = 963400;
const REQUIRED_CONFIRMATIONS = 6;
const ADDRESS = "bc1qwkmmhuq2pdng8h8h34zf5k7p5g3p9ryv7zx9tm";
const API = "https://mempool.space/api";

const $ = (id) => document.getElementById(id);

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function drawGrid(chars) {
  const el = $("grid");
  el.innerHTML = "";
  for (const ch of chars) {
    const cell = document.createElement("span");
    cell.textContent = ch;
    el.appendChild(cell);
  }
  el.classList.remove("hidden");
}

async function updateChain() {
  const tip = Number(await (await fetch(`${API}/blocks/tip/height`, {cache:"no-store"})).text());
  $("tipHeight").textContent = tip.toLocaleString();
  const openAt = TARGET_HEIGHT + REQUIRED_CONFIRMATIONS;
  const left = Math.max(0, openAt - tip);
  $("blocksLeft").textContent = left.toLocaleString();

  if (tip < TARGET_HEIGHT) {
    $("chainStatus").textContent = "Seed not mined";
    return;
  }

  const hash = (await (await fetch(`${API}/block-height/${TARGET_HEIGHT}`, {cache:"no-store"})).text()).trim().toLowerCase();

  if (tip < openAt) {
    $("chainStatus").textContent = `Seed mined · ${tip - TARGET_HEIGHT + 1}/${REQUIRED_CONFIRMATIONS} conf`;
    $("seedTitle").textContent = "Seed mined; waiting for confirmations.";
    $("seedHash").textContent = hash;
    return;
  }

  $("chainStatus").textContent = "CHALLENGE LIVE";
  $("seedTitle").textContent = "The answer now exists.";
  $("seedHash").textContent = hash;

  const h1 = await sha256Hex(hash);
  const h2 = await sha256Hex(h1);
  const h3 = await sha256Hex(h2);
  let grid = (hash + h1 + h2 + h3).slice(0, 196);
  const odd = "13579bdf";
  const last = parseInt(grid[195], 16);
  grid = grid.slice(0, 195) + odd[last % 8];
  drawGrid(grid);
}

async function updateBounty() {
  const [addr, prices] = await Promise.all([
    fetch(`${API}/address/${ADDRESS}`, {cache:"no-store"}).then(r => r.json()),
    fetch(`${API}/v1/prices`, {cache:"no-store"}).then(r => r.json())
  ]);

  const confirmedSats = addr.chain_stats.funded_txo_sum - addr.chain_stats.spent_txo_sum;
  const mempoolSats = addr.mempool_stats.funded_txo_sum - addr.mempool_stats.spent_txo_sum;
  const sats = confirmedSats + mempoolSats;
  const btc = sats / 100000000;
  $("btcBalance").textContent = `${btc.toFixed(8)} BTC`;

  const usd = prices.USD ? btc * prices.USD : null;
  $("usdBalance").textContent = usd === null ? "≈ — USD" : `≈ $${usd.toLocaleString(undefined, {maximumFractionDigits: 2})} USD`;
}

$("copyAddress").addEventListener("click", async () => {
  await navigator.clipboard.writeText(ADDRESS);
  $("copyAddress").textContent = "Copied";
  setTimeout(() => $("copyAddress").textContent = "Copy address", 1400);
});

async function refresh() {
  try { await updateChain(); } catch (e) { console.error("chain", e); $("chainStatus").textContent = "API unavailable"; }
  try { await updateBounty(); } catch (e) { console.error("bounty", e); }
}

refresh();
setInterval(refresh, 60000);
