(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={owner:`summaryViewer.owner`,repo:`summaryViewer.repo`,path:`summaryViewer.path`,token:`summaryViewer.token`},t=`summary/latest.json`,n=`Johander`;function r(){let t=localStorage.getItem(e.owner)?.trim()??``,n=localStorage.getItem(e.repo)?.trim()??``,r=localStorage.getItem(e.path)?.trim()||`summary/latest.json`,i=localStorage.getItem(e.token)?.trim()??``;return!t||!n||!i?null:{owner:t,repo:n,path:r,token:i}}function i(t){localStorage.setItem(e.owner,t.owner.trim()),localStorage.setItem(e.repo,t.repo.trim()),localStorage.setItem(e.path,t.path.trim()||`summary/latest.json`),localStorage.setItem(e.token,t.token.trim())}function a(){for(let t of Object.values(e))localStorage.removeItem(t)}function o(){return{owner:localStorage.getItem(e.owner)??``,repo:localStorage.getItem(e.repo)??``,path:localStorage.getItem(e.path)||`summary/latest.json`,token:localStorage.getItem(e.token)??``}}var s=class extends Error{kind;constructor(e,t){super(t),this.name=`SummaryFetchError`,this.kind=e}};function c(e){let t=e.path.split(`/`).map(e=>encodeURIComponent(e)).join(`/`);return`https://api.github.com/repos/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/contents/${t}`}function l(e){let t=e.replace(/\n/g,``),n=atob(t),r=Uint8Array.from(n,e=>e.charCodeAt(0));return new TextDecoder(`utf-8`).decode(r)}function u(e){if(!e||typeof e!=`object`)throw new s(`invalid`,`El JSON no es un objeto.`);let t=e;if(t.schemaVersion!==1)throw new s(`invalid`,`schemaVersion no soportada: ${String(t.schemaVersion)}`);if(typeof t.publishedAt!=`string`||!t.publishedAt)throw new s(`invalid`,`Falta publishedAt.`);if(typeof t.budgetName!=`string`)throw new s(`invalid`,`Falta budgetName.`);if(t.budgetName!==`Johander`)throw new s(`invalid`,`El resumen pertenece a "${t.budgetName}", no a ${n}. Publica de nuevo desde el PC con Johander abierto.`);if(typeof t.currency!=`string`)throw new s(`invalid`,`Falta currency.`);if(typeof t.month!=`string`)throw new s(`invalid`,`Falta month.`);if(!t.totals||typeof t.totals!=`object`)throw new s(`invalid`,`Falta totals.`);if(!Array.isArray(t.accounts))throw new s(`invalid`,`Falta accounts.`);return t}async function d(e){let t;try{t=await fetch(c(e),{headers:{Accept:`application/vnd.github+json`,Authorization:`Bearer ${e.token}`,"X-GitHub-Api-Version":`2022-11-28`}})}catch{throw new s(`network`,`No se pudo conectar con GitHub. Revisa la red e inténtalo de nuevo.`)}if(t.status===401||t.status===403)throw new s(`auth`,`Token inválido o sin permiso de lectura sobre el repositorio.`);if(t.status===404)throw new s(`not-found`,`No se encontró el archivo. Revisa owner, repo y path, o publica el resumen desde el PC.`);if(!t.ok)throw new s(`unknown`,`GitHub respondió ${t.status}.`);let n;try{n=await t.json()}catch{throw new s(`invalid`,`Respuesta de GitHub no es JSON.`)}if(n.encoding!==`base64`||typeof n.content!=`string`)throw new s(`invalid`,`La API no devolvió contenido base64 (¿es un archivo?).`);let r;try{r=l(n.content)}catch{throw new s(`invalid`,`No se pudo decodificar el contenido.`)}let i;try{i=JSON.parse(r)}catch{throw new s(`invalid`,`El archivo no es JSON válido.`)}return u(i)}var f={COP:2,USD:2,EUR:2,MXN:2,CLP:2,ARS:2,JPY:0,KRW:0};function p(e){return f[e.toUpperCase()]??2}function m(e,t=`COP`){let n=t.toUpperCase()||`COP`,r=p(n),i=e/10**r,a=new Intl.NumberFormat(`es-CO`,{minimumFractionDigits:r,maximumFractionDigits:r}).format(i);return n===`COP`?`Col$ ${a}`:`${n} ${a}`}function h(e,t=Date.now(),n=24){let r=Date.parse(e);return Number.isNaN(r)?!1:t-r>n*60*60*1e3}function g(e){let t=new Date(e);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(`es-CO`,{dateStyle:`medium`,timeStyle:`short`}).format(t)}function _(e){let t=/^(\d{4})-(\d{2})$/.exec(e);if(!t)return e;let n=Number(t[1]),r=Number(t[2])-1,i=new Date(n,r,1);return new Intl.DateTimeFormat(`es-CO`,{month:`long`,year:`numeric`}).format(i)}function v(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`)}function y(e){return e<0?`amount negative`:e>0?`amount positive`:`amount`}function b(e,n){return`
    <section class="panel settings-panel">
      <h1>Configurar visor</h1>
      <p class="muted">
        Datos del repo privado donde el PC publica el resumen.
        El PAT se guarda solo en este dispositivo (<code>localStorage</code>).
      </p>
      ${n?`<p class="banner warn" role="status">${v(n)}</p>`:``}
      <form id="settings-form" class="form" autocomplete="off">
        <label>
          Owner
          <input name="owner" required placeholder="tu-usuario" value="${v(e.owner??``)}" />
        </label>
        <label>
          Repo
          <input name="repo" required placeholder="budget-summary" value="${v(e.repo??``)}" />
        </label>
        <label>
          Path
          <input name="path" placeholder="${t}" value="${v(e.path||`summary/latest.json`)}" />
        </label>
        <label>
          PAT (solo lectura)
          <input name="token" type="password" required placeholder="github_pat_…" value="${v(e.token??``)}" />
        </label>
        <button type="submit" class="btn primary">Guardar y cargar</button>
      </form>
    </section>
  `}function x(){return`
    <section class="panel empty-panel">
      <h1>Saldos</h1>
      <p class="muted">Aún no hay configuración en este dispositivo.</p>
      <button type="button" class="btn primary" data-action="open-settings">Configurar</button>
    </section>
  `}function S(){return`
    <section class="panel loading-panel" aria-busy="true">
      <div class="spinner" aria-hidden="true"></div>
      <p>Cargando resumen…</p>
    </section>
  `}function C(e,t){return`
    <section class="panel error-panel">
      <h1>${v(e===`auth`?`Error de autenticación`:e===`network`?`Error de red`:e===`not-found`?`Sin resumen`:`No se pudo cargar`)}</h1>
      <p class="banner error" role="alert">${v(t)}</p>
      <div class="actions">
        <button type="button" class="btn primary" data-action="retry">Reintentar</button>
        <button type="button" class="btn ghost" data-action="open-settings">Ajustes</button>
      </div>
    </section>
  `}function w(e,t){let{balances:n}=e,r=e.type?.trim()?v(e.type):null;return`
    <article class="card account-card">
      <header class="account-header">
        <div>
          <h3>${v(e.name)}</h3>
          <span class="badge">${e.offbudget?`Off-budget`:`On-budget`}${r?` · ${r}`:``}</span>
        </div>
        <p class="${y(n.working)}">${v(m(n.working,t))}</p>
      </header>
      <dl class="balance-grid">
        <div>
          <dt>Disponible</dt>
          <dd class="${y(n.working)}">${v(m(n.working,t))}</dd>
        </div>
        <div>
          <dt>Reconciliado</dt>
          <dd class="${y(n.cleared)}">${v(m(n.cleared,t))}</dd>
        </div>
        <div>
          <dt>Pendiente</dt>
          <dd class="${y(n.uncleared)}">${v(m(n.uncleared,t))}</dd>
        </div>
      </dl>
    </article>
  `}function T(e){let t=e.currency||`COP`,n=h(e.publishedAt),r=e.accounts.filter(e=>!e.offbudget),i=e.accounts.filter(e=>e.offbudget),a=e.toAssign!==void 0&&e.toAssign!==null;return`
    <header class="topbar">
      <div>
        <p class="eyebrow">Presupuesto</p>
        <h1>${v(e.budgetName||`Saldos`)}</h1>
      </div>
      <div class="topbar-actions">
        <button type="button" class="btn ghost compact" data-action="retry" title="Actualizar">↻</button>
        <button type="button" class="btn ghost compact" data-action="open-settings" title="Ajustes">⚙</button>
      </div>
    </header>

    ${n?`<p class="banner warn" role="status">Resumen desactualizado — publicado ${v(g(e.publishedAt))}. Publica de nuevo desde el PC.</p>`:``}

    <section class="meta-row">
      <div class="meta-item">
        <span class="label">Publicado</span>
        <strong>${v(g(e.publishedAt))}</strong>
      </div>
      <div class="meta-item">
        <span class="label">Mes</span>
        <strong>${v(_(e.month))}</strong>
      </div>
      ${a?`<div class="meta-item">
              <span class="label">Para asignar</span>
              <strong class="${y(e.toAssign)}">${v(m(e.toAssign,t))}</strong>
            </div>`:``}
    </section>

    <section class="totals">
      <article class="card total-card">
        <span class="label">On-budget</span>
        <p class="${y(e.totals.onBudget)}">${v(m(e.totals.onBudget,t))}</p>
      </article>
      <article class="card total-card">
        <span class="label">Off-budget</span>
        <p class="${y(e.totals.offBudget)}">${v(m(e.totals.offBudget,t))}</p>
      </article>
    </section>

    ${r.length?`<section class="account-section">
            <h2>Cuentas on-budget</h2>
            <div class="account-list">${r.map(e=>w(e,t)).join(``)}</div>
          </section>`:``}

    ${i.length?`<section class="account-section">
            <h2>Cuentas off-budget</h2>
            <div class="account-list">${i.map(e=>w(e,t)).join(``)}</div>
          </section>`:``}

    ${e.accounts.length===0?`<p class="muted center">No hay cuentas abiertas en el resumen.</p>`:``}
  `}function E(e){let t=r()?{view:`loading`}:{view:`empty`};function n(e){t=e,c()}function c(){switch(t.view){case`empty`:e.innerHTML=x();break;case`settings`:e.innerHTML=b(t.draft,t.message);break;case`loading`:e.innerHTML=S();break;case`error`:e.innerHTML=C(t.kind,t.message);break;case`summary`:e.innerHTML=T(t.data);break}l()}function l(){e.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.action;t===`open-settings`?n({view:`settings`,draft:o()}):t===`retry`?u():t===`clear`&&(a(),n({view:`empty`}))})});let t=e.querySelector(`#settings-form`);t?.addEventListener(`submit`,e=>{e.preventDefault();let r=new FormData(t),a={owner:String(r.get(`owner`)??``).trim(),repo:String(r.get(`repo`)??``).trim(),path:String(r.get(`path`)??``).trim()||`summary/latest.json`,token:String(r.get(`token`)??``).trim()};if(!a.owner||!a.repo||!a.token){n({view:`settings`,draft:a,message:`Owner, repo y PAT son obligatorios.`});return}i(a),u()})}async function u(){let e=r();if(!e){n({view:`empty`});return}n({view:`loading`});try{n({view:`summary`,data:await d(e)})}catch(e){if(e instanceof s){n({view:`error`,kind:e.kind,message:e.message});return}n({view:`error`,kind:`unknown`,message:e instanceof Error?e.message:`Error desconocido.`})}}return c(),t.view===`loading`&&u(),{reload:u}}var D=document.getElementById(`app`);if(!D)throw Error(`#app missing`);E(D);
//# sourceMappingURL=index-BsOaPXQm.js.map