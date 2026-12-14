/* Lista completa de tarefas por residente. Fonte: GitHub Projects #8, coleta de 14/12/2026. */
(function () {
  "use strict";
  var DATA = {"Lukas": [["T-001", "Preparar ambiente de desenvolvimento local", "Done", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/1"], ["T-002", "Escrever ADR do contrato", "Done", [5], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/2"], ["T-003", "Modelo de ameaças simplificado", "Done", [6], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/3"], ["T-008", "Ativação da habilitação", "Done", [23], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/12"], ["T-009", "Auditoria e renovação encadeada", "Done", [24], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/13"], ["T-010", "Consulta pública do status atual", "Done", [25], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/14"], ["T-012", "Login, emissão de JWT e guard", "Done", [43], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/16"], ["T-013", "Models de domínio", "Done", [44], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/17"], ["T-021", "Módulo de signers operacionais", "Done", [52], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/33"], ["T-023", "Registro on-chain da ICT pelo backend", "Done", [67], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/35"], ["T-025", "Projeção do evento ICTRegistered", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/37"], ["T-026", "Upload dos documentos da solicitação e hash do conjunto documental", "Done", [53], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/38"], ["T-028", "Compilar packages/shared para a API carregar o pacote em runtime", "Done", [54], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/48"], ["T-030", "Regra de situação da vigência e alerta de vencimento", "Re open", [68], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/58"], ["T-031", "Deploy do contrato na Sepolia com código verificado", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/59"]], "Gabriel": [["T-006", "Vínculo da ICT, quinto erro e registerICT", "Done", [21], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/10"], ["T-007", "Solicitação de habilitação e decisão", "Done", [22], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/11"], ["T-018", "Script de deploy e bootstrap de papéis", "Done", [49], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/30"], ["T-019", "Script de onboarding de ICT e concessão de ICT_ROLE", "Done", [50], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/31"], ["T-024", "Leitor de eventos do contrato com checkpoint", "Done", [69], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/36"], ["T-032", "Script do ciclo completo de uma ICT no Anvil", "Re open", [70], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/60"], ["T-037", "Script do dataset de demonstração com 5 ICTs no Anvil", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/65"]], "Alison": [["T-003", "Modelo de ameaças simplificado", "Done", [6], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/3"], ["T-005", "ADR-002: custódia de chaves e vínculo usuário-conta operacional", "Done", [20], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/9"], ["T-011", "Prisma no Nest, model User e seed", "Done", [27, 41, 40], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/15"], ["T-017", "ABI e bytecode do contrato em packages/shared", "Done", [47], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/29"], ["T-020", "Módulo de leitura pública da chain na API", "Done", [51], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/32"], ["T-022", "Cadastro de ICT off-chain e geração do ictRef", "Done", [55], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/34"], ["T-034", "Documento do dataset de demonstração", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/62"], ["T-035", "Rota pública de status atual da ICT", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/63"], ["T-038", "Rota de alertas de vencimento", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/66"]], "Kaique": [["T-004", "Landing page de apresentação do MVP", "Done", [7], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/4"], ["T-014", "Casca do app com navegação lateral", "Done", [26], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/18"], ["T-015", "Sessão de login, cookie e logout", "Done", [46], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/19"], ["T-016", "Gate de 80% de cobertura dos contratos na CI", "Done", [45], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/28"], ["T-027", "Tela de cadastro de ICT", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/39"], ["T-029", "Tela de envio do PDF da solicitação", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/57"], ["T-033", "Relatório de gás das operações do contrato", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/61"], ["T-036", "Tela pública de consulta de status", "Backlog", [], "https://github.com/residenciaweb3/credenciamento-de-icts-mvp5/issues/64"]]};
  var LABEL = { "Done": ["ok", "Concluída"], "Re open": ["part", "Reaberta"], "Backlog": ["no", "Backlog"] };
  var modal = document.getElementById("member-modal");
  var body = document.getElementById("member-modal-body");
  if (!modal || typeof modal.showModal !== "function") return;
  var opener = null;
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  function close() {
    if (modal.open) modal.close();
    document.documentElement.classList.remove("member-open");
    if (opener) opener.focus({ preventScroll: true });
  }
  document.querySelectorAll("button[data-member]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-member");
      opener = btn;
      body.innerHTML = '<p class="member-modal__eyebrow">Todas as demandas · 14/12/2026</p>' +
        '<h2 class="member-modal__name" id="member-modal-name">' + esc(name) + '</h2><ul class="all-tasks">' +
        DATA[name].map(function (t) {
          var s = LABEL[t[2]] || ["no", t[2]];
          var prs = t[3].length ? "PR " + t[3].map(function (n) { return "#" + n; }).join(", ") : "";
          return '<li><b>' + t[0] + '</b><span>' + esc(t[1]) + '</span><small>' + prs + '</small><span class="pill pill--' + s[0] + '">' + s[1] + "</span></li>";
        }).join("") + "</ul>";
      document.documentElement.classList.add("member-open");
      modal.showModal();
      modal.querySelector(".member-modal__panel").focus({ preventScroll: true });
    });
  });
  modal.querySelector(".member-modal__close").addEventListener("click", close);
  modal.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
  window.addEventListener("keydown", function (e) {
    if (!modal.open) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "Home", "End"].indexOf(e.key) !== -1) e.stopPropagation();
  }, true);
})();
