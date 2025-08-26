// ===== VARIÁVEIS GLOBAIS =====
let profissionalParaEditar = null;

// ===== FUNÇÕES PRINCIPAIS =====

// Buscar todos os profissionais do localStorage
function buscarProfissionais() {
  return JSON.parse(localStorage.getItem('profissionais') || '[]');
}

// Salvar profissionais no localStorage
function salvarProfissionais(profissionais) {
  localStorage.setItem('profissionais', JSON.stringify(profissionais));
}

// Gerar ID único para cada profissional
function gerarId() {
  return Date.now() + Math.random().toString(36).substr(2, 9);
}

// Criar HTML para um profissional
function criarCardProfissional(profissional) {
  return `
  
    <div class="caixa-profissional" data-id="${profissional.id}">
    <div class="textos text-start w-75">
      <p><strong>Nome:</strong> ${profissional.nome}</p>
      <p><strong>Telefone:</strong> ${profissional.telefone}</p>
      <p><strong>CPF:</strong> ${profissional.cpf}</p>
      </div>
      <div class="icon">
        <a href="#" class="icona btn-editar" data-id="${profissional.id}" data-bs-toggle="modal" data-bs-target="#modalEdicao">
          <i class="bi bi-pencil-square"></i>
        </a>
        <a href="#" class="icona btn-excluir" data-id="${profissional.id}">
          <i class="bi bi-trash"></i>
        </a>
      </div>
    </div>
  `;
}

// Exibir todos os profissionais na tela
function exibirProfissionais() {
  const lista = document.getElementById('listaProfissionais');
  const profissionais = buscarProfissionais();
  
  lista.innerHTML = '';
  
  if (profissionais.length === 0) {
    lista.innerHTML = '<p class="text-center" style="color: #666; margin-top: 50px; font-size: 1.5rem;">Nenhum profissional cadastrado.</p>';
    return;
  }
  
  profissionais.forEach(profissional => {
    lista.insertAdjacentHTML('beforeend', criarCardProfissional(profissional));
  });
}

// Adicionar novo profissional
function adicionarProfissional(dados) {
  const profissionais = buscarProfissionais();
  
  const novoProfissional = {
    id: gerarId(),
    nome: dados.nome,
    telefone: dados.telefone,
    cpf: dados.cpf,
    dataCadastro: new Date().toISOString()
  };
  
  profissionais.push(novoProfissional);
  salvarProfissionais(profissionais);
  exibirProfissionais();
  
  return novoProfissional;
}

// Atualizar dados do profissional
function atualizarProfissional(id, novosDados) {
  const profissionais = buscarProfissionais();
  const index = profissionais.findIndex(prof => prof.id === id);
  
  if (index !== -1) {
    profissionais[index] = {
      ...profissionais[index],
      nome: novosDados.nome,
      telefone: novosDados.telefone,
      cpf: novosDados.cpf,
      dataAtualizacao: new Date().toISOString()
    };
    
    salvarProfissionais(profissionais);
    exibirProfissionais();
    return true;
  }
  
  return false;
}

// Excluir profissional
function excluirProfissional(id) {
  const profissionais = buscarProfissionais();
  const profissionaisFiltrados = profissionais.filter(prof => prof.id !== id);
  
  salvarProfissionais(profissionaisFiltrados);
  exibirProfissionais();
}

// Buscar profissional por ID
function buscarProfissionalPorId(id) {
  const profissionais = buscarProfissionais();
  return profissionais.find(prof => prof.id === id);
}

// ===== FUNÇÕES DO MODAL =====

// Abrir modal de cadastro
function abrirModalCadastro() {
  const modal = document.getElementById('modalCadastro');
  modal.style.display = 'flex';
}

// Fechar modal de cadastro
function fecharModalCadastro() {
  const modal = document.getElementById('modalCadastro');
  const form = document.getElementById('formCadastro');
  
  modal.style.display = 'none';
  form.reset();
}

// Abrir modal de edição
function abrirModalEdicao(id) {
  const profissional = buscarProfissionalPorId(id);
  
  if (!profissional) {
    alert('Profissional não encontrado!');
    return;
  }
  
  // Preencher campos do modal
  document.getElementById('editProfissionalId').value = profissional.id;
  document.getElementById('editNome').value = profissional.nome;
  document.getElementById('editTelefone').value = profissional.telefone;
  document.getElementById('editCpf').value = profissional.cpf;
  
  profissionalParaEditar = id;
}

// ===== MÁSCARAS DE FORMATAÇÃO =====

function mascararTelefone(input) {
  let value = input.value.replace(/\D/g, '');
  
  if (value.length > 11) value = value.slice(0, 11);
  
  if (value.length > 10) {
    value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
  } else if (value.length > 6) {
    value = value.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
  } else if (value.length > 2) {
    value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
  } else if (value.length > 0) {
    value = value.replace(/^(\d*)/, '($1');
  }
  
  input.value = value;
}

function aplicarMascaraCPF(input) {
  let valor = input.value.replace(/\D/g, '');
  
  if (valor.length > 11) valor = valor.slice(0, 11);
  
  valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
  valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
  valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  
  input.value = valor;
}

// ===== VALIDAÇÕES =====

function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, '');
  return cpf.length === 11;
}

function validarTelefone(telefone) {
  const numeros = telefone.replace(/\D/g, '');
  return numeros.length >= 10;
}

// ===== INICIALIZAÇÃO =====

