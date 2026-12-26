function fn12_escHtmlEsc(valor) {
  return String(valor ?? "-")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fn12_normalizarFoneEsc(valor) {
  var txt = String(valor ?? "-").replace(/\s+/g, " ").trim();
  return txt || "-";
}

function fn12_atualizarAcoesSelecaoEsc() {
  var selecionados = $('#tbodyEscalonamento .chk-escalonamento:checked').length;
  var $btnMassa = $('#btnExcluirSelecionadosEscalonamento');
  if ($btnMassa.length) {
    $btnMassa
      .prop('disabled', selecionados === 0)
      .toggleClass('d-none', selecionados === 0)
      .html(`<i class="fas fa-trash-alt me-1"></i> Excluir selecionados (${selecionados})`);
  }
}

// Renderização da Matriz de Escalonamento (fonte única + nowrap + seleção)
function fn12_renderizarEscalonamento(filtroEmpresa = "TODAS", termoBusca = "") {
  var $tbody = $('#tbodyEscalonamento');
  if ($tbody.length === 0) {
    $tbody = $('.modal.show table tbody, #modalEscalonamento table tbody');
  }
  if ($tbody.length === 0) return;

  $tbody.html('<tr><td colspan="9" class="text-center"><i class="fas fa-spinner fa-spin"></i> Carregando escalonamentos...</td></tr>');

  var dbRef = (typeof db !== "undefined" && db) ? db : firebase.database();

  dbRef.ref("escalonamento").once("value").then(function(snapshot) {
    $tbody.empty();
    var dadosFirebase = snapshot.val();

    if (!dadosFirebase || typeof dadosFirebase !== "object") {
      $tbody.html('<tr><td colspan="9" class="text-center">Nenhum registro encontrado.</td></tr>');
      fn12_atualizarAcoesSelecaoEsc();
      return;
    }

    // Mantém memória e cache local alinhados com o Firebase
    window.dadosEscalonamento = dadosFirebase;
    try {
      localStorage.setItem("escalonamento_local", JSON.stringify(dadosFirebase));
    } catch (e) {}

    var filtroNorm = filtroEmpresa ? String(filtroEmpresa).toUpperCase().trim() : "TODAS";
    var termo = String(termoBusca || "").toLowerCase().trim();
    var todasAsLinhas = [];

    Object.keys(dadosFirebase).forEach(function(key) {
      var item = dadosFirebase[key] || {};
      var empChave = String(key || item.empresa || "-").trim();
      var empresa = String(item.empresa || key || "-").trim();

      if (
        filtroNorm !== "TODAS" &&
        empresa.toUpperCase() !== filtroNorm &&
        empChave.toUpperCase() !== filtroNorm
      ) {
        return;
      }

      var rawNiveis = item.niveis;
      var entradas = Array.isArray(rawNiveis)
        ? rawNiveis.map(function(c, idx) { return { idx: idx, dados: c }; })
        : (rawNiveis && typeof rawNiveis === "object"
            ? Object.keys(rawNiveis).map(function(k) { return { idx: k, dados: rawNiveis[k] }; })
            : [{ idx: null, dados: item }]);

      entradas.forEach(function(entrada) {
        var c = entrada.dados || {};
        var nivel = String(c.nivel || c.cargo || "-").trim() || "-";
        var gestor = String(c.gestor || "-").trim() || "-";
        var cargo = String(c.cargo || "-").trim() || "-";
        var atendimento = String(c.atendimento || c.time || "-").trim() || "-";
        var telefone = fn12_normalizarFoneEsc(c.telefone || c.contato || "-");
        var celular = fn12_normalizarFoneEsc(c.celular || "-");
        var email = String(c.email || "-").trim() || "-";

        if (termo) {
          var textoBusca = (empresa + " " + nivel + " " + gestor + " " + cargo + " " + atendimento + " " + telefone + " " + celular + " " + email).toLowerCase();
          if (!textoBusca.includes(termo)) return;
        }

        todasAsLinhas.push({
          empChave: empChave,
          empresa: empresa,
          index: entrada.idx,
          nivel: nivel,
          gestor: gestor,
          cargo: cargo,
          atendimento: atendimento,
          telefone: telefone,
          celular: celular,
          email: email
        });
      });
    });

    todasAsLinhas.sort(function(a, b) {
      if (a.empresa.toUpperCase() === b.empresa.toUpperCase()) {
        return a.nivel.localeCompare(b.nivel, undefined, { numeric: true, sensitivity: 'base' });
      }
      return a.empresa.localeCompare(b.empresa, undefined, { sensitivity: 'base' });
    });

    todasAsLinhas.forEach(function(reg) {
      var isUrl = /^https?:\/\//i.test(reg.email);
      var linkEmail = isUrl
        ? `<a href="${fn12_escHtmlEsc(reg.email)}" target="_blank" rel="noopener noreferrer" class="badge bg-primary text-decoration-none">Abrir Portal</a>`
        : (reg.email !== '-' ? `<a href="mailto:${fn12_escHtmlEsc(reg.email)}">${fn12_escHtmlEsc(reg.email)}</a>` : '-');

      var temIdx = (reg.index !== null && reg.index !== undefined && String(reg.index) !== "");
      var empEsc = fn12_escHtmlEsc(reg.empChave);
      var idxEsc = fn12_escHtmlEsc(reg.index);

      var acaoHtml = temIdx
        ? `<div class="d-inline-flex align-items-center gap-1">
             <input type="checkbox" class="form-check-input chk-escalonamento m-0" data-emp="${empEsc}" data-idx="${idxEsc}" title="Selecionar registro">
             <button type="button" class="btn btn-sm btn-outline-danger py-0 px-1 btn-excluir-escalonamento d-none" onclick="excluirContatoEscalonamento('${empEsc}', '${idxEsc}')" title="Excluir">
               <i class="fas fa-trash-alt"></i>
             </button>
           </div>`
        : "-";

      var linhaHtml = `
        <tr>
          <td><b>${fn12_escHtmlEsc(reg.empresa)}</b></td>
          <td class="text-center"><span class="badge-nivel badge-nivel-1">${fn12_escHtmlEsc(reg.nivel)}</span></td>
          <td>${fn12_escHtmlEsc(reg.gestor)}</td>
          <td>${fn12_escHtmlEsc(reg.cargo)}</td>
          <td>${fn12_escHtmlEsc(reg.atendimento)}</td>
          <td style="white-space: nowrap;">${fn12_escHtmlEsc(reg.telefone)}</td>
          <td style="white-space: nowrap;">${fn12_escHtmlEsc(reg.celular)}</td>
          <td>${linkEmail}</td>
          <td class="text-center" style="white-space: nowrap;">${acaoHtml}</td>
        </tr>
      `;
      $tbody.append(linhaHtml);
    });

    if (todasAsLinhas.length === 0) {
      $tbody.html('<tr><td colspan="9" class="text-center">Nenhum registro encontrado para os filtros selecionados.</td></tr>');
    }

    $tbody.off('change', '.chk-escalonamento').on('change', '.chk-escalonamento', function() {
      var $chk = $(this);
      $chk.closest('td').find('.btn-excluir-escalonamento').toggleClass('d-none', !$chk.is(':checked'));
      fn12_atualizarAcoesSelecaoEsc();
    });

    fn12_atualizarAcoesSelecaoEsc();
  }).catch(function(err) {
    console.error("Erro ao renderizar:", err);
    $tbody.html('<tr><td colspan="9" class="text-center text-danger">Erro ao carregar dados do Firebase.</td></tr>');
  });
}

// Abertura do formulário de cadastro
function abrirModalFormEscalonamento() {
  $('#formEscalonamento')[0].reset();
  $('#esc_empresa_origem').val('');
  $('#esc_index').val('');
  $('#tituloFormEscalonamento').text('Cadastrar Novo Contato');

  var modalEl = document.getElementById('modalFormEscalonamento');
  var modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
  modalInstance.show();
}

// Evento de exclusão individual de contato
function excluirContatoEscalonamento(empresa, index) {
  if (!confirm(`Deseja remover este registro da empresa ${empresa}?`)) return;

  var dbRef = (typeof db !== "undefined" && db) ? db : firebase.database();
  var refEmp = dbRef.ref("escalonamento/" + empresa);

  refEmp.once("value").then(function(snapshot) {
    var dadosEmpresa = snapshot.val();
    if (!dadosEmpresa) return;

    if (Array.isArray(dadosEmpresa.niveis)) {
      dadosEmpresa.niveis.splice(Number(index), 1);
      return refEmp.set(dadosEmpresa);
    }
    if (dadosEmpresa.niveis && typeof dadosEmpresa.niveis === "object") {
      return refEmp.child("niveis/" + index).remove();
    }
  }).then(function() {
    localStorage.removeItem("escalonamento_local");
    var filtro = $('#filtrosEmpresaEscalonamento button.active').attr('data-emp') || 'TODAS';
    var termo = $('#inputSearchEscalonamento, #buscaEscalonamento').val() || '';
    fn12_renderizarEscalonamento(filtro, termo);
  }).catch(function(err) {
    console.error("Erro ao excluir:", err);
  });
}

// Evento de exclusão em massa dos registros selecionados
function excluirSelecionadosEscalonamento() {
  var $checks = $('#tbodyEscalonamento .chk-escalonamento:checked');
  if ($checks.length === 0) return;

  if (!confirm(`Deseja remover ${$checks.length} registro(s) selecionado(s)?`)) return;

  var porEmpresa = {};
  $checks.each(function() {
    var emp = String($(this).data('emp') || '').trim();
    var idx = $(this).data('idx');
    if (!emp || idx === undefined || idx === '') return;
    if (!porEmpresa[emp]) porEmpresa[emp] = [];
    porEmpresa[emp].push(idx);
  });

  var dbRef = (typeof db !== "undefined" && db) ? db : firebase.database();

  var tarefas = Object.keys(porEmpresa).map(function(emp) {
    var refEmp = dbRef.ref("escalonamento/" + emp);
    var indices = porEmpresa[emp];

    return refEmp.once("value").then(function(snapshot) {
      var dadosEmpresa = snapshot.val();
      if (!dadosEmpresa) return;

      if (Array.isArray(dadosEmpresa.niveis)) {
        var removerSet = new Set(indices.map(function(n) { return Number(n); }));
        dadosEmpresa.niveis = dadosEmpresa.niveis.filter(function(_, i) { return !removerSet.has(i); });
        return refEmp.set(dadosEmpresa);
      }

      if (dadosEmpresa.niveis && typeof dadosEmpresa.niveis === "object") {
        return Promise.all(indices.map(function(k) { return refEmp.child("niveis/" + k).remove(); }));
      }
    });
  });

  Promise.all(tarefas).then(function() {
    localStorage.removeItem("escalonamento_local");
    var filtro = $('#filtrosEmpresaEscalonamento button.active').attr('data-emp') || 'TODAS';
    var termo = $('#inputSearchEscalonamento, #buscaEscalonamento').val() || '';
    fn12_renderizarEscalonamento(filtro, termo);
  }).catch(function(err) {
    console.error("Erro ao excluir selecionados:", err);
  });
}

// Evento de salvamento (preserva demais campos do nó da empresa)
$(document).on('submit', '#formEscalonamento', function(e) {
  e.preventDefault();

  var empresa = $('#esc_empresa').val();
  var novoRegistro = {
    nivel: $('#esc_nivel').val(),
    gestor: $('#esc_gestor').val() || "-",
    cargo: $('#esc_cargo').val() || "-",
    atendimento: $('#esc_atendimento').val() || "-",
    telefone: $('#esc_telefone').val() || "-",
    celular: $('#esc_celular').val() || "-",
    email: $('#esc_email').val() || "-"
  };

  var dbRef = (typeof db !== "undefined" && db) ? db : firebase.database();
  var refEmp = dbRef.ref("escalonamento/" + empresa);

  refEmp.once("value").then(function(snapshot) {
    var dadosEmpresa = snapshot.val() || { empresa: empresa, niveis: [] };
    var listaNiveis = Array.isArray(dadosEmpresa.niveis)
      ? dadosEmpresa.niveis.slice()
      : (dadosEmpresa.niveis && typeof dadosEmpresa.niveis === "object"
          ? Object.values(dadosEmpresa.niveis)
          : []);

    listaNiveis.push(novoRegistro);

    return refEmp.update({
      empresa: dadosEmpresa.empresa || empresa,
      niveis: listaNiveis
    });
  }).then(function() {
    localStorage.removeItem("escalonamento_local");
    var modalEl = document.getElementById('modalFormEscalonamento');
    var modalInstance = bootstrap.Modal.getInstance(modalEl);
    if (modalInstance) modalInstance.hide();

    var filtro = $('#filtrosEmpresaEscalonamento button.active').attr('data-emp') || 'TODAS';
    var termo = $('#inputSearchEscalonamento, #buscaEscalonamento').val() || '';
    fn12_renderizarEscalonamento(filtro, termo);
  }).catch(function(err) {
    console.error("Erro ao salvar:", err);
    alert("Erro ao salvar contato no Firebase.");
  });
});