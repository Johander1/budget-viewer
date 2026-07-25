(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={owner:`summaryViewer.owner`,repo:`summaryViewer.repo`,path:`summaryViewer.path`,token:`summaryViewer.token`},t=`Johander`;function n(){let t=localStorage.getItem(e.owner)?.trim()??``,n=localStorage.getItem(e.repo)?.trim()??``,r=localStorage.getItem(e.path)?.trim()||`summary/latest.json`,i=localStorage.getItem(e.token)?.trim()??``;return!t||!n||!i?null:{owner:t,repo:n,path:r,token:i}}function r(t){localStorage.setItem(e.owner,t.owner.trim()),localStorage.setItem(e.repo,t.repo.trim()),localStorage.setItem(e.path,t.path.trim()||`summary/latest.json`),localStorage.setItem(e.token,t.token.trim())}function i(){for(let t of Object.values(e))localStorage.removeItem(t)}function a(){return{owner:localStorage.getItem(e.owner)??``,repo:localStorage.getItem(e.repo)??``,path:localStorage.getItem(e.path)||`summary/latest.json`,token:localStorage.getItem(e.token)??``}}var o=class extends Error{kind;constructor(e,t){super(t),this.name=`SummaryFetchError`,this.kind=e}};function s(e){return e.schemaVersion===2&&!!e.plan}function c(e){let t=e.path.split(`/`).map(e=>encodeURIComponent(e)).join(`/`);return`https://api.github.com/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/contents/${t}`}function l(e){let t=e.replace(/\n/g,``),n=atob(t),r=Uint8Array.from(n,e=>e.charCodeAt(0));return new TextDecoder(`utf-8`).decode(r)}function u(e){return typeof e==`number`&&Number.isFinite(e)}function d(e){if(!e||typeof e!=`object`)throw new o(`invalid`,`Falta plan (bolsillos).`);let t=e;if(t.mode!==`envelope`&&t.mode!==`tracking`)throw new o(`invalid`,`plan.mode inválido.`);if(!Array.isArray(t.groups))throw new o(`invalid`,`plan.groups inválido.`);return t}function f(e){if(!e||typeof e!=`object`)throw new o(`invalid`,`El JSON no es un objeto.`);let n=e;if(n.schemaVersion!==1&&n.schemaVersion!==2)throw new o(`invalid`,`schemaVersion no soportada: ${String(n.schemaVersion)}. Publica de nuevo desde el PC.`);if(typeof n.publishedAt!=`string`||!n.publishedAt)throw new o(`invalid`,`Falta publishedAt.`);if(typeof n.budgetName!=`string`)throw new o(`invalid`,`Falta budgetName.`);if(n.budgetName!==`Johander`)throw new o(`invalid`,`El resumen pertenece a "${n.budgetName}", no a ${t}. Publica de nuevo desde el PC con Johander abierto.`);if(typeof n.currency!=`string`)throw new o(`invalid`,`Falta currency.`);if(typeof n.month!=`string`)throw new o(`invalid`,`Falta month.`);if(!n.totals||typeof n.totals!=`object`)throw new o(`invalid`,`Falta totals.`);if(!Array.isArray(n.accounts))throw new o(`invalid`,`Falta accounts.`);if(n.schemaVersion===2){let e=d(n.plan);if(!u(e.totalBudgeted)||!u(e.totalSpent)||!u(e.totalAvailable)||!u(e.totalIncome))throw new o(`invalid`,`Totales del plan incompletos.`);return{...n,plan:e}}return n}async function p(e){let t;try{t=await fetch(c(e),{headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${e.token}`,"X-GitHub-Api-Version":`2022-11-28`}})}catch{throw new o(`network`,`No se pudo conectar con GitHub. Revisa la red e inténtalo de nuevo.`)}if(t.status===401||t.status===403)throw new o(`auth`,`Token inválido o sin permiso de lectura sobre el repositorio.`);if(t.status===404)throw new o(`not-found`,`No se encontró el archivo. Revisa owner, repo y path, o publica el resumen desde el PC.`);if(!t.ok)throw new o(`unknown`,`GitHub respondió ${t.status}.`);let n;try{n=await t.json()}catch{throw new o(`invalid`,`Respuesta de GitHub no es JSON.`)}if(n.encoding!==`base64`||typeof n.content!=`string`)throw new o(`invalid`,`La API no devolvió contenido base64 (¿es un archivo?).`);let r;try{r=l(n.content)}catch{throw new o(`invalid`,`No se pudo decodificar el contenido.`)}let i;try{i=JSON.parse(r)}catch{throw new o(`invalid`,`El archivo no es JSON válido.`)}return f(i)}function m(e,t){let n=e/100;return`Col$ ${new Intl.NumberFormat(`es-CO`,{minimumFractionDigits:0,maximumFractionDigits:0}).format(Math.round(n))}`}function h(e,t=Date.now(),n=24){let r=Date.parse(e);return Number.isNaN(r)?!1:t-r>n*60*60*1e3}function g(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(`es-CO`,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function _(e){let t=/^(\d{4})-(\d{2})$/.exec(e);if(!t)return e;let n=Number(t[1]),r=Number(t[2])-1,i=new Date(n,r,1);return new Intl.DateTimeFormat(`es-CO`,{month:`long`,year:`numeric`}).format(i)}function v(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function y(e){return e<0?`amount negative`:e>0?`amount positive`:`amount`}function b(e){return v(m(e,`COP`))}function x(e,t){return`
    <section class="panel">
      <p class="brand-mark">Presupuesto</p>
      <h1>Configurar</h1>
      <p class="muted">Solo lectura. Datos publicados desde el PC.</p>
      ${t?`<p class="banner warn">${v(t)}</p>`:``}
      <form id="settings-form" class="form" autocomplete="off">
        <label>Owner<input name="owner" required value="${v(e.owner??``)}" /></label>
        <label>Repo<input name="repo" required value="${v(e.repo??``)}" /></label>
        <label>Path<input name="path" value="${v(e.path||`summary/latest.json`)}" /></label>
        <label>PAT<input name="token" type="password" required value="${v(e.token??``)}" /></label>
        <button type="submit" class="btn primary">Guardar y cargar</button>
      </form>
    </section>
  `}function S(){return`
    <section class="panel">
      <p class="brand-mark">Presupuesto</p>
      <h1>Johander</h1>
      <p class="muted">Bolsillos y cuentas, aunque el PC esté apagado.</p>
      <button type="button" class="btn primary" data-action="open-settings">Configurar</button>
    </section>
  `}function C(){return`
    <section class="panel loading">
      <div class="spinner" aria-hidden="true"></div>
      <p class="muted">Cargando…</p>
    </section>
  `}function w(e,t){return`
    <section class="panel">
      <p class="brand-mark">Presupuesto</p>
      <h1>${v(e===`auth`?`Error de autenticación`:e===`network`?`Sin conexión`:e===`not-found`?`Sin resumen`:`No se pudo cargar`)}</h1>
      <p class="banner error">${v(t)}</p>
      <div class="actions">
        <button type="button" class="btn primary" data-action="retry">Reintentar</button>
        <button type="button" class="btn ghost" data-action="open-settings">Ajustes</button>
      </div>
    </section>
  `}function T(e){return`
    <div class="line">
      <span class="line-name">${v(e.name)}</span>
      <span class="${y(e.available)}">${b(e.available)}</span>
    </div>
  `}function E(e){return`
    <details class="group"${e.isIncome?``:` open`}>
      <summary>
        <span class="group-name">${v(e.name)}</span>
        <span class="${y(e.available)}">${b(e.available)}</span>
      </summary>
      <div class="group-body">
        ${e.categories.map(T).join(``)}
      </div>
    </details>
  `}function D(e){if(!s(e))return`
      <p class="muted pad">
        Aún no hay bolsillos. En el PC: Preferencias → Publicar ahora.
      </p>
    `;let t=e.plan.groups.filter(e=>!e.isIncome),n=e.plan.groups.filter(e=>e.isIncome);return`
    <section class="hero">
      <span class="label">Disponible</span>
      <p class="${y(e.plan.totalAvailable)}">${b(e.plan.totalAvailable)}</p>
      ${e.toAssign==null?``:`<p class="hero-sub">Para asignar · <span class="${y(e.toAssign)}">${b(e.toAssign)}</span></p>`}
    </section>

    ${t.length?`<section class="section">
            <h2>Bolsillos</h2>
            ${t.map(E).join(``)}
          </section>`:``}

    ${n.length?`<section class="section">
            <h2>Ingresos</h2>
            ${n.map(E).join(``)}
          </section>`:``}
  `}function O(e){let t=e.balances.working;return`
    <div class="line account-line">
      <span class="line-name">${v(e.name)}</span>
      <span class="${y(t)}">${b(t)}</span>
    </div>
  `}function k(e){let t=e.accounts.filter(e=>!e.offbudget),n=e.accounts.filter(e=>e.offbudget);return`
    <section class="hero hero-quiet">
      <span class="label">En presupuesto</span>
      <p class="${y(e.totals.onBudget)}">${b(e.totals.onBudget)}</p>
    </section>

    ${t.length?`<section class="section">
            <h2>Cuentas</h2>
            <div class="list-card">${t.map(O).join(``)}</div>
          </section>`:``}

    ${n.length?`<section class="section">
            <h2>Fuera de presupuesto</h2>
            <div class="list-card">${n.map(O).join(``)}</div>
          </section>`:``}
  `}function A(e,t){let n=h(e.publishedAt);return`
    <header class="topbar">
      <div>
        <p class="brand-mark">Presupuesto</p>
        <h1>${v(e.budgetName||`Johander`)}</h1>
        <p class="muted">${v(_(e.month))}</p>
      </div>
      <button type="button" class="btn icon" data-action="retry" aria-label="Actualizar">↻</button>
    </header>

    ${n?`<p class="banner warn">Actualizado ${v(g(e.publishedAt))} — puede estar desfasado.</p>`:`<p class="updated">Actualizado ${v(g(e.publishedAt))}</p>`}

    <nav class="tabs" role="tablist">
      <button type="button" class="tab ${t===`pockets`?`active`:``}" data-action="tab-pockets">Bolsillos</button>
      <button type="button" class="tab ${t===`accounts`?`active`:``}" data-action="tab-accounts">Cuentas</button>
    </nav>

    ${t===`pockets`?D(e):k(e)}

    <button type="button" class="link-settings" data-action="open-settings">Ajustes</button>
  `}function j(e){let t=n()?{view:`loading`}:{view:`empty`};function s(e){t=e,c()}function c(){switch(t.view){case`empty`:e.innerHTML=S();break;case`settings`:e.innerHTML=x(t.draft,t.message);break;case`loading`:e.innerHTML=C();break;case`error`:e.innerHTML=w(t.kind,t.message);break;case`summary`:e.innerHTML=A(t.data,t.tab);break}l()}function l(){e.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.action;n===`open-settings`?s({view:`settings`,draft:a()}):n===`retry`?u(t.view===`summary`?t.tab:`pockets`):n===`tab-pockets`&&t.view===`summary`?s({...t,tab:`pockets`}):n===`tab-accounts`&&t.view===`summary`?s({...t,tab:`accounts`}):n===`clear`&&(i(),s({view:`empty`}))})});let n=e.querySelector(`#settings-form`);n?.addEventListener(`submit`,e=>{e.preventDefault();let t=new FormData(n),i={owner:String(t.get(`owner`)??``).trim(),repo:String(t.get(`repo`)??``).trim(),path:String(t.get(`path`)??``).trim()||`summary/latest.json`,token:String(t.get(`token`)??``).trim()};if(!i.owner||!i.repo||!i.token){s({view:`settings`,draft:i,message:`Owner, repo y PAT son obligatorios.`});return}r(i),u(`pockets`)})}async function u(e=`pockets`){let t=n();if(!t){s({view:`empty`});return}s({view:`loading`});try{s({view:`summary`,data:await p(t),tab:e})}catch(e){if(e instanceof o){s({view:`error`,kind:e.kind,message:e.message});return}s({view:`error`,kind:`unknown`,message:e instanceof Error?e.message:`Error desconocido.`})}}return c(),t.view===`loading`&&u(`pockets`),{reload:()=>u(`pockets`)}}var M=document.getElementById(`app`);if(!M)throw Error(`#app missing`);j(M);
//# sourceMappingURL=index-BvPGgZkl.js.map