document.addEventListener('DOMContentLoaded', () => {
  // Exibir profissionais ao carregar a página
  exibirProfissionais();
  
  // ===== EVENT LISTENERS MODAL CADASTRO =====
  
  const btnAdd = document.getElementById('btnAdd');
  const modalCadastro = document.getElementById('modalCadastro');
  const btnFechar = document.getElementById('fecharModal');
  const btnCancelar = document.getElementById('btnCancelar');
  const formCadastro = document.getElementById('formCadastro');
  
  // Abrir modal de cadastro
  btnAdd.onclick = abrirModalCadastro;
  
  // Fechar modal de cadastro
  btnFechar.onclick = fecharModalCadastro;
  btnCancelar.onclick = fecharModalCadastro;
  
  // Fechar modal clicando fora
  window.onclick = (e) => {
    if (e.target === modalCadastro) {
      fecharModalCadastro();
    }
  };
  
  // Envio do formulário de cadastro
  formCadastro.onsubmit = (e) => {
    e.preventDefault();
    
    const dados = {
      nome: formCadastro.nome.value.trim(),
      telefone: formCadastro.telefone.value.trim(),
      cpf: formCadastro.cpf.value.trim()
    };
    
    // Validações
    if (!dados.nome || !dados.telefone || !dados.cpf) {
      alert('Por favor, preencha todos os campos!');
      return;
    }
    
    if (!validarTelefone(dados.telefone)) {
      alert('Por favor, insira um telefone válido!');
      return;
    }
    
    if (!validarCPF(dados.cpf)) {
      alert('Por favor, insira um CPF válido!');
      return;
    }
    
    // Verificar se CPF já existe
    const profissionais = buscarProfissionais();
    const cpfJaExiste = profissionais.some(prof => 
      prof.cpf.replace(/\D/g, '') === dados.cpf.replace(/\D/g, '')
    );
    
    if (cpfJaExiste) {
      alert('Já existe um profissional cadastrado com este CPF!');
      return;
    }
    
    // Adicionar profissional
    const novoProfissional = adicionarProfissional(dados);
    alert(`Profissional "${novoProfissional.nome}" adicionado com sucesso!`);
    fecharModalCadastro();
  };
  
  // ===== EVENT LISTENERS MODAL EDIÇÃO =====
  
  const btnSalvarEdicao = document.getElementById('btnSalvarEdicao');
  
  btnSalvarEdicao.onclick = () => {
    if (!profissionalParaEditar) {
      alert('Erro: Profissional não identificado!');
      return;
    }
    
    const dados = {
      nome: document.getElementById('editNome').value.trim(),
      telefone: document.getElementById('editTelefone').value.trim(),
      cpf: document.getElementById('editCpf').value.trim()
    };
    
    // Validações
    if (!dados.nome || !dados.telefone || !dados.cpf) {
      alert('Por favor, preencha todos os campos!');
      return;
    }
    
    if (!validarTelefone(dados.telefone)) {
      alert('Por favor, insira um telefone válido!');
      return;
    }
    
    if (!validarCPF(dados.cpf)) {
      alert('Por favor, insira um CPF válido!');
      return;
    }
    
    // Verificar se CPF já existe (exceto o atual)
    const profissionais = buscarProfissionais();
    const cpfJaExiste = profissionais.some(prof => 
      prof.id !== profissionalParaEditar && 
      prof.cpf.replace(/\D/g, '') === dados.cpf.replace(/\D/g, '')
    );
    
    if (cpfJaExiste) {
      alert('Já existe outro profissional cadastrado com este CPF!');
      return;
    }
    
    // Atualizar profissional
    const sucesso = atualizarProfissional(profissionalParaEditar, dados);
    
    if (sucesso) {
      alert('Profissional atualizado com sucesso!');
      
      // Fechar modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalEdicao'));
      if (modal) modal.hide();
      
      profissionalParaEditar = null;
    } else {
      alert('Erro ao atualizar profissional!');
    }
  };
  
  // ===== EVENT LISTENERS GERAIS =====
  
  // Delegação de eventos para botões dinâmicos
  document.addEventListener('click', (e) => {
    // Botão editar
    if (e.target.closest('.btn-editar')) {
      const id = e.target.closest('.btn-editar').dataset.id;
      abrirModalEdicao(id);
    }
    
    // Botão excluir
    if (e.target.closest('.btn-excluir')) {
      const id = e.target.closest('.btn-excluir').dataset.id;
      const profissional = buscarProfissionalPorId(id);
      
      if (profissional && confirm(`Tem certeza que deseja excluir "${profissional.nome}"?`)) {
        excluirProfissional(id);
        alert('Profissional excluído com sucesso!');
      }
    }
  });
  
  // ===== MÁSCARAS DE INPUT =====
  
  // Máscara de telefone no cadastro
  const inputTelefoneCadastro = document.getElementById('telefone');
  if (inputTelefoneCadastro) {
    inputTelefoneCadastro.oninput = () => mascararTelefone(inputTelefoneCadastro);
  }
  
  // Máscara de CPF no cadastro
  const inputCpfCadastro = document.getElementById('cpf');
  if (inputCpfCadastro) {
    inputCpfCadastro.oninput = () => aplicarMascaraCPF(inputCpfCadastro);
  }
  
  // Máscara de telefone na edição
  const inputTelefoneEdicao = document.getElementById('editTelefone');
  if (inputTelefoneEdicao) {
    inputTelefoneEdicao.oninput = () => mascararTelefone(inputTelefoneEdicao);
  }
  
  // Máscara de CPF na edição
  const inputCpfEdicao = document.getElementById('editCpf');
  if (inputCpfEdicao) {
    inputCpfEdicao.oninput = () => aplicarMascaraCPF(inputCpfEdicao);
  }
});