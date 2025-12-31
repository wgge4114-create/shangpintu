import "./style.css";
import { catalog } from "./data.js";

const $ = (sel, root = document) => root.querySelector(sel);

function getParams() {
  const sp = new URLSearchParams(location.search);
  return {
    id: sp.get("id") || "",
    cat_id: sp.get("cat_id") ? Number(sp.get("cat_id")) : null
  };
}

function setParam(key, value) {
  const sp = new URLSearchParams(location.search);
  if (value === null || value === undefined || value === "") sp.delete(key);
  else sp.set(key, String(value));
  const next = `${location.pathname}?${sp.toString()}`;
  history.pushState({}, "", next);
}

function formatPrice(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return "";
  return `${num}元`;
}

function buildApp() {
  const root = document.createElement("div");
  root.className = "app";

  root.innerHTML = `
    <header class="header">
      <img class="header__img" src="${catalog.banner}" alt="banner" />
      <div class="header__title">
        <div class="sub">${catalog.eventTitle}</div>
        <h1>${catalog.heroTitle}</h1>
        <div class="sub">${catalog.heroSub}</div>
      </div>
    </header>

    <main class="main">
      <aside class="sidebar">
        <div class="sidebar__head">类目</div>
        <div class="catList" id="catList"></div>
      </aside>

      <section class="content">
        <div class="content__head">
          <div class="title" id="catTitle"></div>
          <div class="meta" id="meta"></div>
        </div>
        <div class="gridWrap">
          <div class="grid" id="grid"></div>
        </div>
      </section>
    </main>
  `;

  return root;
}

function sortProducts(list) {
  // pinned 的排前面，其余保持原顺序
  return [...list].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
}

function render(state) {
  const { catId } = state;

  const cat = catalog.categories.find(c => c.id === catId) || catalog.categories[0];
  const catListEl = $("#catList");
  const gridEl = $("#grid");
  const catTitle = $("#catTitle");
  const meta = $("#meta");

  catTitle.textContent = cat?.name || "全部";

  const products = sortProducts(catalog.products.filter(p => p.catId === cat.id));
  meta.textContent = `共 ${products.length} 个商品`;

  // 类目
  catListEl.innerHTML = "";
  for (const c of catalog.categories) {
    const btn = document.createElement("button");
    btn.className = "catBtn" + (c.id === cat.id ? " is-active" : "");
    btn.textContent = c.name;
    btn.addEventListener("click", () => {
      setParam("cat_id", c.id);
      state.catId = c.id;
      render(state);
      // 手机端横向 tabs：点中后滚到可见
      btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    });
    catListEl.appendChild(btn);
  }

  // 商品
  gridEl.innerHTML = "";
  for (const p of products) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card__img"><img src="${p.image}" alt="" loading="lazy" /></div>
      <div class="card__body">
        <div class="card__title">${p.title}</div>
        <div class="card__sub">${p.sub || ""}</div>
        <div class="card__price">${formatPrice(p.price)}</div>
      </div>
    `;
    gridEl.appendChild(card);
  }
}

function init() {
  const app = buildApp();
  $("#app").appendChild(app);

  const params = getParams();
  const defaultCat = catalog.categories[0]?.id ?? null;
  const state = { catId: params.cat_id || defaultCat };

  render(state);

  window.addEventListener("popstate", () => {
    const p = getParams();
    state.catId = p.cat_id || defaultCat;
    render(state);
  });
}

init();
