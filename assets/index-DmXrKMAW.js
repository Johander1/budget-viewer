(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={owner:`summaryViewer.owner`,repo:`summaryViewer.repo`,path:`summaryViewer.path`,token:`summaryViewer.token`,theme:`summaryViewer.theme`},t=`Johander`;function n(){let t=localStorage.getItem(e.owner)?.trim()??``,n=localStorage.getItem(e.repo)?.trim()??``,r=localStorage.getItem(e.path)?.trim()||`summary/latest.json`,i=localStorage.getItem(e.token)?.trim()??``;return!t||!n||!i?null:{owner:t,repo:n,path:r,token:i}}function r(t){localStorage.setItem(e.owner,t.owner.trim()),localStorage.setItem(e.repo,t.repo.trim()),localStorage.setItem(e.path,t.path.trim()||`summary/latest.json`),localStorage.setItem(e.token,t.token.trim())}function i(){return{owner:localStorage.getItem(e.owner)??``,repo:localStorage.getItem(e.repo)??``,path:localStorage.getItem(e.path)||`summary/latest.json`,token:localStorage.getItem(e.token)??``}}var a=e.theme,o=[{id:`light`,label:`Claro`,hint:`Fondo claro`},{id:`dark`,label:`Oscuro`,hint:`Fondo oscuro`},{id:`system`,label:`Sistema`,hint:`Sigue el dispositivo`},{id:`coffee`,label:`Café`,hint:`Cálido`}],s={light:`#0071e3`,dark:`#0b1220`,coffee:`#8b5e3c`};function c(e){return e===`light`||e===`dark`||e===`system`||e===`coffee`}function l(){let e=localStorage.getItem(a);return c(e)?e:`light`}function u(e){localStorage.setItem(a,e)}function d(e){return e===`system`?window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`:e}function f(e){let t=document.querySelector(`meta[name="theme-color"]`);t&&t.setAttribute(`content`,s[e]);let n=document.querySelector(`meta[name="apple-mobile-web-app-status-bar-style"]`);n&&n.setAttribute(`content`,e===`dark`?`black-translucent`:`default`)}function p(e){let t=d(e);return document.documentElement.setAttribute(`data-theme`,t),document.documentElement.style.colorScheme=t===`dark`?`dark`:`light`,f(t),t}var m=null;function h(){let e=l();return p(e),g(e),e}function g(e){let t=window.matchMedia(`(prefers-color-scheme: dark)`);m&&=(t.removeEventListener(`change`,m),null),e===`system`&&(m=()=>{l()===`system`&&p(`system`)},t.addEventListener(`change`,m))}function _(e){return u(e),p(e),g(e),e}function v(e){if(e===`coffee`)return _(`light`);let t=[`light`,`dark`,`system`];return _(t[(t.indexOf(e)+1)%t.length]??`light`)}var y=class extends Error{kind;constructor(e,t){super(t),this.name=`SummaryFetchError`,this.kind=e}};function b(e){return e.schemaVersion>=2&&`plan`in e&&!!e.plan}function x(e){return e.schemaVersion===3}function S(e){let t=e.path.split(`/`).map(e=>encodeURIComponent(e)).join(`/`);return`https://api.github.com/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/contents/${t}`}function C(e){let t=e.replace(/\n/g,``),n=atob(t),r=Uint8Array.from(n,e=>e.charCodeAt(0));return new TextDecoder(`utf-8`).decode(r)}function w(e){return typeof e==`number`&&Number.isFinite(e)}function T(e){if(!e||typeof e!=`object`)throw new y(`invalid`,`Falta plan (bolsillos).`);let t=e;if(t.mode!==`envelope`&&t.mode!==`tracking`)throw new y(`invalid`,`plan.mode inválido.`);if(!Array.isArray(t.groups))throw new y(`invalid`,`plan.groups inválido.`);return t}function ee(e){if(!e||typeof e!=`object`)throw new y(`invalid`,`El JSON no es un objeto.`);let n=e;if(n.schemaVersion!==1&&n.schemaVersion!==2&&n.schemaVersion!==3)throw new y(`invalid`,`schemaVersion no soportada: ${String(n.schemaVersion)}. Publica de nuevo desde el PC.`);if(typeof n.publishedAt!=`string`||!n.publishedAt)throw new y(`invalid`,`Falta publishedAt.`);if(typeof n.budgetName!=`string`)throw new y(`invalid`,`Falta budgetName.`);if(n.budgetName!==`Johander`)throw new y(`invalid`,`El resumen pertenece a "${n.budgetName}", no a ${t}. Publica de nuevo desde el PC con Johander abierto.`);if(typeof n.currency!=`string`)throw new y(`invalid`,`Falta currency.`);if(typeof n.month!=`string`)throw new y(`invalid`,`Falta month.`);if(!n.totals||typeof n.totals!=`object`)throw new y(`invalid`,`Falta totals.`);if(!Array.isArray(n.accounts))throw new y(`invalid`,`Falta accounts.`);if(n.schemaVersion===2||n.schemaVersion===3){let e=T(n.plan);if(!w(e.totalBudgeted)||!w(e.totalSpent)||!w(e.totalAvailable)||!w(e.totalIncome))throw new y(`invalid`,`Totales del plan incompletos.`);if(n.schemaVersion===3){if(!Array.isArray(n.recentTransactions)||!n.analysis||typeof n.analysis!=`object`)throw new y(`invalid`,`Faltan movimientos o análisis del resumen.`);let t=n.analysis;if(!t.spendingByCategory||!t.dailyFlow||!t.balanceTrend)throw new y(`invalid`,`Análisis incompleto.`);return{...n,plan:e}}return{...n,plan:e}}return n}async function E(e){let t;try{t=await fetch(S(e),{headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${e.token}`,"X-GitHub-Api-Version":`2022-11-28`}})}catch{throw new y(`network`,`No se pudo conectar con GitHub. Revisa la red e inténtalo de nuevo.`)}if(t.status===401||t.status===403)throw new y(`auth`,`Token inválido o sin permiso de lectura sobre el repositorio.`);if(t.status===404)throw new y(`not-found`,`No se encontró el archivo. Revisa owner, repo y path, o publica el resumen desde el PC.`);if(!t.ok)throw new y(`unknown`,`GitHub respondió ${t.status}.`);let n;try{n=await t.json()}catch{throw new y(`invalid`,`Respuesta de GitHub no es JSON.`)}if(n.encoding!==`base64`||typeof n.content!=`string`)throw new y(`invalid`,`La API no devolvió contenido base64 (¿es un archivo?).`);let r;try{r=C(n.content)}catch{throw new y(`invalid`,`No se pudo decodificar el contenido.`)}let i;try{i=JSON.parse(r)}catch{throw new y(`invalid`,`El archivo no es JSON válido.`)}return ee(i)}function D(e){let t=Math.round(e/100);return new Intl.NumberFormat(`es-CO`,{minimumFractionDigits:0,maximumFractionDigits:0}).format(t)}function O(e,t=Date.now(),n=24){let r=Date.parse(e);return Number.isNaN(r)?!1:t-r>n*60*60*1e3}function k(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(`es-CO`,{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`}).format(t)}function A(e){let t=/^(\d{4})-(\d{2})$/.exec(e);if(!t)return e;let n=Number(t[1]),r=Number(t[2])-1,i=new Date(n,r,1),a=new Intl.DateTimeFormat(`es-CO`,{month:`long`,year:`numeric`}).format(i);return a.charAt(0).toUpperCase()+a.slice(1)}function j(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function M(e){return e<0?`neg`:e>0?`pos`:`zero`}function N(e){return j(D(e))}function P(e){let t=new Date(`${e}T12:00:00`);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(`es-CO`,{day:`numeric`,month:`short`}).format(t)}function F(e){return`<svg viewBox="0 0 24 24" aria-hidden="true">${{overview:`<path d="M4 11.5 12 5l8 6.5V20h-5v-5H9v5H4Z"/>`,activity:`<path d="M5 7h14M5 12h14M5 17h9"/><circle cx="3" cy="7" r=".6"/><circle cx="3" cy="12" r=".6"/><circle cx="3" cy="17" r=".6"/>`,analysis:`<path d="M5 19V9m7 10V5m7 14v-7"/>`,accounts:`<path d="M4 8h16v11H4zM4 11h16M7 5h10"/>`}[e]}</svg>`}function I(e){return e===`dark`?`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15.5 3.5A8.5 8.5 0 1 0 20.5 14 7 7 0 0 1 15.5 3.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
    </svg>`:e===`system`?`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" stroke-width="2"/>
      <path d="M8 20h8M12 17v3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`:e===`coffee`?`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" stroke="currentColor" stroke-width="2"/>
      <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8 4.5c.5.8.5 1.7 0 2.5M11 4.5c.5.8.5 1.7 0 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>`:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/>
    <path d="M12 2v2.5M12 19.5V22M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2 12h2.5M19.5 12H22M4.2 19.8 6 18M18 6l1.8-1.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`}function L(e){return o.find(t=>t.id===e)?.label??`Tema`}function R(e){return`
    <div class="theme-field">
      <span>Apariencia</span>
      <div class="theme-picker" role="radiogroup" aria-label="Tema">
        ${o.map(t=>`
            <button
              type="button"
              class="theme-option ${e===t.id?`on`:``}"
              data-action="set-theme"
              data-theme-id="${t.id}"
              data-theme-preview="${t.id}"
              role="radio"
              aria-checked="${e===t.id?`true`:`false`}"
            >
              <span class="theme-swatch" aria-hidden="true"><i></i><i></i><i></i></span>
              <strong>${t.label}</strong>
              <small>${t.hint}</small>
            </button>`).join(``)}
      </div>
    </div>
  `}function z(e,t,n){if(e.length<2)return``;let r=Math.min(...e),i=Math.max(...e)-r||1,a=e.map((t,n)=>{let a=n/(e.length-1)*360,o=128-(t-r)/i*112-8;return`${a.toFixed(1)},${o.toFixed(1)}`}).join(` `),o=`0,128 ${a} 360,128`;return`
    <svg class="line-chart ${t}" viewBox="0 0 360 128" role="img" aria-label="${j(n)}" preserveAspectRatio="none">
      <polygon points="${o}" />
      <polyline points="${a}" />
    </svg>
  `}function B(e,t,n=l()){return`
    <section class="shell">
      <p class="eyebrow">Presupuesto</p>
      <h1>Configurar</h1>
      <p class="lede">Solo lectura. El PC publica el resumen a GitHub.</p>
      ${t?`<p class="note warn">${j(t)}</p>`:``}
      ${R(n)}
      <form id="settings-form" class="form" autocomplete="off">
        <label><span>Owner</span><input name="owner" required value="${j(e.owner??``)}" /></label>
        <label><span>Repo</span><input name="repo" required value="${j(e.repo??``)}" /></label>
        <label><span>Path</span><input name="path" value="${j(e.path||`summary/latest.json`)}" /></label>
        <label><span>PAT</span><input name="token" type="password" required value="${j(e.token??``)}" /></label>
        <button type="submit" class="btn">Guardar y cargar</button>
      </form>
      <button type="button" class="footer-link" data-action="back-from-settings">Volver</button>
    </section>
  `}function V(){return`
    <section class="shell">
      <p class="eyebrow">Presupuesto</p>
      <h1>Johander</h1>
      <p class="lede">Bolsillos y cuentas, aunque el PC esté apagado.</p>
      <button type="button" class="btn" data-action="open-settings">Empezar</button>
    </section>
  `}function H(){return`
    <section class="shell center">
      <div class="spinner" aria-hidden="true"></div>
      <p class="lede">Cargando…</p>
    </section>
  `}function U(e,t){return`
    <section class="shell">
      <p class="eyebrow">Presupuesto</p>
      <h1>${j(e===`auth`?`No autorizado`:e===`network`?`Sin conexión`:e===`not-found`?`Sin resumen`:`Error`)}</h1>
      <p class="note error">${j(t)}</p>
      <div class="row-actions">
        <button type="button" class="btn" data-action="retry">Reintentar</button>
        <button type="button" class="btn quiet" data-action="open-settings">Ajustes</button>
      </div>
    </section>
  `}function W(e){return`
    <div class="row">
      <span class="row-label">${j(e.name)}</span>
      <span class="row-value ${M(e.available)}">${N(e.available)}</span>
    </div>
  `}function G(e){return`
    <details class="block"${e.isIncome?``:` open`}>
      <summary>
        <span class="block-title">${j(e.name)}</span>
        <span class="block-total ${M(e.available)}">${N(e.available)}</span>
      </summary>
      <div class="block-rows">
        ${e.categories.map(W).join(``)}
      </div>
    </details>
  `}function K(e){if(!b(e))return`<p class="lede">Aún no hay bolsillos. Publica desde el PC.</p>`;let t=e.plan.groups.filter(e=>!e.isIncome),n=e.plan.groups.filter(e=>e.isIncome);return`
    <section class="hero">
      <div class="hero-top">
        <span class="hero-label">Disponible</span>
        <span class="hero-currency">COP</span>
      </div>
      <p class="hero-figure">${N(e.plan.totalAvailable)}</p>
      ${e.toAssign==null?``:`<p class="hero-meta">Para asignar <strong>${N(e.toAssign)}</strong></p>`}
    </section>

    ${t.length?`<section class="stack">
            <h2>Bolsillos</h2>
            <div class="stack-body">${t.map(G).join(``)}</div>
          </section>`:``}

    ${n.length?`<section class="stack">
            <h2>Ingresos</h2>
            <div class="stack-body">${n.map(G).join(``)}</div>
          </section>`:``}
  `}function q(e){let t=e.balances.working;return`
    <div class="row">
      <span class="row-label">${j(e.name)}</span>
      <span class="row-value ${M(t)}">${N(t)}</span>
    </div>
  `}function J(e){let t=e.accounts.filter(e=>!e.offbudget),n=e.accounts.filter(e=>e.offbudget);return`
    <section class="hero soft">
      <div class="hero-top">
        <span class="hero-label">En presupuesto</span>
        <span class="hero-currency">COP</span>
      </div>
      <p class="hero-figure ${M(e.totals.onBudget)}">${N(e.totals.onBudget)}</p>
    </section>

    ${t.length?`<section class="stack">
            <h2>Cuentas</h2>
            <div class="stack-body card">
              ${t.map(q).join(``)}
            </div>
          </section>`:``}

    ${n.length?`<section class="stack">
            <h2>Fuera de presupuesto</h2>
            <div class="stack-body card">
              ${n.map(q).join(``)}
            </div>
          </section>`:``}
  `}function Y(e){let t=e.payee||e.category||`Movimiento`,n=[e.account,e.category].filter(Boolean).join(` · `);return`
    <article class="transaction">
      <div class="transaction-date">${j(P(e.date))}</div>
      <div class="transaction-copy">
        <strong>${j(t)}</strong>
        <span>${j(n)}</span>
      </div>
      <span class="transaction-amount ${M(e.amount)}">${N(e.amount)}</span>
    </article>
  `}function X(e){if(!x(e))return`<section class="empty-panel"><strong>Aún no hay movimientos</strong><span>Publica el resumen actualizado desde el PC.</span></section>`;let t=e.recentTransactions;return`
    <section class="page-intro">
      <p class="eyebrow">Actividad</p>
      <h3>Últimos movimientos</h3>
      <p>${t.length} transacciones recientes</p>
    </section>
    <section class="transaction-list">
      ${t.length?t.map(Y).join(``):`<div class="empty-panel">No hay movimientos recientes.</div>`}
    </section>
  `}function Z(e){if(!x(e))return`<section class="empty-panel"><strong>Aún no hay análisis</strong><span>Publica el resumen actualizado desde el PC.</span></section>`;let{dailyFlow:t,balanceTrend:n,spendingByCategory:r}=e.analysis,i=t.series.reduce((e,t)=>e+t.income,0),a=t.series.reduce((e,t)=>e+t.expense,0),o=i-a,s=r.items.slice(0,6),c=Math.max(...s.map(e=>e.amount),1);return`
    <section class="page-intro">
      <p class="eyebrow">Análisis</p>
      <h3>Tu dinero, en perspectiva</h3>
      <p>Últimos 30 días · COP</p>
    </section>

    <section class="analytics-grid">
      <article class="metric-card">
        <span>Ingresos</span>
        <strong class="pos">${N(i)}</strong>
      </article>
      <article class="metric-card">
        <span>Gastos</span>
        <strong>${N(a)}</strong>
      </article>
    </section>

    <article class="chart-card chart-dark">
      <div class="chart-heading">
        <div><span>Flujo neto</span><strong class="${M(o)}">${o>=0?`+`:``}${N(o)}</strong></div>
        <span class="chart-period">30 días</span>
      </div>
      ${z(t.series.map(e=>e.net),`flow`,`Evolución del flujo neto`)}
    </article>

    <article class="chart-card">
      <div class="chart-heading">
        <div><span>Saldo en presupuesto</span><strong>${N(n.series.at(-1)?.balance??e.totals.onBudget)}</strong></div>
        <span class="chart-period">Tendencia</span>
      </div>
      ${z(n.series.map(e=>e.balance),`balance`,`Evolución del saldo`)}
    </article>

    <section class="stack">
      <h2>En qué se fue el dinero</h2>
      <div class="category-bars">
        ${s.length?s.map(e=>`
                    <div class="category-bar">
                      <div><strong>${j(e.name)}</strong><span>${N(e.amount)}</span></div>
                      <small>${j(e.groupName)}</small>
                      <i><b style="width:${Math.max(5,e.amount/c*100).toFixed(1)}%"></b></i>
                    </div>`).join(``):`<div class="empty-panel">No hay gastos este mes.</div>`}
      </div>
    </section>
  `}function Q(e){return`
    <nav class="bottom-nav" aria-label="Menú principal">
      ${[[`overview`,`Inicio`],[`activity`,`Movimientos`],[`analysis`,`Análisis`],[`accounts`,`Cuentas`]].map(([t,n])=>`
            <button type="button" class="${e===t?`on`:``}" data-action="tab-${t}" aria-current="${e===t?`page`:`false`}">
              ${F(t)}<span>${n}</span>
            </button>`).join(``)}
    </nav>
  `}function te(e,t){let n=O(e.publishedAt),r=l();return`
    <header class="masthead">
      <div>
        <p class="eyebrow">Presupuesto</p>
        <h1>${j(e.budgetName||`Johander`)}</h1>
        <p class="lede">${j(A(e.month))}</p>
      </div>
      <div class="masthead-actions">
        <button
          type="button"
          class="icon-btn"
          data-action="cycle-theme"
          aria-label="Cambiar tema (ahora ${L(r)})"
          title="Tema: ${L(r)}"
        >
          ${I(r)}
        </button>
        <button type="button" class="icon-btn" data-action="retry" aria-label="Actualizar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.6-6.3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            <path d="M21 4v6h-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </header>

    <p class="stamp ${n?`warn`:``}">
      ${n?`Puede estar desfasado · `:``}${j(k(e.publishedAt))}
    </p>

    <main>
      ${t===`overview`?K(e):t===`activity`?X(e):t===`analysis`?Z(e):J(e)}
    </main>

    <button type="button" class="footer-link" data-action="open-settings">Ajustes</button>
    ${Q(t)}
  `}function ne(e){let t=n()?{view:`loading`}:{view:`empty`},a=null;function o(e){e.view===`summary`&&(a=e),t=e,s()}function s(){switch(t.view){case`empty`:e.innerHTML=V();break;case`settings`:e.innerHTML=B(t.draft,t.message,l());break;case`loading`:e.innerHTML=H();break;case`error`:e.innerHTML=U(t.kind,t.message);break;case`summary`:e.innerHTML=te(t.data,t.tab);break}c()}function c(){e.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>{let r=e.dataset.action;if(r===`open-settings`)o({view:`settings`,draft:i()});else if(r===`back-from-settings`)a?o(a):n()?u(`overview`):o({view:`empty`});else if(r===`retry`)u(t.view===`summary`?t.tab:`overview`);else if(r===`cycle-theme`)v(l()),s();else if(r===`set-theme`){let t=e.dataset.themeId;(t===`light`||t===`dark`||t===`system`||t===`coffee`)&&(_(t),s())}else if(r?.startsWith(`tab-`)&&t.view===`summary`){let e=r.slice(4);[`overview`,`activity`,`analysis`,`accounts`].includes(e)&&o({...t,tab:e})}})});let c=e.querySelector(`#settings-form`);c?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(c),n={owner:String(t.get(`owner`)??``).trim(),repo:String(t.get(`repo`)??``).trim(),path:String(t.get(`path`)??``).trim()||`summary/latest.json`,token:String(t.get(`token`)??``).trim()};if(!n.owner||!n.repo||!n.token){o({view:`settings`,draft:n,message:`Owner, repo y PAT son obligatorios.`});return}r(n),u(`overview`)})}async function u(e=`overview`){let t=n();if(!t){o({view:`empty`});return}o({view:`loading`});try{o({view:`summary`,data:await E(t),tab:e})}catch(e){if(e instanceof y){o({view:`error`,kind:e.kind,message:e.message});return}o({view:`error`,kind:`unknown`,message:e instanceof Error?e.message:`Error desconocido.`})}}return s(),t.view===`loading`&&u(`overview`),{reload:()=>u(`overview`)}}h();var $=document.getElementById(`app`);if(!$)throw Error(`#app missing`);ne($);
//# sourceMappingURL=index-DmXrKMAW.js.map