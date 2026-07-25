(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={owner:`summaryViewer.owner`,repo:`summaryViewer.repo`,path:`summaryViewer.path`,token:`summaryViewer.token`},t=`summary/latest.json`,n=`Johander`;function r(){let t=localStorage.getItem(e.owner)?.trim()??``,n=localStorage.getItem(e.repo)?.trim()??``,r=localStorage.getItem(e.path)?.trim()||`summary/latest.json`,i=localStorage.getItem(e.token)?.trim()??``;return!t||!n||!i?null:{owner:t,repo:n,path:r,token:i}}function i(t){localStorage.setItem(e.owner,t.owner.trim()),localStorage.setItem(e.repo,t.repo.trim()),localStorage.setItem(e.path,t.path.trim()||`summary/latest.json`),localStorage.setItem(e.token,t.token.trim())}function a(){for(let t of Object.values(e))localStorage.removeItem(t)}function o(){return{owner:localStorage.getItem(e.owner)??``,repo:localStorage.getItem(e.repo)??``,path:localStorage.getItem(e.path)||`summary/latest.json`,token:localStorage.getItem(e.token)??``}}var s=class extends Error{kind;constructor(e,t){super(t),this.name=`SummaryFetchError`,this.kind=e}};function c(e){return e.schemaVersion===2&&!!e.plan}function l(e){let t=e.path.split(`/`).map(e=>encodeURIComponent(e)).join(`/`);return`https://api.github.com/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/contents/${t}`}function u(e){let t=e.replace(/\n/g,``),n=atob(t),r=Uint8Array.from(n,e=>e.charCodeAt(0));return new TextDecoder(`utf-8`).decode(r)}function d(e){return typeof e==`number`&&Number.isFinite(e)}function f(e){if(!e||typeof e!=`object`)throw new s(`invalid`,`Falta plan (bolsillos).`);let t=e;if(t.mode!==`envelope`&&t.mode!==`tracking`)throw new s(`invalid`,`plan.mode inválido.`);if(!Array.isArray(t.groups))throw new s(`invalid`,`plan.groups inválido.`);return t}function p(e){if(!e||typeof e!=`object`)throw new s(`invalid`,`El JSON no es un objeto.`);let t=e;if(t.schemaVersion!==1&&t.schemaVersion!==2)throw new s(`invalid`,`schemaVersion no soportada: ${String(t.schemaVersion)}. Publica de nuevo desde el PC.`);if(typeof t.publishedAt!=`string`||!t.publishedAt)throw new s(`invalid`,`Falta publishedAt.`);if(typeof t.budgetName!=`string`)throw new s(`invalid`,`Falta budgetName.`);if(t.budgetName!==`Johander`)throw new s(`invalid`,`El resumen pertenece a "${t.budgetName}", no a ${n}. Publica de nuevo desde el PC con Johander abierto.`);if(typeof t.currency!=`string`)throw new s(`invalid`,`Falta currency.`);if(typeof t.month!=`string`)throw new s(`invalid`,`Falta month.`);if(!t.totals||typeof t.totals!=`object`)throw new s(`invalid`,`Falta totals.`);if(!Array.isArray(t.accounts))throw new s(`invalid`,`Falta accounts.`);if(t.schemaVersion===2){let e=f(t.plan);if(!d(e.totalBudgeted)||!d(e.totalSpent)||!d(e.totalAvailable)||!d(e.totalIncome))throw new s(`invalid`,`Totales del plan incompletos.`);return{...t,plan:e}}return t}async function m(e){let t;try{t=await fetch(l(e),{headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${e.token}`,"X-GitHub-Api-Version":`2022-11-28`}})}catch{throw new s(`network`,`No se pudo conectar con GitHub. Revisa la red e inténtalo de nuevo.`)}if(t.status===401||t.status===403)throw new s(`auth`,`Token inválido o sin permiso de lectura sobre el repositorio.`);if(t.status===404)throw new s(`not-found`,`No se encontró el archivo. Revisa owner, repo y path, o publica el resumen desde el PC.`);if(!t.ok)throw new s(`unknown`,`GitHub respondió ${t.status}.`);let n;try{n=await t.json()}catch{throw new s(`invalid`,`Respuesta de GitHub no es JSON.`)}if(n.encoding!==`base64`||typeof n.content!=`string`)throw new s(`invalid`,`La API no devolvió contenido base64 (¿es un archivo?).`);let r;try{r=u(n.content)}catch{throw new s(`invalid`,`No se pudo decodificar el contenido.`)}let i;try{i=JSON.parse(r)}catch{throw new s(`invalid`,`El archivo no es JSON válido.`)}return p(i)}var h={COP:2,USD:2,EUR:2,MXN:2,CLP:2,ARS:2,JPY:0,KRW:0};function g(e){return h[e.toUpperCase()]??2}function _(e,t=`COP`){let n=t.toUpperCase()||`COP`,r=g(n),i=e/10**r,a=new Intl.NumberFormat(`es-CO`,{minimumFractionDigits:r,maximumFractionDigits:r}).format(i);return n===`COP`?`Col$ ${a}`:`${n} ${a}`}function v(e,t=Date.now(),n=24){let r=Date.parse(e);return Number.isNaN(r)?!1:t-r>n*60*60*1e3}function y(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(`es-CO`,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function b(e){let t=/^(\d{4})-(\d{2})$/.exec(e);if(!t)return e;let n=Number(t[1]),r=Number(t[2])-1,i=new Date(n,r,1);return new Intl.DateTimeFormat(`es-CO`,{month:`long`,year:`numeric`}).format(i)}function x(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function S(e){return e<0?`amount negative`:e>0?`amount positive`:`amount`}function C(e,t){return t?e:e<=0?Math.abs(e):e}function w(e){switch(e){case`checking`:case`cash`:return`Efectivo / cuenta`;case`credit`:case`creditcard`:return`Tarjeta`;case`savings`:return`Ahorro`;case`investment`:return`Inversión`;case`loan`:return`Préstamo`;default:return e?.trim()||`Cuenta`}}function T(e,n){return`
    <section class="panel settings-panel">
      <p class="brand-mark">Presupuesto</p>
      <h1>Configurar visor</h1>
      <p class="muted">
        Solo lectura. Los datos salen del repo privado donde el PC publica el resumen.
      </p>
      ${n?`<p class="banner warn" role="status">${x(n)}</p>`:``}
      <form id="settings-form" class="form" autocomplete="off">
        <label>
          Owner
          <input name="owner" required placeholder="Johander1" value="${x(e.owner??``)}" />
        </label>
        <label>
          Repo
          <input name="repo" required placeholder="budget-summary" value="${x(e.repo??``)}" />
        </label>
        <label>
          Path
          <input name="path" placeholder="${t}" value="${x(e.path||`summary/latest.json`)}" />
        </label>
        <label>
          PAT (solo lectura)
          <input name="token" type="password" required placeholder="github_pat_…" value="${x(e.token??``)}" />
        </label>
        <button type="submit" class="btn primary">Guardar y cargar</button>
      </form>
    </section>
  `}function E(){return`
    <section class="panel empty-panel">
      <p class="brand-mark">Presupuesto</p>
      <h1>Saldos</h1>
      <p class="muted">Consulta bolsillos y cuentas aunque el PC esté apagado.</p>
      <button type="button" class="btn primary" data-action="open-settings">Configurar</button>
    </section>
  `}function D(){return`
    <section class="panel loading-panel" aria-busy="true">
      <div class="spinner" aria-hidden="true"></div>
      <p>Cargando Johander…</p>
    </section>
  `}function O(e,t){return`
    <section class="panel error-panel">
      <p class="brand-mark">Presupuesto</p>
      <h1>${x(e===`auth`?`Error de autenticación`:e===`network`?`Error de red`:e===`not-found`?`Sin resumen`:`No se pudo cargar`)}</h1>
      <p class="banner error" role="alert">${x(t)}</p>
      <div class="actions">
        <button type="button" class="btn primary" data-action="retry">Reintentar</button>
        <button type="button" class="btn ghost" data-action="open-settings">Ajustes</button>
      </div>
    </section>
  `}function k(e,t){let{balances:n}=e;return`
    <article class="card account-card">
      <header class="row-header">
        <div>
          <h3>${x(e.name)}</h3>
          <span class="badge">${e.offbudget?`Fuera de presupuesto`:`En presupuesto`} · ${x(w(e.type))}</span>
        </div>
        <p class="${S(n.working)}">${x(_(n.working,t))}</p>
      </header>
      <dl class="balance-grid">
        <div>
          <dt>Saldo</dt>
          <dd class="${S(n.working)}">${x(_(n.working,t))}</dd>
        </div>
        <div>
          <dt>Reconciliado</dt>
          <dd class="${S(n.cleared)}">${x(_(n.cleared,t))}</dd>
        </div>
        <div>
          <dt>Pendiente</dt>
          <dd class="${S(n.uncleared)}">${x(_(n.uncleared,t))}</dd>
        </div>
      </dl>
    </article>
  `}function A(e,t,n){let r=C(e.spent,n);return`
    <div class="pocket-row">
      <div class="pocket-name">${x(e.name)}</div>
      <div class="pocket-metrics">
        <div>
          <span class="label">${n?`Recibido`:`Disponible`}</span>
          <strong class="${S(e.available)}">${x(_(e.available,t))}</strong>
        </div>
        ${n?``:`<div>
                <span class="label">Asignado</span>
                <strong>${x(_(e.budgeted,t))}</strong>
              </div>
              <div>
                <span class="label">Gastado</span>
                <strong class="amount">${x(_(r,t))}</strong>
              </div>`}
      </div>
    </div>
  `}function j(e,t){let n=C(e.spent,e.isIncome);return`
    <details class="card group-card" open>
      <summary class="group-summary">
        <div>
          <h3>${x(e.name)}</h3>
          <span class="badge">${e.isIncome?`Ingresos`:`Gastos`} · ${e.categories.length} bolsillo${e.categories.length===1?``:`s`}</span>
        </div>
        <p class="${S(e.available)}">${x(_(e.available,t))}</p>
      </summary>
      ${e.isIncome?``:`<div class="group-totals">
              <span>Asignado <strong>${x(_(e.budgeted,t))}</strong></span>
              <span>Gastado <strong>${x(_(n,t))}</strong></span>
            </div>`}
      <div class="pocket-list">
        ${e.categories.map(n=>A(n,t,e.isIncome)).join(``)}
      </div>
    </details>
  `}function M(e,t){if(!c(e))return`
      <section class="panel hint-panel">
        <h2>Bolsillos</h2>
        <p class="muted">
          Este resumen aún no incluye bolsillos. En el PC, abre Johander y pulsa
          <strong>Publicar ahora</strong> en Preferencias → Resumen para iPhone.
        </p>
      </section>
    `;let n=e.plan.groups.filter(e=>!e.isIncome),r=e.plan.groups.filter(e=>e.isIncome);return`
    <section class="plan-hero">
      <article class="hero-card">
        <span class="label">Disponible en bolsillos</span>
        <p class="${S(e.plan.totalAvailable)}">${x(_(e.plan.totalAvailable,t))}</p>
      </article>
      <div class="hero-grid">
        <article class="mini-card">
          <span class="label">Asignado</span>
          <strong>${x(_(e.plan.totalBudgeted,t))}</strong>
        </article>
        <article class="mini-card">
          <span class="label">Gastado</span>
          <strong>${x(_(C(e.plan.totalSpent,!1),t))}</strong>
        </article>
        <article class="mini-card">
          <span class="label">Ingresos</span>
          <strong class="positive">${x(_(e.plan.totalIncome,t))}</strong>
        </article>
      </div>
    </section>

    ${n.length?`<section>
            <h2>Bolsillos</h2>
            <div class="group-list">${n.map(e=>j(e,t)).join(``)}</div>
          </section>`:`<p class="muted center">No hay bolsillos de gasto en este mes.</p>`}

    ${r.length?`<section>
            <h2>Ingresos</h2>
            <div class="group-list">${r.map(e=>j(e,t)).join(``)}</div>
          </section>`:``}
  `}function N(e,t){let n=e.accounts.filter(e=>!e.offbudget),r=e.accounts.filter(e=>e.offbudget);return`
    <section class="totals">
      <article class="card total-card">
        <span class="label">En presupuesto</span>
        <p class="${S(e.totals.onBudget)}">${x(_(e.totals.onBudget,t))}</p>
      </article>
      <article class="card total-card">
        <span class="label">Fuera de presupuesto</span>
        <p class="${S(e.totals.offBudget)}">${x(_(e.totals.offBudget,t))}</p>
      </article>
    </section>

    ${n.length?`<section>
            <h2>Cuentas en presupuesto</h2>
            <div class="account-list">${n.map(e=>k(e,t)).join(``)}</div>
          </section>`:``}

    ${r.length?`<section>
            <h2>Fuera de presupuesto</h2>
            <div class="account-list">${r.map(e=>k(e,t)).join(``)}</div>
          </section>`:``}

    ${e.accounts.length===0?`<p class="muted center">No hay cuentas abiertas en el resumen.</p>`:``}
  `}function P(e,t){let n=e.currency||`COP`,r=v(e.publishedAt),i=e.toAssign!==void 0&&e.toAssign!==null;return`
    <header class="topbar">
      <div>
        <p class="brand-mark">Presupuesto</p>
        <h1>${x(e.budgetName||`Johander`)}</h1>
        <p class="muted">${x(b(e.month))} · solo lectura</p>
      </div>
      <div class="topbar-actions">
        <button type="button" class="btn ghost compact" data-action="retry" title="Actualizar" aria-label="Actualizar">↻</button>
        <button type="button" class="btn ghost compact" data-action="open-settings" title="Ajustes" aria-label="Ajustes">⚙</button>
      </div>
    </header>

    ${r?`<p class="banner warn" role="status">Resumen desactualizado — publicado ${x(y(e.publishedAt))}. Usa el PC y espera la publicación automática, o pulsa «Publicar ahora».</p>`:``}

    <section class="meta-row">
      <div class="meta-item">
        <span class="label">Actualizado</span>
        <strong>${x(y(e.publishedAt))}</strong>
      </div>
      ${i?`<div class="meta-item">
              <span class="label">Para asignar</span>
              <strong class="${S(e.toAssign)}">${x(_(e.toAssign,n))}</strong>
            </div>`:``}
    </section>

    <nav class="tabs" role="tablist" aria-label="Secciones">
      <button type="button" class="tab ${t===`pockets`?`active`:``}" data-action="tab-pockets" role="tab" aria-selected="${t===`pockets`}">Bolsillos</button>
      <button type="button" class="tab ${t===`accounts`?`active`:``}" data-action="tab-accounts" role="tab" aria-selected="${t===`accounts`}">Cuentas</button>
    </nav>

    ${t===`pockets`?M(e,n):N(e,n)}
  `}function F(e){let t=r()?{view:`loading`}:{view:`empty`};function n(e){t=e,c()}function c(){switch(t.view){case`empty`:e.innerHTML=E();break;case`settings`:e.innerHTML=T(t.draft,t.message);break;case`loading`:e.innerHTML=D();break;case`error`:e.innerHTML=O(t.kind,t.message);break;case`summary`:e.innerHTML=P(t.data,t.tab);break}l()}function l(){e.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>{let r=e.dataset.action;r===`open-settings`?n({view:`settings`,draft:o()}):r===`retry`?u(t.view===`summary`?t.tab:`pockets`):r===`tab-pockets`&&t.view===`summary`?n({...t,tab:`pockets`}):r===`tab-accounts`&&t.view===`summary`?n({...t,tab:`accounts`}):r===`clear`&&(a(),n({view:`empty`}))})});let r=e.querySelector(`#settings-form`);r?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(r),a={owner:String(t.get(`owner`)??``).trim(),repo:String(t.get(`repo`)??``).trim(),path:String(t.get(`path`)??``).trim()||`summary/latest.json`,token:String(t.get(`token`)??``).trim()};if(!a.owner||!a.repo||!a.token){n({view:`settings`,draft:a,message:`Owner, repo y PAT son obligatorios.`});return}i(a),u(`pockets`)})}async function u(e=`pockets`){let t=r();if(!t){n({view:`empty`});return}n({view:`loading`});try{n({view:`summary`,data:await m(t),tab:e})}catch(e){if(e instanceof s){n({view:`error`,kind:e.kind,message:e.message});return}n({view:`error`,kind:`unknown`,message:e instanceof Error?e.message:`Error desconocido.`})}}return c(),t.view===`loading`&&u(`pockets`),{reload:()=>u(`pockets`)}}var I=document.getElementById(`app`);if(!I)throw Error(`#app missing`);F(I);
//# sourceMappingURL=index-CKtAF5_s.js.map