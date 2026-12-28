const form = document.getElementById('form-entrada');
const campoTitulo = document.getElementById('titulo');
const campoData = document.getElementById('data');
const campoDescricao = document.getElementById('descricao');
const lista = document.getElementById('lista');
const avisoVazio = document.getElementById('aviso-vazio');
const btnInstalar = document.getElementById('btn-instalar');

// pega o que já foi salvo, ou começa com a lista vazia
let entradas = JSON.parse(localStorage.getItem('entradas')) || [];

function salvar() {
  localStorage.setItem('entradas', JSON.stringify(entradas));
}

function preencherDataDeHoje() {
  const hoje = new Date();
  // toISOString usa UTC e à noite mostraria o dia seguinte
  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  campoData.value = `${ano}-${mes}-${dia}`;
}

// 2026-12-28 -> 28/12/2026
function formatarData(data) {
  return data.split('-').reverse().join('/');
}

function mostrarEntradas() {
  lista.innerHTML = '';
  avisoVazio.hidden = entradas.length > 0;

  // as mais recentes aparecem primeiro
  const ordenadas = [...entradas].sort((a, b) => b.data.localeCompare(a.data) || b.id - a.id);

  ordenadas.forEach((entrada) => {
    const item = document.createElement('li');

    const titulo = document.createElement('h3');
    titulo.textContent = entrada.titulo;

    const data = document.createElement('span');
    data.textContent = formatarData(entrada.data);

    const descricao = document.createElement('p');
    descricao.textContent = entrada.descricao;

    const botao = document.createElement('button');
    botao.type = 'button';
    botao.textContent = 'Remover';
    botao.className = 'btn-remover';
    botao.addEventListener('click', () => removerEntrada(entrada.id));

    item.append(titulo, data, descricao, botao);
    lista.appendChild(item);
  });
}

function removerEntrada(id) {
  if (!confirm('Quer mesmo remover essa entrada?')) return;

  entradas = entradas.filter((entrada) => entrada.id !== id);
  salvar();
  mostrarEntradas();
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const titulo = campoTitulo.value.trim();
  const descricao = campoDescricao.value.trim();

  // o required deixa passar campo só com espaços
  if (!titulo || !descricao) {
    alert('Preencha o título e a descrição.');
    return;
  }

  entradas.push({
    id: Date.now(),
    titulo,
    descricao,
    data: campoData.value
  });

  salvar();
  mostrarEntradas();
  form.reset();
  preencherDataDeHoje();
});

// instalação do app
let eventoInstalacao = null;

window.addEventListener('beforeinstallprompt', (evento) => {
  evento.preventDefault();
  eventoInstalacao = evento;
  btnInstalar.hidden = false;
});

btnInstalar.addEventListener('click', async () => {
  if (!eventoInstalacao) return;

  eventoInstalacao.prompt();
  await eventoInstalacao.userChoice;

  // o evento só pode ser usado uma vez
  eventoInstalacao = null;
  btnInstalar.hidden = true;
});

window.addEventListener('appinstalled', () => {
  btnInstalar.hidden = true;
});

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .catch((erro) => console.log('Erro ao registrar o service worker:', erro));
}

preencherDataDeHoje();
mostrarEntradas();
