/* ======================================================
   SPIKECLUB APP - STATE & INTERACTION LOGIC
   ====================================================== */

// App State
const state = {
  currentTab: 'home',
  userRole: 'player', // 'player' | 'admin'
  userProfile: {
    name: 'Mariana Lima',
    handle: '@mari_voley',
    position: 'Levantadora',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    totalPoints: 280,
    rank: 5,
    streak: 6
  },
  presenceStatus: {
    'home-presence-btn': false,
    'session-btn-1': false,
    'session-btn-2': false
  },
  targetPointPlayer: null
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  console.log("SpikeClub Volleyball App Initialized");
  updateUserUI();
});

// 1. Navigation & Screen Switching
function switchTab(tabId) {
  state.currentTab = tabId;

  // Hide all screens
  document.querySelectorAll('.screen-view').forEach(screen => {
    screen.classList.remove('active');
  });

  // Activate target screen
  const targetScreen = document.getElementById(`screen-${tabId}`);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }

  // Update bottom nav items
  document.querySelectorAll('.nav-item').forEach(nav => {
    nav.classList.remove('active');
  });
  const activeNavItem = document.getElementById(`nav-${tabId}`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
  }

  // Header Title & Back Button State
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
      'ranking': '🏆 Ranking Geral',
      'perfil': '👤 Seu Perfil',
      'presenca': '📅 Presença nos Jogos',
      'admin': '🛡️ Painel Admin'
    };
    titleEl.textContent = titlesMap[tabId] || 'SpikeClub';
  }

  // Scroll content to top
  const container = document.getElementById('screen-container');
  if (container) container.scrollTop = 0;
}

function goBackScreen() {
  switchTab('home');
}

// 2. Role Toggle (Player vs Admin)
function toggleUserRole() {
  state.userRole = state.userRole === 'player' ? 'admin' : 'player';
  
  const roleIndicator = document.querySelector('.role-indicator');
  const adminHeaderBadge = document.getElementById('admin-header-badge');

  if (state.userRole === 'admin') {
    roleIndicator.className = 'role-indicator admin-mode';
    roleIndicator.textContent = '★ Admin Mode';
    adminHeaderBadge.classList.remove('hidden');
    showToast('🔑 Modo Administrador ativado! Acesso liberado ao Painel.');
    switchTab('admin');
  } else {
    roleIndicator.className = 'role-indicator player-mode';
    roleIndicator.textContent = '● Jogador';
    adminHeaderBadge.classList.add('hidden');
    showToast('👤 Modo Jogador ativado.');
    switchTab('home');
  }
}

// 3. Presence Confirmation System
function togglePresence(btnId) {
  const btn = document.getElementById(btnId);
  if (!btn) return;

  state.presenceStatus[btnId] = !state.presenceStatus[btnId];
  const isConfirmed = state.presenceStatus[btnId];

  const btnText = btn.querySelector('.btn-text');

  if (isConfirmed) {
    btn.classList.add('confirmed');
    if (btnText) btnText.textContent = 'Presença Confirmada!';
    showToast('✅ Presença confirmada no jogo! Até a quadra!');
  } else {
    btn.classList.remove('confirmed');
    if (btnText) btnText.textContent = 'Confirmar Presença';
    showToast('ℹ️ Presença cancelada.');
  }

  // Sync state across identical presence buttons if needed
  if (btnId === 'home-presence-btn' || btnId === 'session-btn-1') {
    const otherId = btnId === 'home-presence-btn' ? 'session-btn-1' : 'home-presence-btn';
    const otherBtn = document.getElementById(otherId);
    if (otherBtn) {
      state.presenceStatus[otherId] = isConfirmed;
      if (isConfirmed) {
        otherBtn.classList.add('confirmed');
        const otText = otherBtn.querySelector('.btn-text');
        if (otText) otText.textContent = 'Presença Confirmada!';
      } else {
        otherBtn.classList.remove('confirmed');
        const otText = otherBtn.querySelector('.btn-text');
        if (otText) otText.textContent = 'Confirmar Presença';
      }
    }
  }
}

// 4. Feed & Likes
function toggleLike(btn) {
  const isLiked = btn.classList.contains('liked');
  const countSpan = btn.querySelector('.like-count');
  let currentCount = parseInt(countSpan.textContent, 10);

  if (isLiked) {
    btn.classList.remove('liked');
    btn.querySelector('svg').setAttribute('fill', 'none');
    btn.querySelector('svg').setAttribute('stroke', 'currentColor');
    countSpan.textContent = currentCount - 1;
  } else {
    btn.classList.add('liked');
    btn.querySelector('svg').setAttribute('fill', 'currentColor');
    btn.querySelector('svg').setAttribute('stroke', 'none');
    countSpan.textContent = currentCount + 1;
  }
}

// 5. Modal Controllers
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

function openNewPostModal() {
  openModal('modal-post');
}

