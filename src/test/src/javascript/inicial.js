// ===== FUNÇÕES PARA GERENCIAR SERVIÇOS =====

// Buscar serviços do localStorage
function buscarServicos() {
  return JSON.parse(localStorage.getItem('servicos') || '[]');
}

// Buscar profissionais do localStorage
function buscarProfissionais() {
  return JSON.parse(localStorage.getItem('profissionais') || '[]');
}

// Criar HTML para um serviço
function criarItemServico(servico) {
  return `
    <li class="item" data-id="${servico.id}">
      <div class="item-image">
        <img src="${servico.imagem}" alt="${servico.nome}">
      </div>
      <div class="item-content">
        <h2 class="item-title">
          ${servico.nome}
        </h2>
        <span class="item-price">
          ${servico.preco}
        </span>
        <button class="button-02" data-servico-id="${servico.id}">
          <h3>Agendar</h3>
        </button>
      </div>
    </li>
  `;
}

// Exibir serviços na página
function exibirServicos() {
  const listaServicos = document.querySelector('.items');
  const noResults = document.getElementById('no_results');
  const servicos = buscarServicos();
  
  // Limpar lista atual (manter apenas o elemento no_results)
  const items = listaServicos.querySelectorAll('.item');
  items.forEach(item => item.remove());
  
  if (servicos.length === 0) {
    // Se não há serviços, mostrar mensagem
    listaServicos.insertAdjacentHTML('afterbegin', `
      <li class="item" style="text-align: center; padding: 40px;">
        <p style="color: #666; font-size: 1.2rem;">Nenhum serviço disponível no momento.</p>
      </li>
    `);
    return;
  }
  
  // Adicionar cada serviço à lista
  servicos.forEach(servico => {
    listaServicos.insertAdjacentHTML('afterbegin', criarItemServico(servico));
  });
  
  // Reativar ScrollReveal para os novos elementos
  if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal().reveal('.item', {
      origin: 'top',
      duration: 550,
      distance: '20%',
      easing: 'ease-out',
      interval: 200,
    });
  }
}

// Popular select de profissionais no modal
function popularProfissionais() {
  const profissionalSelect = document.getElementById('profissional');
  const profissionais = buscarProfissionais();
  
  // Limpar opções existentes (manter apenas a primeira opção vazia)
  profissionalSelect.innerHTML = '<option value="" disabled selected hidden></option>';
  
  if (profissionais.length === 0) {
    profissionalSelect.innerHTML += '<option value="" disabled>Nenhum profissional cadastrado</option>';
    return;
  }
  
  // Adicionar cada profissional como opção
  profissionais.forEach(profissional => {
    const option = document.createElement('option');
    option.value = profissional.id;
    option.textContent = profissional.nome;
    profissionalSelect.appendChild(option);
  });
}

// Atualizar dados do modal com o serviço selecionado
function atualizarModalServico(servicoId) {
  const servicos = buscarServicos();
  const servico = servicos.find(s => s.id === servicoId);
  
  if (!servico) {
    console.error('Serviço não encontrado:', servicoId);
    return;
  }
  
  // Atualizar imagem do modal
  const modalImage = document.querySelector('.modal-item-image img');
  if (modalImage) {
    modalImage.src = servico.imagem;
    modalImage.alt = servico.nome;
  }
  
  // Atualizar título do modal
  const modalTitle = document.querySelector('.modal-item-title');
  if (modalTitle) {
    modalTitle.textContent = servico.nome;
  }
  
  // Atualizar preço do modal
  const modalPrice = document.querySelector('.modal-item-price');
  if (modalPrice) {
    modalPrice.textContent = servico.preco;
  }
}

// ===== LÓGICA DO MODAL =====
const AgendarModal = document.getElementById('AgendarModal');
const modalCloseBtn = AgendarModal.querySelector('.modal-close-btn');

// Event listener para botões de agendar (usando delegação de eventos)
document.addEventListener('click', (event) => {
  if (event.target.closest('.button-02')) {
    const button = event.target.closest('.button-02');
    const servicoId = button.getAttribute('data-servico-id');
    
    if (servicoId) {
      atualizarModalServico(servicoId);
    }
    
    AgendarModal.classList.add('active');
  }
});

modalCloseBtn.addEventListener('click', () => {
    AgendarModal.classList.remove('active');
});

window.addEventListener('click', (event) => {
    if (event.target == AgendarModal) {
        AgendarModal.classList.remove('active');
    }
});

// ===== FORM DE AGENDAR =====
const dataInput = document.getElementById('data-atendimento');
const profContainer = document.getElementById('profissionais-container');
const horariosContainer = document.getElementById('horarios-container');
const profissionalSelect = document.getElementById('profissional');
const horariosDiv = document.querySelector('.horarios');

dataInput.addEventListener('change', () => {
  if (dataInput.value) {
    profContainer.style.display = 'block';
    // Atualizar lista de profissionais sempre que o modal for aberto
    popularProfissionais();
  }
});

profissionalSelect.addEventListener('change', () => {
  if (profissionalSelect.value) {
    horariosContainer.style.display = 'block';

    // Simulando horários (poderia vir de um banco de dados)
    const horarios = ["09:00", "10:30", "13:00", "15:30"];
    horariosDiv.innerHTML = ''; // Limpa os anteriores

    horarios.forEach(hora => {
      const btn = document.createElement('button');
      btn.textContent = hora;
      btn.onclick = () => alert(`Horário escolhido: ${hora}`);
      horariosDiv.appendChild(btn);
    });
  }
});

// ===== BARRA DE PESQUISA =====
const searchInput = document.getElementById('search');

searchInput.addEventListener('input', (event) => {
    const value = formatString(event.target.value);

    const items = document.querySelectorAll('.items .item');
    const noResults = document.getElementById('no_results');

    let hasResults = false;

    if (value != '') {
    items.forEach(item => {
        const itemTitle = item.querySelector('.item-title');
        const itemPrice = item.querySelector('.item-price');
        
        // Verificar se os elementos existem antes de acessar textContent
        if (itemTitle && itemPrice) {
          const itemTitleText = itemTitle.textContent;
          const itemPriceText = itemPrice.textContent;

          if (formatString(itemTitleText).indexOf(value) !== -1 
              || formatString(itemPriceText).indexOf(value) !== -1
          ) {
              item.style.display = 'flex';
              hasResults = true;
          } else {
              item.style.display = 'none';
          }
        }
    })

    if (hasResults) {
        noResults.style.display = 'none';
    } else {
        noResults.style.display = 'block';
    }
  } else {
    items.forEach(item => item.style.display = 'flex');
    noResults.style.display = 'none';
  }
});

function formatString(value) {
    return value
        .trim()
        .toLowerCase() 
        .normalize('NFD') 
        .replace(/[\u0300-\u036f]/g, ''); 
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
  // Carregar e exibir serviços ao carregar a página
  exibirServicos();
  
  // Popular profissionais no modal
  popularProfissionais();
  
  // Ativar ScrollReveal se disponível
  if (typeof ScrollReveal !== 'undefined') {
    ScrollReveal().reveal('.item', {
      origin: 'top',
      duration: 550,
      distance: '20%',
      easing: 'ease-out',
      interval: 200,
    });
  }
});

