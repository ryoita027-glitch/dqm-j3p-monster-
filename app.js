const TOTAL_ENTRIES = 719;
const FAMILY_NAMES = ["スライム系","ドラゴン系","魔獣系","自然系","悪魔系","ゾンビ系","物質系","ブレイク系","？？？系"];
const $ = (id) => document.getElementById(id);
const state = { monsters: [], query: "", family: "", rank: "", size: "" };

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function padNumber(value) { return String(value).padStart(3, "0"); }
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
  return `<article class="monster-card" tabindex="0" aria-label="No.${padNumber(number)} ${escapeHtml(monster.name)}">
    <div class="monster-visual">${image}</div>
    <div class="monster-info"><div class="monster-number">NO. ${padNumber(number)}</div>
      <div class="monster-name" title="${escapeHtml(monster.name)}">${escapeHtml(monster.name)}</div>
      <div class="monster-tags">${tags.map((tag, i) => `<span class="tag ${i===1?"rank":""}">${escapeHtml(tag)}</span>`).join("")}</div>
    </div></article>`;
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
async function init() {
  populateFilters();
  $("total-count").textContent = TOTAL_ENTRIES.toLocaleString("ja-JP");
  $("search").addEventListener("input", e => { state.query = e.target.value; render(); });
  [["family-filter","family"],["rank-filter","rank"],["size-filter","size"]].forEach(([id,key]) => $(id).addEventListener("change", e => { state[key] = e.target.value; render(); }));
  try {
    const response = await fetch("data/monsters.json");
    if (!response.ok) throw new Error("monster data unavailable");
    const data = await response.json();
    state.monsters = Array.isArray(data.monsters) ? data.monsters : [];
    state.monsters.sort((a,b) => Number(a.number)-Number(b.number));
  } catch (error) {
    $("load-note").textContent = "データファイルを読み込めませんでした。";
  }
  render();
}
init();