function submitNewPost() {
  const textarea = document.getElementById('new-post-text');
  const text = textarea.value.trim();

  if (!text) {
    showToast('⚠️ Digite um texto para publicar.');
    return;
  }

  const feedList = document.getElementById('feed-list');
  const newPostArticle = document.createElement('article');
  newPostArticle.className = 'card post-card';
  newPostArticle.innerHTML = `
    <div class="post-header">
      <img src="${state.userProfile.avatar}" alt="Você" class="post-avatar">
      <div class="post-author-info">
        <span class="author-name">${state.userProfile.name} (Você)</span>
        <span class="author-tag">${state.userProfile.handle} • ${state.userProfile.position}</span>
      </div>
      <span class="post-time">agora mesmo</span>
    </div>
    <p class="post-text">${escapeHtml(text)}</p>
    <div class="post-footer">
      <button class="like-btn" onclick="toggleLike(this)">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        <span class="like-count">0</span>
      </button>
      <span class="comment-count-text">💬 0 comentários</span>
    </div>
  `;

  feedList.prepend(newPostArticle);
  textarea.value = '';
  closeModal('modal-post');
  showToast('🚀 Post publicado no feed do SpikeClub!');
}

function handleImageSelect(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const previewImg = document.getElementById('img-preview-tag');
      const placeholder = document.getElementById('upload-placeholder');
      previewImg.src = e.target.result;
      previewImg.classList.remove('hidden');
      placeholder.classList.add('hidden');
    };
    reader.readAsDataURL(file);
  }
}

// 6. Profile Editing
function openEditProfileModal() {
  document.getElementById('edit-name').value = state.userProfile.name;
  document.getElementById('edit-handle').value = state.userProfile.handle;
  document.getElementById('edit-position').value = state.userProfile.position;
  openModal('modal-edit-profile');
}

function saveProfileChanges() {
  state.userProfile.name = document.getElementById('edit-name').value;
  state.userProfile.handle = document.getElementById('edit-handle').value;
  state.userProfile.position = document.getElementById('edit-position').value;

  updateUserUI();
  closeModal('modal-edit-profile');
  showToast('✨ Perfil atualizado com sucesso!');
}

function updateUserUI() {
  // Update Profile Tab
  document.getElementById('profile-user-name').textContent = state.userProfile.name;
  document.getElementById('profile-user-handle').textContent = state.userProfile.handle;
  document.getElementById('profile-user-role').textContent = state.userProfile.position;
  document.getElementById('profile-total-pts').textContent = state.userProfile.totalPoints;
}

// 7. Admin Functionalities
function notifyAdminAction(msg) {
  showToast('🛡️ Admin: ' + msg);
}

function openGivePointsModal(playerName) {
  state.targetPointPlayer = playerName;
  document.getElementById('modal-target-player').textContent = playerName;
  openModal('modal-give-points');
}

function submitPoints() {
  const amount = parseInt(document.getElementById('points-amount').value, 10) || 10;
  const reason = document.getElementById('points-reason').value;

  if (state.targetPointPlayer === 'Mariana Lima' || state.targetPointPlayer === 'Mariana Lima (Você)') {
    const oldScore = state.userProfile.totalPoints;
    state.userProfile.totalPoints += amount;
    animateCountUp('profile-total-pts', oldScore, state.userProfile.totalPoints);
  }

  closeModal('modal-give-points');
  showToast(`⭐ +${amount} pontos concedidos a ${state.targetPointPlayer} por "${reason}"!`);
}

function openCreateGameModal() {
  openModal('modal-create-game');
}

function submitCreateGame() {
  const title = document.getElementById('game-title-input').value;
  const dateStr = document.getElementById('game-date-input').value;
  const location = document.getElementById('game-location-input').value;

  const sessionsList = document.getElementById('sessions-list');
  const newCard = document.createElement('div');
  newCard.className = 'card session-card';
  const newId = 'session-btn-' + Date.now();

  newCard.innerHTML = `
    <div class="session-status-tag tag-next">SESSÃO AGENDADA</div>
    <div class="session-date-box">
      <div class="cal-icon">🗓️</div>
      <div>
        <h3 class="session-title">${escapeHtml(title)}</h3>
        <p class="session-time">⏰ ${escapeHtml(dateStr)}</p>
      </div>
    </div>
    <div class="session-location">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
      <span>${escapeHtml(location)}</span>
    </div>
    <div class="divider"></div>
    <div class="confirmed-avatars-bar">
      <div class="avatar-stack">
        <span class="avatar-count">0</span>
      </div>
      <span class="confirmed-label">0 Confirmados</span>
    </div>
    <button id="${newId}" class="btn btn-primary btn-block mt-16" onclick="togglePresence('${newId}')">
      <span class="btn-text">Confirmar Presença</span>
      <svg class="check-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
    </button>
  `;

  sessionsList.prepend(newCard);
  closeModal('modal-create-game');
  showToast('📅 Novo jogo criado com sucesso!');
  switchTab('presenca');
}

// 8. Device Frame Toggle
function toggleDeviceFrame() {
  const frame = document.getElementById('mobile-frame');
  const text = document.getElementById('frame-toggle-text');
  
  if (frame.classList.contains('full-screen-mode')) {
    frame.classList.remove('full-screen-mode');
    text.textContent = 'Modo Mobile Shell';
  } else {
    frame.classList.add('full-screen-mode');
    text.textContent = 'Modo Expandido';
  }
}

// Utilities
function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>⚡</span> <span>${escapeHtml(msg)}</span>`;
  
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function animateCountUp(elementId, start, end) {
  const el = document.getElementById(elementId);
  if (!el) return;
  
  let current = start;
  const step = Math.ceil((end - start) / 20);
  const timer = setInterval(() => {
    current += step;
    if (current >= end) {
      current = end;
      clearInterval(timer);
    }
    el.textContent = current;
  }, 30);
}

function openPlayerModal(playerName) {
  showToast(`👤 Perfil de ${playerName}: Pontuação e estatísticas ativas no ranking.`);
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
