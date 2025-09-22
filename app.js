let amigos = []; 

function agregarAmigo() {
  const input = document.getElementById('amigo');
  const nombre = input.value.trim();

  if (!nombre) {
    alert('Por favor, inserte un nombre.');
    input.focus();
    return;
  }

  amigos.push(nombre);
  renderListaAmigos();          

  input.value = '';
  input.focus();

  const listaResultado = document.getElementById('resultado');
  if (listaResultado) listaResultado.innerHTML = '';
}

function renderListaAmigos() {
  const lista = document.getElementById('listaAmigos');
  lista.innerHTML = ''; 

  for (let i = 0; i < amigos.length; i++) {
    const li = document.createElement('li');
    li.textContent = amigos[i];
    lista.appendChild(li);
  }
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert('No hay amigos para sortear. Agrega al menos uno.');
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const ganador = amigos[indiceAleatorio];

  const listaResultado = document.getElementById('resultado');
  listaResultado.innerHTML = `<li>${ganador}</li>`;
}
