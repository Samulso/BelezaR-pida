// ===== VARIÁVEIS GLOBAIS =====
let servicoParaEditar = null;

// ===== FUNÇÕES PRINCIPAIS =====
function buscarServicos() {
  return JSON.parse(localStorage.getItem('servicos') || '[]');
}

function salvarServicos(servicosData) {
  localStorage.setItem('servicos', JSON.stringify(servicosData));
}

function gerarId() {
  return Date.now() + Math.random().toString(36).substr(2, 9);
}

// Criar HTML para um serviço
function criarCardServico(servico) {
  return `
    <div class="caixa-servico" data-id="${servico.id}">
      <div class="imagem-servico">
        <img src="${servico.imagem}" alt="${servico.nome}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
      </div>
      <div class="textos text-start w-75">
        <p><strong>Nome:</strong> ${servico.nome}</p>
        <p><strong>Preço:</strong> ${servico.preco}</p>
      </div>
      <div class="icon">
        <a href="#" class="icona btn-editar" data-id="${servico.id}" data-bs-toggle="modal" data-bs-target="#modalEdicao">
          <i class="bi bi-pencil-square"></i>
        </a>
        <a href="#" class="icona btn-excluir" data-id="${servico.id}">
          <i class="bi bi-trash"></i>
        </a>
      </div>
    </div>
  `;
}

// Exibir todos os serviços na tela
function exibirServicos() {
  const lista = document.getElementById('listaServicos');
  const servicosData = buscarServicos();
  
  // Limpar a lista
  lista.innerHTML = '';
  
  if (servicosData.length === 0) {
    lista.innerHTML = '<p class="text-center" style="color: #666; margin-top: 50px; font-size: 1.5rem;">Nenhum serviço cadastrado.</p>';
    return
  }
  
  servicosData.forEach(servico => {
    lista.insertAdjacentHTML('beforeend', criarCardServico(servico));
  });
}

// Adicionar novo serviço
function adicionarServico(dados) {
  const servicosData = buscarServicos();
  
  const novoServico = {
    id: gerarId(),
    nome: dados.nome,
    preco: dados.preco,
    imagem: dados.imagem,
    dataCadastro: new Date().toISOString()
  };
  
  servicosData.push(novoServico);
  salvarServicos(servicosData);
  exibirServicos();
  
  return novoServico;
}

// Atualizar dados do serviço
function atualizarServico(id, novosDados) {
  const servicosData = buscarServicos();
  const index = servicosData.findIndex(serv => serv.id === id);
  
  if (index !== -1) {
    servicosData[index] = {
      ...servicosData[index],
      nome: novosDados.nome,
      preco: novosDados.preco,
      imagem: novosDados.imagem,
      dataAtualizacao: new Date().toISOString()
    };
    
    salvarServicos(servicosData);
    exibirServicos();
    return true;
  }
  
  return false;
}

// Excluir serviço
function excluirServico(id) {
  const servicosData = buscarServicos();
  const servicosFiltrados = servicosData.filter(serv => serv.id !== id);
  
  salvarServicos(servicosFiltrados);
  exibirServicos();
}

// Buscar serviço por ID
function buscarServicoPorId(id) {
  const servicosData = buscarServicos();
  return servicosData.find(serv => serv.id === id);
}

// ===== FUNÇÕES DO MODAL =====
function abrirModalCadastro() {
  const modal = document.getElementById('modalCadastro');
  modal.style.display = 'flex';
}

function fecharModalCadastro() {
  const modal = document.getElementById('modalCadastro');
  const form = document.getElementById('formCadastro');
  const preview = document.getElementById('image-preview');
  
  modal.style.display = 'none';
  form.reset();
  
  // Reset preview
  preview.innerHTML = `
    <i class="fas fa-image"></i>
    <span>Clique para adicionar imagem</span>
  `;
}

function abrirModalEdicao(id) {
  const servico = buscarServicoPorId(id);
  
  if (!servico) {
    alert('Serviço não encontrado!');
    return;
  }
  
  // Preencher campos do modal
  document.getElementById('editServicoId').value = servico.id;
  document.getElementById('editNome').value = servico.nome;
  document.getElementById('editPreco').value = servico.preco;
  
  // Mostrar imagem atual no preview
  const editPreview = document.getElementById('edit-image-preview');
  editPreview.innerHTML = `<img src="${servico.imagem}" alt="Preview" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">`;
  
  servicoParaEditar = id;
}

