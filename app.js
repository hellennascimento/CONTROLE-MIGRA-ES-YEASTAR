(() => {
  "use strict";

  const STORAGE_KEY = "voip-migrations-3cx-yeastar-v1";
  const THEME_STORAGE_KEY = "voip-color-scheme";
  const SYNC_CONFIG_KEY = "voip-github-sync-config-v1";
  const DIRTY_KEY = "voip-migrations-dirty-v1";
  const COMPLETED_STATUS = "Cliente migrado e relatórios e gravações salvos (concluído)";
  const CANCELLED_STATUS = "Migração cancelada";

  const STATUS_LIST = [
    {
      value: "Não iniciado",
      short: "Não iniciado",
      cssClass: "status-nao-iniciado",
    },
    {
      value: "Aguardando retorno do cliente",
      short: "Aguardando cliente",
      cssClass: "status-aguardando-cliente",
    },
    {
      value: "VM criada",
      short: "VM criada",
      cssClass: "status-vm-criada",
    },
    {
      value: "Backup carregado no Yeastar",
      short: "Backup carregado",
      cssClass: "status-backup",
    },
    {
      value: "Pronto para virada",
      short: "Pronto p/ virada",
      cssClass: "status-pronto",
    },
    {
      value: "Cliente migrado",
      short: "Cliente migrado",
      cssClass: "status-migrado",
    },
    {
      value: "Cliente migrado e relatórios e gravações salvos (concluído)",
      short: "Concluído",
      cssClass: "status-concluido",
    },
    {
      value: "Migração cancelada",
      short: "Cancelada",
      cssClass: "status-cancelada",
    },
  ];

  const INITIAL_CLIENTS = [
    {
      id: "ocf-contabil",
      name: "OCF Contábil",
      extensions: 43,
      batch: "2026",
      deadline: "31/12/2026",
      status: "VM criada",
      url: "https://10.100.2.38:8085/",
      ipPrivate: "10.100.2.38",
      ipNetwork: "10.100.2.36",
      mask: "255.255.255.252",
      gateway: "10.100.2.37",
      ipPublic: "168.186.12.83",
      notes: "AGENDADA VIRADA EM 11/12 - INICIAR POR wilian, fabio, alexandre - faltam regras de saída",
    },
    {
      id: "jr-contabilidade",
      name: "JR Contabilidade",
      extensions: 37,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "EM ANÁLISE - COMERCIAL",
    },
    {
      id: "special-accounting",
      name: "Special Accounting",
      extensions: 20,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Migração cancelada",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "LINHA CANCELADA - SOLICITADO CANCELAMENTO 3CX PELA JENIFFER",
    },
    {
      id: "ferraz-contabilidade",
      name: "Ferraz Contabilidade",
      extensions: 22,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "AGUARDANDO RESPOSTA DO BRUNO POR EMAIL CONFORME SOLICITADO",
    },
    {
      id: "jpm",
      name: "JPM",
      extensions: 24,
      batch: "2026",
      deadline: "31/12/2026",
      status: "VM criada",
      url: "https://10.100.2.42:8085/",
      ipPrivate: "10.100.2.42",
      ipNetwork: "10.100.2.40",
      mask: "255.255.255.252",
      gateway: "10.100.2.41",
      ipPublic: "168.186.12.84",
      notes: "NECESSÁRIO INSTALAR E ANALISAR AS REGRAS DE SAÍDA DA JUMP TELECOM ANTES DE AGENDAR",
    },
    {
      id: "rituba-contabilidade",
      name: "Rituba Contabilidade",
      extensions: 6,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "base-srm-10",
      name: "Base SRM (10 ramais)",
      extensions: 10,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "instituto-valeria-vaz",
      name: "Instituto Valeria Vaz",
      extensions: 25,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "vains",
      name: "Vains",
      extensions: 13,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "base-srm-15",
      name: "Base SRM (15 ramais)",
      extensions: 15,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "fama",
      name: "FAMA",
      extensions: 19,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "oliveira-vitorino",
      name: "Oliveira Vitorino",
      extensions: 13,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "jrx",
      name: "JRX",
      extensions: 18,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "kf-contabilidade",
      name: "KF Contabilidade",
      extensions: 18,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
    {
      id: "nicomex",
      name: "Nicomex",
      extensions: 42,
      batch: "2026",
      deadline: "31/12/2026",
      status: "Não iniciado",
      url: "",
      ipPrivate: "",
      ipNetwork: "",
      mask: "",
      gateway: "",
      ipPublic: "",
      notes: "",
    },
  ];

  let clients = loadClients();
  let filterSearch = "";
  let filterBatch = "2026";
  let filterStatus = "all";

  const el = {
    kpiGrid: document.getElementById("kpi-grid"),
    progressFill: document.getElementById("progress-fill"),
    progressPercent: document.getElementById("progress-percent"),
    progressSubtitle: document.getElementById("progress-subtitle"),
    progressBar: document.querySelector('[role="progressbar"]'),
    filterSearch: document.getElementById("filter-search"),
    filterBatch: document.getElementById("filter-batch"),
    filterStatus: document.getElementById("filter-status"),
    btnClearFilters: document.getElementById("btn-clear-filters"),
    btnEmptyClear: document.getElementById("btn-empty-clear"),
    activeCount: document.getElementById("active-count"),
    activeTableWrapper: document.querySelector(".table-section:not(.group-section) .table-wrapper"),
    tbody: document.getElementById("migrations-tbody"),
    completedSection: document.getElementById("completed-section"),
    completedCount: document.getElementById("completed-count"),
    completedTbody: document.getElementById("completed-tbody"),
    cancelledSection: document.getElementById("cancelled-section"),
    cancelledCount: document.getElementById("cancelled-count"),
    cancelledTbody: document.getElementById("cancelled-tbody"),
    emptyState: document.getElementById("empty-state"),
    saveIndicator: document.getElementById("save-indicator"),
    btnSyncGithub: document.getElementById("btn-sync-github"),
    btnConfigGithub: document.getElementById("btn-config-github"),
    syncDialog: document.getElementById("sync-dialog"),
    syncForm: document.getElementById("sync-form"),
    syncOwner: document.getElementById("sync-owner"),
    syncRepo: document.getElementById("sync-repo"),
    syncBranch: document.getElementById("sync-branch"),
    syncAuto: document.getElementById("sync-auto"),
    syncToken: document.getElementById("sync-token"),
    btnSyncDisconnect: document.getElementById("btn-sync-disconnect"),
    btnSyncCancel: document.getElementById("btn-sync-cancel"),
    btnNewClient: document.getElementById("btn-new-client"),
    btnResetData: document.getElementById("btn-reset-data"),
    btnExportCsv: document.getElementById("btn-export-csv"),
    btnExportJson: document.getElementById("btn-export-json"),
    inputImportJson: document.getElementById("input-import-json"),
    themeToggle: document.getElementById("theme-toggle"),
    dialog: document.getElementById("client-dialog"),
    dialogTitle: document.getElementById("dialog-title"),
    clientForm: document.getElementById("client-form"),
    btnDialogCancel: document.getElementById("btn-dialog-cancel"),
    btnDialogDelete: document.getElementById("btn-dialog-delete"),
    fieldId: document.getElementById("field-id"),
    fieldName: document.getElementById("field-name"),
    fieldExtensions: document.getElementById("field-extensions"),
    fieldBatch: document.getElementById("field-batch"),
    fieldDeadline: document.getElementById("field-deadline"),
    fieldStatus: document.getElementById("field-status"),
    fieldUrl: document.getElementById("field-url"),
    fieldIpPrivate: document.getElementById("field-ip-private"),
    fieldIpNetwork: document.getElementById("field-ip-network"),
    fieldMask: document.getElementById("field-mask"),
    fieldGateway: document.getElementById("field-gateway"),
    fieldIpPublic: document.getElementById("field-ip-public"),
    fieldNotes: document.getElementById("field-notes"),
  };

  function cloneInitial() {
    return INITIAL_CLIENTS.map((item) => ({ ...item }));
  }

  function loadClients() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneInitial();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : cloneInitial();
    } catch {
      return cloneInitial();
    }
  }

  let autoSyncTimer = null;

  function detectGitHubRepoDefaults() {
    const host = window.location.hostname || "";
    const parts = (window.location.pathname || "").split("/").filter(Boolean);
    if (host.endsWith(".github.io")) {
      return {
        owner: host.replace(".github.io", ""),
        repo: parts[0] || "CONTROLE-MIGRA-ES-YEASTAR",
        branch: "main",
        auto: "manual",
        token: "",
      };
    }
    return {
      owner: "",
      repo: "CONTROLE-MIGRA-ES-YEASTAR",
      branch: "main",
      auto: "manual",
      token: "",
    };
  }

  function loadSyncConfig() {
    const defaults = detectGitHubRepoDefaults();
    try {
      const raw = localStorage.getItem(SYNC_CONFIG_KEY);
      if (!raw) return defaults;
      return { ...defaults, ...JSON.parse(raw) };
    } catch {
      return defaults;
    }
  }

  function setSaveStatus(text, stateClass = "") {
    el.saveIndicator.textContent = text;
    el.saveIndicator.className = stateClass ? `save-indicator ${stateClass}` : "save-indicator";
  }

  function toBase64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin);
  }

  function fromBase64Utf8(b64) {
    const bin = atob(b64.replace(/\s/g, ""));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function saveClients(message = "Salvo localmente") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
      localStorage.setItem(DIRTY_KEY, "1");
    } catch {
      setSaveStatus("Erro ao salvar localmente", "pending");
      return;
    }

    const cfg = loadSyncConfig();
    if (cfg.token && cfg.auto === "auto") {
      setSaveStatus("Salvando na Nuvem...", "pending");
      clearTimeout(autoSyncTimer);
      autoSyncTimer = setTimeout(() => {
        syncToGitHub({ silent: true });
      }, 1200);
    } else if (cfg.token) {
      setSaveStatus(`${message} · Clique em Salvar na Nuvem`, "pending");
    } else {
      setSaveStatus(`${message} · Salvo só neste PC`, "pending");
    }
  }

  async function loadFromCloud() {
    const isDirty = localStorage.getItem(DIRTY_KEY) === "1";
    const cfg = loadSyncConfig();

    if (isDirty) {
      setSaveStatus(
        cfg.token ? "Alterações pendentes · Salvar na Nuvem" : "Alterações locais · Configure a Nuvem",
        "pending"
      );
      return;
    }

    try {
      let cloudClients = null;

      if (cfg.owner && cfg.repo && cfg.token) {
        const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/data.json?ref=${encodeURIComponent(cfg.branch || "main")}`;
        const res = await fetch(apiUrl, {
          cache: "no-store",
          headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${cfg.token}`,
          },
        });
        if (res.ok) {
          const data = await res.json();
          if (data.content) {
            cloudClients = JSON.parse(fromBase64Utf8(data.content));
          }
        }
      }

      if (!cloudClients && window.location.protocol !== "file:") {
        const res = await fetch(`./data.json?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          cloudClients = await res.json();
        }
      }

      if (Array.isArray(cloudClients)) {
        clients = cloudClients;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
        } catch {}
        renderAll();
        setSaveStatus("Sincronizado com a Nuvem", "synced");
        return;
      }
    } catch {
      // Mantém cache local se estiver offline
    }

    setSaveStatus(cfg.token ? "Pronto para sincronizar" : "Modo local (configure a Nuvem)");
  }

  async function syncToGitHub({ silent = false } = {}) {
    const cfg = loadSyncConfig();
    if (!cfg.owner || !cfg.repo || !cfg.token) {
      openSyncDialog();
      return;
    }

    const branch = cfg.branch || "main";
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/data.json`;
    const headers = {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    };

    el.btnSyncGithub.disabled = true;
    el.btnSyncGithub.textContent = "☁️ Salvando...";
    setSaveStatus("Enviando para o GitHub...", "pending");

    try {
      let sha;
      const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
        cache: "no-store",
        headers,
      });
      if (getRes.ok) {
        const current = await getRes.json();
        sha = current.sha;
      } else if (getRes.status !== 404) {
        throw new Error(`HTTP ${getRes.status}`);
      }

      const body = {
        message: `Atualizar migracoes VoIP (${new Date().toLocaleString("pt-BR")})`,
        content: toBase64Utf8(JSON.stringify(clients, null, 2) + "\n"),
        branch,
      };
      if (sha) body.sha = sha;

      const putRes = await fetch(apiUrl, {
        method: "PUT",
        headers,
        body: JSON.stringify(body),
      });

      if (!putRes.ok) {
        const errData = await putRes.json().catch(() => ({}));
        throw new Error(errData.message || `HTTP ${putRes.status}`);
      }

      localStorage.removeItem(DIRTY_KEY);
      const now = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
      setSaveStatus(`Salvo na Nuvem (${now})`, "synced");
    } catch (err) {
      setSaveStatus("Falha ao salvar na Nuvem", "pending");
      if (!silent) {
        alert(
          `Não foi possível salvar no GitHub (${err.message}).\n\nVerifique na engrenagem (⚙️) se o Usuário, Repositório e Token (permissão Contents: Read and write) estão corretos.`
        );
      }
    } finally {
      el.btnSyncGithub.disabled = false;
      el.btnSyncGithub.textContent = "☁️ Salvar na Nuvem";
    }
  }

  function openSyncDialog() {
    const cfg = loadSyncConfig();
    el.syncOwner.value = cfg.owner || "";
    el.syncRepo.value = cfg.repo || "CONTROLE-MIGRA-ES-YEASTAR";
    el.syncBranch.value = cfg.branch || "main";
    el.syncAuto.value = cfg.auto || "manual";
    el.syncToken.value = cfg.token || "";
    el.syncDialog.showModal();
  }

  function getStatusMeta(statusValue) {
    return STATUS_LIST.find((s) => s.value === statusValue) || STATUS_LIST[0];
  }

  function getFilteredClients() {
    const q = filterSearch.trim().toLowerCase();
    return clients
      .filter((c) => {
        if (filterBatch !== "all" && c.batch !== filterBatch) return false;
        if (filterStatus !== "all" && c.status !== filterStatus) return false;
        if (!q) return true;
        const haystack = [
          c.name,
          String(c.extensions ?? ""),
          c.status,
          c.url,
          c.ipPrivate,
          c.ipPublic,
          c.notes,
          c.deadline,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => (a.name || "").localeCompare(b.name || "", "pt-BR", { sensitivity: "base" }));
  }

  function renderSummary() {
    const scope = filterBatch === "all" ? clients : clients.filter((c) => c.batch === filterBatch);
    const total = scope.length;
    const totalExt = scope.reduce((sum, c) => sum + (Number(c.extensions) || 0), 0);
    const completedValue = STATUS_LIST[STATUS_LIST.length - 1].value;
    const completed = scope.filter((c) => c.status === completedValue).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    el.progressFill.style.width = `${pct}%`;
    el.progressPercent.textContent = `${pct}%`;
    el.progressBar.setAttribute("aria-valuenow", String(pct));
    el.progressSubtitle.textContent = `${completed} de ${total} clientes concluídos (${totalExt} ramais no período)`;

    el.kpiGrid.innerHTML = "";

    const totalCard = createKpiCard({
      label: "Total no período",
      value: total,
      sub: `${totalExt} ramais`,
      statusFilter: "all",
    });
    el.kpiGrid.appendChild(totalCard);

    for (const st of STATUS_LIST) {
      const matching = scope.filter((c) => c.status === st.value);
      const extCount = matching.reduce((sum, c) => sum + (Number(c.extensions) || 0), 0);
      el.kpiGrid.appendChild(
        createKpiCard({
          label: st.short,
          value: matching.length,
          sub: `${extCount} ramais`,
          statusFilter: st.value,
        })
      );
    }
  }

  function createKpiCard({ label, value, sub, statusFilter }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kpi-card";
    btn.setAttribute("aria-pressed", String(filterStatus === statusFilter));
    btn.addEventListener("click", () => {
      filterStatus = filterStatus === statusFilter ? "all" : statusFilter;
      el.filterStatus.value = filterStatus;
      renderAll();
    });

    const lbl = document.createElement("span");
    lbl.className = "kpi-label";
    lbl.textContent = label;

    const val = document.createElement("span");
    val.className = "kpi-value";
    val.textContent = String(value);

    const subEl = document.createElement("span");
    subEl.className = "kpi-sub";
    subEl.textContent = sub;

    btn.append(lbl, val, subEl);
    return btn;
  }

  function createClientRow(client) {
    const tr = document.createElement("tr");

    // 1. Cliente (row header)
    const th = document.createElement("th");
    th.scope = "row";
    const nameSpan = document.createElement("span");
    nameSpan.className = "client-name";
    nameSpan.textContent = client.name;
    th.appendChild(nameSpan);
    tr.appendChild(th);

    // 2. Ramais
    const tdExt = document.createElement("td");
    const extBadge = document.createElement("span");
    extBadge.className = "badge-ext";
    extBadge.textContent = client.extensions ? `${client.extensions}` : "—";
    tdExt.appendChild(extBadge);
    tr.appendChild(tdExt);

    // 3. Prazo / Lote
    const tdBatch = document.createElement("td");
    const batchPill = document.createElement("span");
    batchPill.className = "batch-pill";
    batchPill.textContent = client.batch === "2027" ? "2027" : "Até 31/12/2026";
    tdBatch.appendChild(batchPill);
    if (client.deadline) {
      const dl = document.createElement("span");
      dl.className = "deadline-text";
      dl.textContent = client.deadline;
      tdBatch.appendChild(dl);
    }
    tr.appendChild(tdBatch);

    // 4. Status
    const tdStatus = document.createElement("td");
    const select = document.createElement("select");
    const meta = getStatusMeta(client.status);
    select.className = `status-select ${meta.cssClass}`;
    select.setAttribute("aria-label", `Status de ${client.name}`);
    for (const st of STATUS_LIST) {
      const opt = document.createElement("option");
      opt.value = st.value;
      opt.textContent = st.value;
      if (st.value === client.status) opt.selected = true;
      select.appendChild(opt);
    }
    select.addEventListener("change", (e) => {
      client.status = e.target.value;
      saveClients("Status atualizado");
      renderAll();
    });
    tdStatus.appendChild(select);
    tr.appendChild(tdStatus);

    // 5. Acesso & Rede
    const tdNet = document.createElement("td");
    const netBox = document.createElement("div");
    netBox.className = "net-info";

    if (client.url) {
      const link = document.createElement("a");
      link.className = "net-link";
      link.href = client.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = client.url;
      netBox.appendChild(link);
    }

    const ipParts = [];
    if (client.ipPrivate) ipParts.push(`VM: ${client.ipPrivate}`);
    if (client.ipPublic) ipParts.push(`Púb: ${client.ipPublic}`);
    if (ipParts.length > 0) {
      const ips = document.createElement("span");
      ips.className = "net-ips";
      ips.textContent = ipParts.join(" · ");
      netBox.appendChild(ips);
    } else if (!client.url) {
      const emptyNet = document.createElement("span");
      emptyNet.className = "muted";
      emptyNet.textContent = "VM pendente";
      netBox.appendChild(emptyNet);
    }
    tdNet.appendChild(netBox);
    tr.appendChild(tdNet);

    // 6. Observações (edição inline)
    const tdNotes = document.createElement("td");
    const notesArea = document.createElement("textarea");
    notesArea.className = "notes-input";
    notesArea.rows = 2;
    notesArea.placeholder = "Adicionar observação...";
    notesArea.setAttribute("aria-label", `Observações de ${client.name}`);
    notesArea.value = client.notes || "";
    notesArea.addEventListener("change", (e) => {
      client.notes = e.target.value.trim();
      saveClients("Observação salva");
    });
    tdNotes.appendChild(notesArea);
    tr.appendChild(tdNotes);

    // 7. Ações
    const tdActions = document.createElement("td");
    tdActions.className = "col-actions";
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary";
    editBtn.textContent = "Editar";
    editBtn.addEventListener("click", () => openEditDialog(client.id));
    tdActions.appendChild(editBtn);
    tr.appendChild(tdActions);

    return tr;
  }

  function renderGroupSection(sectionEl, countEl, tbodyEl, items) {
    tbodyEl.innerHTML = "";
    sectionEl.hidden = items.length === 0;
    countEl.textContent = String(items.length);
    for (const client of items) {
      tbodyEl.appendChild(createClientRow(client));
    }
  }

  function renderTable() {
    const list = getFilteredClients();
    const activeList = list.filter((c) => c.status !== COMPLETED_STATUS && c.status !== CANCELLED_STATUS);
    const completedList = list.filter((c) => c.status === COMPLETED_STATUS);
    const cancelledList = list.filter((c) => c.status === CANCELLED_STATUS);

    el.tbody.innerHTML = "";
    el.activeCount.textContent = String(activeList.length);
    el.activeTableWrapper.hidden = activeList.length === 0;
    el.emptyState.hidden = activeList.length > 0 || completedList.length > 0 || cancelledList.length > 0;

    for (const client of activeList) {
      el.tbody.appendChild(createClientRow(client));
    }

    renderGroupSection(el.completedSection, el.completedCount, el.completedTbody, completedList);
    renderGroupSection(el.cancelledSection, el.cancelledCount, el.cancelledTbody, cancelledList);
  }

  function renderAll() {
    renderSummary();
    renderTable();
  }

  function openNewDialog() {
    el.dialogTitle.textContent = "Novo Cliente";
    el.clientForm.reset();
    el.fieldId.value = "";
    el.fieldBatch.value = filterBatch === "2027" ? "2027" : "2026";
    el.fieldDeadline.value = el.fieldBatch.value === "2027" ? "2027" : "31/12/2026";
    el.fieldStatus.value = "Não iniciado";
    el.btnDialogDelete.hidden = true;
    el.dialog.showModal();
  }

  function openEditDialog(id) {
    const client = clients.find((c) => c.id === id);
    if (!client) return;

    el.dialogTitle.textContent = `Editar: ${client.name}`;
    el.fieldId.value = client.id;
    el.fieldName.value = client.name || "";
    el.fieldExtensions.value = client.extensions ?? "";
    el.fieldBatch.value = client.batch || "2026";
    el.fieldDeadline.value = client.deadline || "";
    el.fieldStatus.value = client.status || "Não iniciado";
    el.fieldUrl.value = client.url || "";
    el.fieldIpPrivate.value = client.ipPrivate || "";
    el.fieldIpNetwork.value = client.ipNetwork || "";
    el.fieldMask.value = client.mask || "";
    el.fieldGateway.value = client.gateway || "";
    el.fieldIpPublic.value = client.ipPublic || "";
    el.fieldNotes.value = client.notes || "";
    el.btnDialogDelete.hidden = false;
    el.dialog.showModal();
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    const id = el.fieldId.value;
    const payload = {
      id: id || `cli-${Date.now()}`,
      name: el.fieldName.value.trim(),
      extensions: el.fieldExtensions.value ? Number(el.fieldExtensions.value) : 0,
      batch: el.fieldBatch.value,
      deadline: el.fieldDeadline.value.trim(),
      status: el.fieldStatus.value,
      url: el.fieldUrl.value.trim(),
      ipPrivate: el.fieldIpPrivate.value.trim(),
      ipNetwork: el.fieldIpNetwork.value.trim(),
      mask: el.fieldMask.value.trim(),
      gateway: el.fieldGateway.value.trim(),
      ipPublic: el.fieldIpPublic.value.trim(),
      notes: el.fieldNotes.value.trim(),
    };

    if (!payload.name) return;

    if (id) {
      const idx = clients.findIndex((c) => c.id === id);
      if (idx !== -1) clients[idx] = payload;
      saveClients("Cliente atualizado");
    } else {
      clients.unshift(payload);
      saveClients("Cliente adicionado");
    }

    el.dialog.close("saved");
    renderAll();
  }

  function handleDeleteClient() {
    const id = el.fieldId.value;
    if (!id) return;
    const client = clients.find((c) => c.id === id);
    if (!client) return;
    if (!confirm(`Excluir "${client.name}" da lista?`)) return;

    clients = clients.filter((c) => c.id !== id);
    saveClients("Cliente excluído");
    el.dialog.close("deleted");
    renderAll();
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(clients, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `migracoes-voip-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCsv() {
    const headers = [
      "Cliente",
      "Ramais",
      "Periodo",
      "Prazo",
      "Status",
      "URL Yeastar",
      "IP Privado",
      "IP Rede",
      "Mascara",
      "Gateway",
      "IP Publico",
      "Observacoes",
    ];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = clients.map((c) =>
      [
        c.name,
        c.extensions,
        c.batch,
        c.deadline,
        c.status,
        c.url,
        c.ipPrivate,
        c.ipNetwork,
        c.mask,
        c.gateway,
        c.ipPublic,
        c.notes,
      ]
        .map(escapeCsv)
        .join(";")
    );
    const csv = "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `migracoes-voip-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error("Formato inválido");
        clients = parsed;
        saveClients("Backup importado");
        renderAll();
      } catch {
        alert("Arquivo JSON inválido. Verifique o arquivo selecionado.");
      }
    };
    reader.readAsText(file);
  }

  // Theme toggle (follows modern-web-guidance dark-mode-toggle)
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const systemDark = () => matchMedia("(prefers-color-scheme: dark)").matches;

    el.themeToggle.addEventListener("click", () => {
      let currentStored = null;
      try {
        currentStored = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {}

      const rendered = currentStored || (systemDark() ? "dark" : "light");
      const target = rendered === "dark" ? "light" : "dark";
      const systemPref = systemDark() ? "dark" : "light";

      if (target === systemPref) {
        try {
          localStorage.removeItem(THEME_STORAGE_KEY);
        } catch {}
        meta.content = "light dark";
      } else {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, target);
        } catch {}
        meta.content = target;
      }
    });

    window.addEventListener("storage", (e) => {
      if (e.key === THEME_STORAGE_KEY) {
        meta.content = e.newValue ?? "light dark";
      }
    });
  }

  // Fallback light dismiss for <dialog closedby="any">
  function initDialogLightDismissFallback() {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dlg of [el.dialog, el.syncDialog]) {
        let pressedOutside = false;
        dlg.addEventListener("pointerdown", (e) => {
          pressedOutside = outside(e, dlg);
        });
        dlg.addEventListener("pointerup", (e) => {
          if (pressedOutside && outside(e, dlg)) dlg.close();
        });
      }
    }
  }

  // Event listeners
  el.filterSearch.addEventListener("input", (e) => {
    filterSearch = e.target.value;
    renderTable();
  });

  el.filterBatch.addEventListener("change", (e) => {
    filterBatch = e.target.value;
    renderAll();
  });

  el.filterStatus.addEventListener("change", (e) => {
    filterStatus = e.target.value;
    renderAll();
  });

  function clearFilters() {
    filterSearch = "";
    filterBatch = "all";
    filterStatus = "all";
    el.filterSearch.value = "";
    el.filterBatch.value = "all";
    el.filterStatus.value = "all";
    renderAll();
  }

  el.btnClearFilters.addEventListener("click", clearFilters);
  el.btnEmptyClear.addEventListener("click", clearFilters);
  el.btnNewClient.addEventListener("click", openNewDialog);
  el.clientForm.addEventListener("submit", handleFormSubmit);
  el.btnDialogCancel.addEventListener("click", () => el.dialog.close("cancel"));
  el.btnDialogDelete.addEventListener("click", handleDeleteClient);
  el.dialog.addEventListener("close", () => {
    el.dialog.returnValue = "";
  });

  el.fieldBatch.addEventListener("change", (e) => {
    if (!el.fieldId.value) {
      el.fieldDeadline.value = e.target.value === "2027" ? "2027" : "31/12/2026";
    }
  });

  el.btnResetData.addEventListener("click", () => {
    if (!confirm("Restaurar a lista inicial de clientes? Alterações locais não exportadas serão perdidas.")) {
      return;
    }
    clients = cloneInitial();
    saveClients("Lista inicial restaurada");
    renderAll();
  });

  el.btnExportJson.addEventListener("click", exportJson);
  el.btnExportCsv.addEventListener("click", exportCsv);
  el.inputImportJson.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) importJson(file);
    e.target.value = "";
  });

  el.btnSyncGithub.addEventListener("click", () => syncToGitHub());
  el.btnConfigGithub.addEventListener("click", openSyncDialog);
  el.btnSyncCancel.addEventListener("click", () => el.syncDialog.close("cancel"));
  el.syncDialog.addEventListener("close", () => {
    el.syncDialog.returnValue = "";
  });
  el.btnSyncDisconnect.addEventListener("click", () => {
    if (!confirm("Remover o token do GitHub deste navegador?")) return;
    localStorage.removeItem(SYNC_CONFIG_KEY);
    el.syncDialog.close("disconnected");
    setSaveStatus("Desconectado da Nuvem");
  });
  el.syncForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const cfg = {
      owner: el.syncOwner.value.trim(),
      repo: el.syncRepo.value.trim(),
      branch: el.syncBranch.value.trim() || "main",
      auto: el.syncAuto.value,
      token: el.syncToken.value.trim(),
    };
    localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(cfg));
    el.syncDialog.close("saved");
    if (localStorage.getItem(DIRTY_KEY) === "1") {
      await syncToGitHub();
    } else {
      await loadFromCloud();
    }
  });

  initThemeToggle();
  initDialogLightDismissFallback();
  renderAll();
  loadFromCloud();
})();
