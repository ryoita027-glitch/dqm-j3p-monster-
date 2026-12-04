const TOTAL_ENTRIES = 719;
const FAMILY_NAMES = ["スライム系","ドラゴン系","魔獣系","自然系","悪魔系","ゾンビ系","物質系","ブレイク系","？？？系"];
const $ = (id) => document.getElementById(id);
const state = { monsters: [], query: "", family: "", rank: "", size: "" };

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function padNumber(value) { return String(value).padStart(3, "0"); }
function listMarkup(value, empty = "未確認") {
  if (Array.isArray(value)) return value.length ? `<ul>${value.map(item => `<li>${escapeHtml(typeof item === "string" ? item : item.name || JSON.stringify(item))}</li>`).join("")}</ul>` : `<p class="unknown">${empty}</p>`;
  if (typeof value === "string" && value.trim()) return `<p>${escapeHtml(value)}</p>`;
  return `<p class="unknown">${empty}</p>`;
}
function populateFilters() {
  FAMILY_NAMES.forEach(name => $("family-filter").add(new Option(name, name)));
  ["SS","S","A","B","C","D","E","F"].forEach(name => $("rank-filter").add(new Option(name, name)));
}
function card(monster) {
  const number = Number(monster.number);
  const image = monster.image
    ? `<img src="${escapeHtml(monster.image)}" alt="${escapeHtml(monster.name)}のゲーム内3Dモデル" loading="lazy">`
    : `<div class="image-pending"><b>◇</b>3D CAPTURE<br>AWAITING</div>`;
  const tags = [monster.family, monster.rank ? `ランク ${monster.rank}` : "", monster.size ? `${monster.size}サイズ` : ""].filter(Boolean);
  return `<button class="monster-card" type="button" data-number="${number}" aria-label="No.${padNumber(number)} ${escapeHtml(monster.name)} 詳細を開く">
    <span class="monster-visual">${image}</span>
    <span class="monster-info"><span class="monster-number">NO. ${padNumber(number)}</span>
      <span class="monster-name" title="${escapeHtml(monster.name)}">${escapeHtml(monster.name)}</span>
      <span class="monster-tags">${tags.map((tag, i) => `<span class="tag ${i===1?"rank":""}">${escapeHtml(tag)}</span>`).join("")}</span>
    </span></button>`;
}
function render() {
  const q = state.query.trim().toLocaleLowerCase("ja");
  const filtered = state.monsters.filter(monster => {
    const matchesQuery = !q || String(monster.number).includes(q) || String(monster.name ?? "").toLocaleLowerCase("ja").includes(q);
    return matchesQuery && (!state.family || monster.family === state.family) && (!state.rank || monster.rank === state.rank) && (!state.size || monster.size === state.size);
  });
  $("monster-grid").innerHTML = filtered.map(card).join("");
  $("visible-count").textContent = filtered.length.toLocaleString("ja-JP");
  $("empty-state").hidden = filtered.length !== 0;
  $("registered-count").textContent = state.monsters.length.toLocaleString("ja-JP");
  $("image-count").textContent = state.monsters.filter(m => m.image).length.toLocaleString("ja-JP");
  $("load-note").textContent = state.monsters.length
    ? `登録済み ${state.monsters.length} / ${TOTAL_ENTRIES} 件 · 未登録分はデータ確認後に追加`
    : "モンスター情報はまだ登録されていません。確認済みデータを順次追加します。";
}
function detailBlock(value, kind) {
  if (kind === "synthesis") {
    if (!value) return '<p class="unknown">未確認</p>';
    const parents = Array.isArray(value.parents) ? value.parents : [];
    return `${value.type ? `<p><b>配合区分：</b>${escapeHtml(value.type)}</p>` : ""}${listMarkup(parents, "親モンスター未確認")}${value.notes ? `<p>${escapeHtml(value.notes)}</p>` : ""}`;
  }
  if (kind === "traits") {
    if (!Array.isArray(value) || !value.length) return '<p class="unknown">未確認</p>';
    return `<ul>${value.map(item => `<li><b>${escapeHtml(item.name || "名称未確認")}</b>${item.cost != null ? `（コスト ${escapeHtml(item.cost)}）` : ""}${item.description ? `<br>${escapeHtml(item.description)}` : ""}</li>`).join("")}</ul>`;
  }
  if (kind === "skills") {
    if (!Array.isArray(value) || !value.length) return '<p class="unknown">未確認</p>';
    return `<ul>${value.map(item => `<li>${escapeHtml(typeof item === "string" ? item : item.name || "名称未確認")}${item.notes ? `：${escapeHtml(item.notes)}` : ""}</li>`).join("")}</ul>`;
  }
  if (kind === "acquisition") {
    if (!value) return '<p class="unknown">未確認</p>';
    return [ ["方法",value.method],["場所",value.locations],["条件",value.conditions] ].map(([label,items]) => `<p><b>${label}：</b>${Array.isArray(items)&&items.length ? items.map(escapeHtml).join("、") : "未確認"}</p>`).join("");
  }
  return listMarkup(value);
}
function openDetails(number) {
  const monster = state.monsters.find(item => Number(item.number) === number);
  if (!monster) return;
  $("dialog-number").textContent = `NO. ${padNumber(number)}`;
  $("dialog-name").textContent = monster.name || "名称未確認";
  $("dialog-tags").innerHTML = [monster.family,monster.rank ? `ランク ${monster.rank}` : "",monster.size ? `${monster.size}サイズ` : ""].filter(Boolean).map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join("");
  $("dialog-art").innerHTML = monster.image
    ? `<img src="${escapeHtml(monster.image)}" alt="${escapeHtml(monster.name)}のゲーム内3Dモデル">`
    : '<div class="image-pending"><b>◇</b>ゲーム内3D撮影画像<br>未登録</div>';
  $("dialog-synthesis").innerHTML = detailBlock(monster.synthesis,"synthesis");
  $("dialog-traits").innerHTML = detailBlock(monster.traits,"traits");
  $("dialog-skills").innerHTML = detailBlock(monster.skills,"skills");
  $("dialog-acquisition").innerHTML = detailBlock(monster.acquisition,"acquisition");
  $("dialog-source").textContent = monster.source ? `出典：${monster.source}` : "出典：未登録";
  $("monster-dialog").showModal();
}
function bindEvents() {
  $("search").addEventListener("input", e => { state.query = e.target.value; render(); });
  [["family-filter","family"],["rank-filter","rank"],["size-filter","size"]].forEach(([id,key]) => $(id).addEventListener("change", e => { state[key] = e.target.value; render(); }));
  $("monster-grid").addEventListener("click", e => {
    const button = e.target.closest("[data-number]");
    if (button) openDetails(Number(button.dataset.number));
  });
  $("monster-dialog").querySelector(".dialog-close").addEventListener("click", () => $("monster-dialog").close());
  $("monster-dialog").addEventListener("click", e => { if (e.target === $("monster-dialog")) $("monster-dialog").close(); });
}
async function init() {
  populateFilters();
  $("total-count").textContent = TOTAL_ENTRIES.toLocaleString("ja-JP");
  bindEvents();
  try {
    const response = await fetch("./data/monsters.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    state.monsters = Array.isArray(data.monsters) ? data.monsters : [];
    state.monsters.sort((a,b) => Number(a.number)-Number(b.number));
  } catch (error) {
    $("load-note").textContent = "図鑑データを読み込めませんでした。ページを再読み込みしてください。";
    console.error(error);
  }
  render();
}
init();