// ===== MÁSCARAS DE FORMATAÇÃO =====
function mascaraPreco(input) {
  let valor = input.value.replace(/\D/g, '');
  
  if (valor.length === 0) {
    input.value = '';
    return;
  }
  
  valor = valor.padStart(3, '0');
  
  let reais = valor.slice(0, -2);
  let centavos = valor.slice(-2);
  
  reais = reais.replace(/^0+/, '') || '0';
  reais = reais.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  
  input.value = `R$ ${reais},${centavos}`;
}

// ===== VALIDAÇÕES =====
function validarPreco(preco) {
  const precoLimpo = preco.replace(/[R$\s.]/g, '').replace(',', '.');
  const valor = parseFloat(precoLimpo);
  return !isNaN(valor) && valor > 0;
}

// ===== FUNÇÃO PARA CONVERTER ARQUIVO EM BASE64 =====
function converterParaBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM carregado - iniciando aplicação');
  
  // Limpar qualquer conteúdo que possa estar interferindo
  const lista = document.getElementById('listaServicos');
  if (lista) {
    lista.innerHTML = '';
  }
  
  exibirServicos();
  
  // ===== EVENT LISTENERS MODAL CADASTRO =====
  const btnAdd = document.getElementById('btnAdd');
  const modalCadastro = document.getElementById('modalCadastro');
  const btnFechar = document.getElementById('fecharModal');
  const btnCancelar = document.getElementById('btnCancelar');
  const formCadastro = document.getElementById('formCadastro');
  
  console.log('Botão Add:', btnAdd); // Debug
  console.log('Modal Cadastro:', modalCadastro); // Debug
  
  if (btnAdd) {
    btnAdd.onclick = function(e) {
      e.preventDefault();
      console.log('Botão + clicado!'); // Debug
      abrirModalCadastro();
    };
  } else {
    console.error('Botão btnAdd não encontrado!');
  }
  
  if (btnFechar) {
    btnFechar.onclick = fecharModalCadastro;
  }
  
  if (btnCancelar) {
    btnCancelar.onclick = fecharModalCadastro;
  }
  
  window.onclick = (e) => {
    if (e.target === modalCadastro) {
      fecharModalCadastro();
    }
  };

  // ===== UPLOAD DE IMAGEM NO CADASTRO =====
  const imageInput = document.getElementById("imagem");
  const imagePreview = document.getElementById("image-preview");

  imagePreview.addEventListener("click", () => {
    imageInput.click();
  });

  imageInput.addEventListener("change", async function(event) {
    const file = event.target.files[0];
    
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem.');
        return;
      }
      
      try {
        const base64 = await converterParaBase64(file);
        const img = document.createElement('img');
        img.src = base64;
        img.alt = "Preview da imagem";
        img.style.cssText = "width: 100%; height: 100%; object-fit: cover; border-radius: 8px; display: block;";
        
        imagePreview.innerHTML = '';
        imagePreview.appendChild(img);
        
        img.onerror = function() {
          imagePreview.innerHTML = `
            <i class="fas fa-exclamation-triangle" style="color: #ff6b6b; font-size: 2rem; margin-bottom: 10px;"></i>
            <span style="color: #ff6b6b;">Erro ao carregar imagem</span>
          `;
        };
      } catch (error) {
        console.error('Erro ao processar imagem:', error);
        alert('Erro ao processar a imagem. Tente novamente.');
      }
    }
  });

  // ===== UPLOAD DE IMAGEM NA EDIÇÃO =====
  const editImageInput = document.getElementById("editImagemFile");
  const editImagePreview = document.getElementById("edit-image-preview");

  editImagePreview.addEventListener("click", () => {
    editImageInput.click();
  });

  editImageInput.addEventListener("change", async function(event) {
    const file = event.target.files[0];
    
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Por favor, selecione apenas arquivos de imagem.');
        return;
      }
      
      try {
        const base64 = await converterParaBase64(file);
        const img = document.createElement('img');
        img.src = base64;
        img.alt = "Preview da imagem";
        img.style.cssText = "width: 100%; height: 100%; object-fit: cover; border-radius: 8px; display: block;";
        
        editImagePreview.innerHTML = '';
        editImagePreview.appendChild(img);
      } catch (error) {
        console.error('Erro ao processar imagem:', error);
        alert('Erro ao processar a imagem. Tente novamente.');
      }
    }
  });
  
  // ===== ENVIO DO FORMULÁRIO DE CADASTRO =====
  formCadastro.onsubmit = async (e) => {
    e.preventDefault();
    
    const dados = {
      nome: formCadastro.nome.value.trim(),
      preco: formCadastro.preco.value.trim(),
    };
    
    // Validações
    if (!dados.nome || !dados.preco) {
      alert('Por favor, preencha todos os campos!');
      return;
    }
    
    if (!validarPreco(dados.preco)) {
      alert('Por favor, insira um preço válido!');
      return;
    }

    // Verificar se tem imagem
    const file = imageInput.files[0];
    if (!file) {
      alert('Por favor, selecione uma imagem!');
      return;
    }

    try {
      // Converter imagem para base64
      dados.imagem = await converterParaBase64(file);
    } catch (error) {
      alert('Erro ao processar a imagem. Tente novamente.');
      return;
    }
    
    // Verificar se serviço já existe
    const servicosData = buscarServicos();
    const servicoJaExiste = servicosData.some(serv => 
      serv.nome.toLowerCase() === dados.nome.toLowerCase()
    );
    
    if (servicoJaExiste) {
      alert('Já existe um serviço cadastrado com este nome!');
      return;
    }
    
    const novoServico = adicionarServico(dados);
    alert(`Serviço "${novoServico.nome}" adicionado com sucesso!`);
    fecharModalCadastro();
  };
  
  // ===== EVENT LISTENERS MODAL EDIÇÃO =====
  const btnSalvarEdicao = document.getElementById('btnSalvarEdicao');
  
  btnSalvarEdicao.onclick = async () => {
    if (!servicoParaEditar) {
      alert('Erro: Serviço não identificado!');
      return;
    }
    
    const dados = {
      nome: document.getElementById('editNome').value.trim(),
      preco: document.getElementById('editPreco').value.trim(),
    };
    
    if (!dados.nome || !dados.preco) {
      alert('Por favor, preencha todos os campos!');
      return;
    }
    
    if (!validarPreco(dados.preco)) {
      alert('Por favor, insira um preço válido!');
      return;
    }

    // Verificar se uma nova imagem foi selecionada
    const file = editImageInput.files[0];
    if (file) {
      try {
        dados.imagem = await converterParaBase64(file);
      } catch (error) {
        alert('Erro ao processar a imagem. Tente novamente.');
        return;
      }
    } else {
      // Se não há nova imagem, manter a atual
      const servicoAtual = buscarServicoPorId(servicoParaEditar);
      dados.imagem = servicoAtual.imagem;
    }
    
    // Verificar se serviço já existe (exceto o atual)
    const servicosData = buscarServicos();
    const servicoJaExiste = servicosData.some(serv => 
      serv.id !== servicoParaEditar && 
      serv.nome.toLowerCase() === dados.nome.toLowerCase()
    );
    
    if (servicoJaExiste) {
      alert('Já existe outro serviço cadastrado com este nome!');
      return;
    }
    
    const sucesso = atualizarServico(servicoParaEditar, dados);
    
    if (sucesso) {
      alert('Serviço atualizado com sucesso!');
      
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalEdicao'));
      if (modal) modal.hide();
      
      servicoParaEditar = null;
    } else {
      alert('Erro ao atualizar serviço!');
    }
  };
  
  // ===== EVENT LISTENERS GERAIS =====
  document.addEventListener('click', (e) => {
    if (e.target.closest('.btn-editar')) {
      const id = e.target.closest('.btn-editar').dataset.id;
      abrirModalEdicao(id);
    }
    
    if (e.target.closest('.btn-excluir')) {
      const id = e.target.closest('.btn-excluir').dataset.id;
      const servico = buscarServicoPorId(id);
      
      if (servico && confirm(`Tem certeza que deseja excluir "${servico.nome}"?`)) {
        excluirServico(id);
        alert('Serviço excluído com sucesso!');
      }
    }
  });
  
  // ===== MÁSCARAS DE INPUT =====
  const inputPrecoCadastro = document.getElementById('preco');
  if (inputPrecoCadastro) {
    inputPrecoCadastro.oninput = () => mascaraPreco(inputPrecoCadastro);
  }
  
  const inputPrecoEdicao = document.getElementById('editPreco');
  if (inputPrecoEdicao) {
    inputPrecoEdicao.oninput = () => mascaraPreco(inputPrecoEdicao);
  }
});