document.addEventListener('DOMContentLoaded', () => {
  const btnAdd = document.getElementById('btnAdd');
  const modal = document.getElementById('modalCadastro');
  const btnFechar = document.getElementById('fecharModal');
  const btnCancelar = document.getElementById('btnCancelar');
  const form = document.getElementById('formCadastro');
  const lista = document.getElementById('listaProfissionais');

  // Abre o modal
  btnAdd.onclick = () => {
    modal.style.display = 'flex';
  };

  // Fecha modal e reseta formulário
  btnFechar.onclick = fecharModal;
  btnCancelar.onclick = fecharModal;

  function fecharModal() {
    modal.style.display = 'none';
    form.reset();
  }

  // Fecha modal clicando fora do conteúdo
  window.onclick = (e) => {
    if (e.target === modal) {
      fecharModal();
    }
  };

  // Função para criar a caixinha e adicionar à lista
  function adicionarProfissional(nome, telefone, cpf) {
    const caixa = document.createElement('div');
    caixa.classList.add('caixa-profissional');

    caixa.innerHTML = `
      <p><strong>Nome:</strong> ${nome}</p>
      <p><strong>Telefone:</strong> ${telefone}</p>
      <p><strong>CPF:</strong> ${cpf}</p>
    `;

    lista.appendChild(caixa);
  }

  // Quando o formulário for enviado
  form.onsubmit = (e) => {
    e.preventDefault();

    const nome = form.nome.value.trim();
    const telefone = form.telefone.value.trim();
    const cpf = form.cpf.value.trim();

    // Adiciona na tela
    adicionarProfissional(nome, telefone, cpf);

    alert(`Profissional "${nome}" adicionado com sucesso!`);

    fecharModal();
  };
});
