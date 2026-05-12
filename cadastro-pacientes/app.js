// ─── CONFIGURAÇÃO DO SUPABASE ────────────────────────────────────────────────
// Substitua pelos valores do seu projeto em supabase.com → Settings → API
const SUPABASE_URL = 'https://SEU_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'SUA_ANON_KEY_AQUI';

const { createClient } = supabase;
const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ─── TABS ────────────────────────────────────────────────────────────────────
function showTab(tab) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));

  document.getElementById('tab-' + tab).classList.add('active');
  event.target.classList.add('active');

  if (tab === 'lista') carregarPacientes();
}

// ─── MÁSCARA DE CELULAR ───────────────────────────────────────────────────────
document.getElementById('celular').addEventListener('input', function () {
  let v = this.value.replace(/\D/g, '');
  if (v.length > 11) v = v.slice(0, 11);
  if (v.length > 6) v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  this.value = v;
});

// ─── CADASTRAR PACIENTE ───────────────────────────────────────────────────────
document.getElementById('formCadastro').addEventListener('submit', async function (e) {
  e.preventDefault();

  const nome    = document.getElementById('nome').value.trim();
  const celular = document.getElementById('celular').value.trim();
  const email   = document.getElementById('email').value.trim();
  const btn     = document.getElementById('btnCadastrar');
  const msg     = document.getElementById('mensagem');

  btn.disabled = true;
  btn.textContent = 'Cadastrando...';
  msg.className = 'mensagem oculto';

  const { error } = await client
    .from('pacientes')
    .insert([{ nome, celular, email }]);

  if (error) {
    exibirMensagem('erro',
      error.code === '23505'
        ? 'Este e-mail já está cadastrado.'
        : 'Erro ao cadastrar: ' + error.message
    );
  } else {
    exibirMensagem('sucesso', `Paciente "${nome}" cadastrado com sucesso!`);
    document.getElementById('formCadastro').reset();
  }

  btn.disabled = false;
  btn.textContent = 'Cadastrar Paciente';
});

function exibirMensagem(tipo, texto) {
  const msg = document.getElementById('mensagem');
  msg.textContent = texto;
  msg.className = 'mensagem ' + tipo;
  setTimeout(() => { msg.className = 'mensagem oculto'; }, 5000);
}

// ─── LISTAR PACIENTES ─────────────────────────────────────────────────────────
async function carregarPacientes() {
  const lista = document.getElementById('lista-pacientes');
  const total = document.getElementById('total-pacientes');
  lista.innerHTML = '<p class="empty">Carregando...</p>';

  const { data, error } = await client
    .from('pacientes')
    .select('*')
    .order('criado_em', { ascending: false });

  if (error) {
    lista.innerHTML = '<p class="empty">Erro ao carregar pacientes.</p>';
    return;
  }

  total.textContent = `${data.length} paciente${data.length !== 1 ? 's' : ''} cadastrado${data.length !== 1 ? 's' : ''}`;

  if (data.length === 0) {
    lista.innerHTML = '<p class="empty">Nenhum paciente cadastrado ainda.</p>';
    return;
  }

  lista.innerHTML = data.map(p => `
    <div class="paciente-card">
      <div class="paciente-nome">${p.nome}</div>
      <div class="paciente-info">
        <span>📱 ${p.celular}</span>
        <span>✉️ ${p.email}</span>
      </div>
    </div>
  `).join('');
}
