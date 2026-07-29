/* ======================================================
   SPIKECLUB SPORTS SYSTEM - LOGIC & INTERACTIONS (2026)
   ====================================================== */

const state = {
  currentTab: 'home',
  currentUser: {
    id: 'user_1',
    name: 'Mariana Lima',
    handle: '@mari_voley',
    position: 'Levantadora',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    totalPoints: 280
  },
  activeGroupId: 'group_1',
  groups: [
    {
      id: 'group_1',
      name: 'Liga Sorocaba de Vôlei',
      code: 'LIGA-SOR-2025',
      creatorId: 'user_1',
      pixKey: '15998877665 (Celular)',
      gameFee: 25.00,
      members: [
        { id: 'user_1', name: 'Mariana Lima', handle: '@mari_voley', position: 'Levantadora', role: 'admin', points: 280, games: 18, wins: 14, paid: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' },
        { id: 'user_2', name: 'Gabriel Ramos', handle: '@gabriel_voley', position: 'Ponteiro', role: 'member', points: 425, games: 22, wins: 19, paid: true, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
        { id: 'user_3', name: 'Lucas Silva', handle: '@lucas_oposto', position: 'Oposto', role: 'member', points: 340, games: 16, wins: 12, paid: true, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
        { id: 'user_4', name: 'Bruno Costa', handle: '@bruno_central', position: 'Central', role: 'member', points: 310, games: 15, wins: 10, paid: false, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150' },
        { id: 'user_5', name: 'Camila Torres', handle: '@camila_libero', position: 'Líbero', role: 'member', points: 295, games: 14, wins: 9, paid: true, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' }
      ]
    },
    {
      id: 'group_2',
      name: 'Liga Areia Vôlei Campinas',
      code: 'AREIA-CPS-88',
      creatorId: 'user_2',
      pixKey: '19988776655 (CPF)',
      gameFee: 30.00,
      members: [
        { id: 'user_2', name: 'Gabriel Ramos', handle: '@gabriel_voley', position: 'Ponteiro', role: 'admin', points: 510, games: 14, wins: 12, paid: true, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' },
        { id: 'user_1', name: 'Mariana Lima', handle: '@mari_voley', position: 'Levantadora', role: 'member', points: 190, games: 10, wins: 7, paid: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' }
      ]
    }
  ],
  fixtures: [
    { id: 'fix_8', title: 'Rodada Sorocaba #8', date: 'Quinta, 30/Jul • 20:00', status: 'AGENDADO', court: 'Quadra 1', sets: ['- x -'] },
    { id: 'fix_7', title: 'Rodada Sorocaba #7', date: 'Terça, 28/Jul • 20:00', status: 'FINALIZADO', court: 'Quadra 1', sets: ['25x21', '23x25', '15x11'], winner: 'Time Laranja', mvp: 'Gabriel Ramos' },
    { id: 'fix_6', title: 'Rodada Sorocaba #6', date: 'Quinta, 23/Jul • 20:00', status: 'FINALIZADO', court: 'Quadra 2', sets: ['25x19', '25x22'], winner: 'Time Azul', mvp: 'Mariana Lima' }
  ],
  notifications: [
    { id: 1, title: 'Escalação da Rodada #8 Pronta!', desc: 'Sorteio realizado para a quadra.', time: 'há 10 min', unread: true },
    { id: 2, title: '+15 Pontos Atribuídos!', desc: 'Organizador elegeu você como MVP da rodada.', time: 'há 2h', unread: true }
  ],
  presenceStatus: {}
};

document.addEventListener('DOMContentLoaded', () => {
  updateUserUI();
  updateGroupContextUI();
  renderTeamsLineup();
  renderFixturesList();
  renderRankingList();
  renderPaymentsList();
  renderGroupsList();
  renderNotificationsList();
  checkStandaloneAndInstallPrompt();
});

function checkStandaloneAndInstallPrompt() {
  const isStandalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches;
  const isDismissed = localStorage.getItem('spikeclub_install_dismissed') === 'true';
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  if (!isStandalone && isIOS && !isDismissed) {
    const banner = document.getElementById('ios-install-banner');
    if (banner) banner.classList.remove('hidden');
  }
}

function dismissInstallBanner() {
  const banner = document.getElementById('ios-install-banner');
  if (banner) banner.classList.add('hidden');
  localStorage.setItem('spikeclub_install_dismissed', 'true');
}

function getActiveGroup() {
  return state.groups.find(g => g.id === state.activeGroupId) || state.groups[0];
}

function isCurrentUserAdminInActiveGroup() {
  const group = getActiveGroup();
  return group.creatorId === state.currentUser.id;
}

function updateGroupContextUI() {
  const group = getActiveGroup();

  const leagueSubName = document.getElementById('league-sub-name');
  const activePlayers = document.getElementById('league-active-players');
  const headerGroupName = document.getElementById('header-active-group-name');
  const organizerPixKey = document.getElementById('organizer-pix-key');

  if (leagueSubName) leagueSubName.textContent = group.name;
  if (activePlayers) activePlayers.textContent = group.members.length;
  if (headerGroupName) headerGroupName.textContent = group.name.replace('Liga ', '');
  if (organizerPixKey) organizerPixKey.textContent = group.pixKey;

  renderAttendeesManageList();
  renderMembersFullList();
  renderPaymentsList();
}

function selectActiveGroup(groupId) {
  state.activeGroupId = groupId;
  updateGroupContextUI();
  renderGroupsList();
  renderRankingList();
  showToast(`Liga alterada para "${getActiveGroup().name}"`);
}

function switchTab(tabId) {
  state.currentTab = tabId;

  document.querySelectorAll('.screen-view').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(`screen-${tabId}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const activeNav = document.getElementById(`nav-${tabId}`);
  if (activeNav) activeNav.classList.add('active');

  const brandEl = document.getElementById('header-brand');
  const titleEl = document.getElementById('screen-title');
  const backBtn = document.getElementById('back-btn');

  if (tabId === 'home') {
    brandEl.classList.remove('hidden');
    titleEl.classList.add('hidden');
    backBtn.classList.add('hidden');
  } else {
    brandEl.classList.add('hidden');
    titleEl.classList.remove('hidden');
    backBtn.classList.remove('hidden');

    const titlesMap = {
      'jogos': 'Súmulas',
      'ranking': 'Tabela',
      'financeiro': 'Caixa',
      'perfil': 'Perfil',
      'admin': 'Organizador',
      'grupos': 'Ligas',
      'notificacoes': 'Notificações',
      'jogador-detalhe': 'Perfil',
      'gerenciar-sessao': 'Súmula Ativa',
      'gerenciar-membros': 'Elenco'
    };
    titleEl.textContent = titlesMap[tabId] || 'SpikeClub';
  }

  const bodyContainer = document.getElementById('screen-container');
  if (bodyContainer) bodyContainer.scrollTop = 0;
}

function goBackScreen() { switchTab('home'); }

function renderTeamsLineup() {
  const container = document.getElementById('teams-lineup-grid');
  if (!container) return;

  const group = getActiveGroup();
  const teamOrange = group.members.slice(0, 3);
  const teamBlue = group.members.slice(3, 5);

  container.innerHTML = `
    <div class="team-column orange-border">
      <div class="team-head">
        <span>Time Laranja</span>
        <span>${teamOrange.length}</span>
      </div>
      <div class="team-members-list">
        ${teamOrange.map(m => `
          <div class="member-item-mini" onclick="openPlayerDetail('${m.id}')">
            <img src="${m.avatar}" alt="${escapeHtml(m.name)}">
            <span>${escapeHtml(m.name)}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="team-column blue-border">
      <div class="team-head">
        <span>Time Azul</span>
        <span>${teamBlue.length}</span>
      </div>
      <div class="team-members-list">
        ${teamBlue.map(m => `
          <div class="member-item-mini" onclick="openPlayerDetail('${m.id}')">
            <img src="${m.avatar}" alt="${escapeHtml(m.name)}">
            <span>${escapeHtml(m.name)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function generateRandomTeams() {
  renderTeamsLineup();
  showToast('Sorteio de equipes refeito!');
}

function renderFixturesList() {
  const container = document.getElementById('fixtures-list');
  if (!container) return;

  container.innerHTML = state.fixtures.map(f => `
    <div class="card">
      <div class="card-top">
        <span class="card-status-label">${escapeHtml(f.status)}</span>
        <span class="card-date-label">${escapeHtml(f.date)}</span>
      </div>
      <h3 class="fixture-headline">${escapeHtml(f.title)}</h3>
      <p class="fixture-location">${escapeHtml(f.court)}</p>

      ${f.winner ? `
        <div class="match-score-row">
          <span class="team-lbl">Vencedor: ${escapeHtml(f.winner)}</span>
          <strong class="score-num text-orange">${f.sets.join(' • ')}</strong>
        </div>
      ` : `
        <button class="btn btn-secondary btn-block mt-8" onclick="switchTab('home')">Ver Súmula</button>
      `}
    </div>
  `).join('');
}

function renderRankingList() {
  const container = document.getElementById('ranking-list');
  if (!container) return;

  const group = getActiveGroup();

  container.innerHTML = group.members.map((m, idx) => `
    <div class="table-row" onclick="openPlayerDetail('${m.id}')">
      <span class="rank-idx">${idx + 1}</span>
      <div class="player-info-cell">
        <img src="${m.avatar}" alt="${escapeHtml(m.name)}">
        <div>
          <strong>${escapeHtml(m.name)}</strong>
          <div style="font-size:10px; color:var(--text-secondary);">${escapeHtml(m.position)}</div>
        </div>
      </div>
      <span>${m.games || 12}</span>
      <span>${m.wins || 10}</span>
      <span class="pts-cell">${m.points}</span>
    </div>
  `).join('');
}

function renderPaymentsList() {
  const container = document.getElementById('payments-status-list');
  if (!container) return;

  const group = getActiveGroup();

  container.innerHTML = group.members.map(m => `
    <div class="payment-item-row">
      <div class="user-flex-info">
        <img src="${m.avatar}" style="width:28px; height:28px; border-radius:50%; object-fit:cover;" alt="${escapeHtml(m.name)}">
        <div>
          <strong style="font-size:12px;">${escapeHtml(m.name)}</strong>
          <div style="font-size:10px; color:var(--text-secondary);">R$ ${group.gameFee.toFixed(2)}</div>
        </div>
      </div>
      <button class="${m.paid ? 'status-btn-paid' : 'status-btn-pending'}" onclick="togglePaymentStatus('${m.id}')">
        ${m.paid ? 'PAGO' : 'PENDENTE'}
      </button>
    </div>
  `).join('');
}

function togglePaymentStatus(userId) {
  const group = getActiveGroup();
  const member = group.members.find(m => m.id === userId);
  if (member) {
    member.paid = !member.paid;
    renderPaymentsList();
    showToast(`Status de ${member.name}: ${member.paid ? 'PAGO' : 'PENDENTE'}`);
  }
}

function copyPixKey() {
  const group = getActiveGroup();
  navigator.clipboard.writeText(group.pixKey).then(() => {
    showToast(`Chave PIX "${group.pixKey}" copiada!`);
  }).catch(() => {
    showToast(`Chave PIX: ${group.pixKey}`);
  });
}

function openPlayerDetail(userId) {
  const group = getActiveGroup();
  let user = group.members.find(m => m.id === userId) || state.currentUser;

  document.getElementById('detail-player-avatar').src = user.avatar;
  document.getElementById('detail-player-name').textContent = user.name;
  document.getElementById('detail-player-handle').textContent = user.handle || '@atleta';
  document.getElementById('detail-player-position').textContent = user.position;
  document.getElementById('detail-player-pts').textContent = user.points;

  const adminActions = document.getElementById('admin-player-detail-actions');
  if (adminActions) {
    if (isCurrentUserAdminInActiveGroup() && user.id !== state.currentUser.id) {
      adminActions.classList.remove('hidden');
    } else {
      adminActions.classList.add('hidden');
    }
  }

  switchTab('jogador-detalhe');
}

function renderNotificationsList() {
  const container = document.getElementById('notifications-list');
  const dot = document.getElementById('unread-dot');
  if (!container) return;

  const hasUnread = state.notifications.some(n => n.unread);
  if (dot) {
    if (hasUnread) dot.classList.remove('hidden');
    else dot.classList.add('hidden');
  }

  container.innerHTML = state.notifications.map(n => `
    <div class="card" style="margin-bottom:10px; padding:12px;">
      <strong style="font-size:13px; color:var(--text-primary); display:block;">${escapeHtml(n.title)}</strong>
      <p style="font-size:12px; color:var(--text-secondary); margin-top:2px;">${escapeHtml(n.desc)}</p>
      <span style="font-size:10px; color:var(--text-muted);">${escapeHtml(n.time)}</span>
    </div>
  `).join('');
}

function markAllNotificationsRead() {
  state.notifications.forEach(n => n.unread = false);
  renderNotificationsList();
  showToast('Notificações lidas.');
}

function renderAttendeesManageList() {
  const container = document.getElementById('attendees-manage-list');
  if (!container) return;

  const group = getActiveGroup();
  container.innerHTML = group.members.slice(0, 4).map(m => `
    <div class="manage-row">
      <div class="user-flex-info">
        <img src="${m.avatar}" style="width:28px; height:28px; border-radius:50%; object-fit:cover;" alt="${escapeHtml(m.name)}">
        <span style="font-size:13px; font-weight:600;">${escapeHtml(m.name)}</span>
      </div>
      <label class="toggle-switch">
        <input type="checkbox" checked onchange="showToast('Súmula atualizada!')">
        <span class="slider"></span>
      </label>
    </div>
  `).join('');
}

function renderMembersFullList() {
  const container = document.getElementById('members-full-list');
  if (!container) return;

  const group = getActiveGroup();
  const isAdmin = isCurrentUserAdminInActiveGroup();

  container.innerHTML = group.members.map(m => `
    <div class="manage-row">
      <div class="user-flex-info">
        <img src="${m.avatar}" style="width:28px; height:28px; border-radius:50%; object-fit:cover;" alt="${escapeHtml(m.name)}">
        <div>
          <strong style="font-size:13px; display:block;">${escapeHtml(m.name)}</strong>
          <span style="font-size:10px; color:var(--text-secondary);">${escapeHtml(m.position)}</span>
        </div>
      </div>
      ${isAdmin && m.id !== state.currentUser.id ? `
        <button class="btn btn-sm btn-secondary danger-btn" onclick="removeMember('${m.id}')">Remover</button>
      ` : `
        <span style="font-size:10px; font-weight:800; color:var(--primary);">Organizador</span>
      `}
    </div>
  `).join('');
}

function renderGroupsList() {
  const container = document.getElementById('groups-list');
  if (!container) return;

  container.innerHTML = state.groups.map(g => {
    const isActive = g.id === state.activeGroupId;
    const isAdmin = g.creatorId === state.currentUser.id;

    return `
      <div class="card" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <div>
          <h3 style="font-size:15px; font-weight:800; color:var(--text-primary);">${escapeHtml(g.name)}</h3>
          <span style="font-size:11px; color:var(--text-secondary);">${g.members.length} Atletas • ${isAdmin ? 'Organizador' : 'Atleta'}</span>
        </div>
        ${isActive ? `
          <span style="font-size:11px; font-weight:800; color:var(--primary);">Ativo</span>
        ` : `
          <button class="btn btn-sm btn-secondary" onclick="selectActiveGroup('${g.id}')">Selecionar</button>
        `}
      </div>
    `;
  }).join('');
}

function copyGroupInviteCode() {
  const group = getActiveGroup();
  navigator.clipboard.writeText(group.code).then(() => {
    showToast(`Código "${group.code}" copiado!`);
  }).catch(() => {
    showToast(`Código: ${group.code}`);
  });
}

function removeMember(userId) {
  const group = getActiveGroup();
  group.members = group.members.filter(m => m.id !== userId);
  renderMembersFullList();
  renderRankingList();
  showToast('Atleta removido.');
}

function cancelActiveSession() {
  showToast('Rodada cancelada.');
  switchTab('jogos');
}

function togglePresence(btnId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;

  state.presenceStatus[btnId] = !state.presenceStatus[btnId];
  const isConfirmed = state.presenceStatus[btnId];

  if (isConfirmed) {
    btn.classList.add('confirmed');
    btn.querySelector('.btn-text').textContent = 'Presença Registrada!';
    showToast('Presença confirmada na súmula!');
  } else {
    btn.classList.remove('confirmed');
    btn.querySelector('.btn-text').textContent = 'Confirmar Presença na Súmula';
    showToast('Presença removida.');
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

function openCreateGroupModal() { openModal('modal-create-group'); }
function submitCreateGroup() {
  const nameInput = document.getElementById('group-name-input').value.trim();
  const codeInput = document.getElementById('group-code-input').value.trim();

  if (!nameInput) {
    showToast('Informe o nome da liga.');
    return;
  }

  const newGroup = {
    id: 'group_' + Date.now(),
    name: nameInput,
    code: codeInput || ('LIGA-' + Math.floor(1000 + Math.random() * 9000)),
    creatorId: state.currentUser.id,
    pixKey: '15998877665 (PIX)',
    gameFee: 25.00,
    members: [
      { id: state.currentUser.id, name: state.currentUser.name, handle: state.currentUser.handle, position: state.currentUser.position, role: 'admin', points: state.currentUser.totalPoints, avatar: state.currentUser.avatar, paid: true }
    ]
  };

  state.groups.push(newGroup);
  state.activeGroupId = newGroup.id;
  updateGroupContextUI();
  renderGroupsList();
  renderRankingList();
  closeModal('modal-create-group');
  showToast(`Liga "${nameInput}" criada!`);
  switchTab('admin');
}

function openJoinGroupModal() { openModal('modal-join-group'); }
function submitJoinGroup() {
  const code = document.getElementById('join-code-input').value.trim();
  if (!code) {
    showToast('Insira o código de acesso.');
    return;
  }

  closeModal('modal-join-group');
  showToast(`Inscrito na liga via código "${code}"!`);
  switchTab('grupos');
}

function openEditProfileModal() {
  document.getElementById('edit-name').value = state.currentUser.name;
  document.getElementById('edit-handle').value = state.currentUser.handle;
  document.getElementById('edit-position').value = state.currentUser.position;
  openModal('modal-edit-profile');
}

function saveProfileChanges() {
  state.currentUser.name = document.getElementById('edit-name').value;
  state.currentUser.handle = document.getElementById('edit-handle').value;
  state.currentUser.position = document.getElementById('edit-position').value;

  updateUserUI();
  closeModal('modal-edit-profile');
  showToast('Dados salvos!');
}

function updateUserUI() {
  document.getElementById('profile-user-name').textContent = state.currentUser.name;
  document.getElementById('profile-user-handle').textContent = state.currentUser.handle;
  document.getElementById('profile-user-role').textContent = state.currentUser.position;
  document.getElementById('profile-total-pts').textContent = state.currentUser.totalPoints;
}

function openGivePointsModal(playerName) {
  state.targetPointPlayer = playerName;
  document.getElementById('modal-target-player').textContent = playerName;
  openModal('modal-give-points');
}

function submitPoints() {
  const amount = parseInt(document.getElementById('points-amount').value, 10) || 15;

  if (state.targetPointPlayer === 'Mariana Lima') {
    state.currentUser.totalPoints += amount;
    updateUserUI();
  }

  closeModal('modal-give-points');
  showToast(`+${amount} pts atribuídos a ${state.targetPointPlayer}!`);
}

function openCreateGameModal() { openModal('modal-create-game'); }
function submitCreateGame() {
  const title = document.getElementById('game-title-input').value;
  const dateStr = document.getElementById('game-date-input').value;
  const location = document.getElementById('game-location-input').value;

  state.fixtures.unshift({
    id: 'fix_' + Date.now(),
    title: title,
    date: dateStr,
    status: 'AGENDADO',
    court: location,
    sets: ['- x -']
  });

  renderFixturesList();
  closeModal('modal-create-game');
  showToast('Nova rodada criada!');
  switchTab('jogos');
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${escapeHtml(msg)}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 250);
  }, 3000);
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
