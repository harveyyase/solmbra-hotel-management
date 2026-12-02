<?php
declare(strict_types=1);
require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/includes/auth.php';

// TEMPORARY DEVELOPMENT ACCESS
$u = [
    'display_name' => 'Developer'
];
?>
<!DOCTYPE html>
<html lang="en" data-theme="default">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0D0E20">
<title>SOLMBRA | Hotel Management</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
<link rel="stylesheet" href="assets/css/base.css?v=100">
<link rel="stylesheet" href="assets/css/dashboard.css?v=100">
<link rel="stylesheet" href="assets/css/animations.css">

<!-- ANTI-FLASH SCRIPT: Applies theme instantly before page renders -->
<script>
  (function() {
    const savedTheme = localStorage.getItem('site-theme') || 'default';
    document.documentElement.setAttribute('data-theme', savedTheme);
  })();
</script>
</head>
<body>
  

<!-- ============ LOADING SCREEN ============ -->
<div class="loading-screen" id="loadingScreen">
  <img src="https://raw.githubusercontent.com/CHROMAPSTR/GRAPHIC-DESIGNS/refs/heads/main/Untitled%20design%20(2).gif" alt="Loading..." />
</div>

<div class="app">
  <header>
  <!-- rest of your dashboard... -->

    <div class="brand">
      <div class="brand-icon"><img src="assets/img/logo.png" alt="SOLMBRA" /></div>
      <div><h1>SOLMBRA</h1><p>HOTEL MANAGEMENT</p></div>
    </div>
    <div class="header-right">
      <span class="date" id="today"></span>
      <div class="inbox-wrap" id="inboxWrap">
        <button class="icon-btn" id="inboxBtn" title="Notifications">
          <i class="fas fa-bell"></i>
          <span class="badge" id="inboxBadge" style="display:none">0</span>
        </button>
        <div class="inbox-dropdown" id="inboxDropdown">
          <div class="inbox-header"><span><i class="fas fa-inbox"></i> Notifications</span>
            <button id="inboxClearBtn">Clear all</button></div>
          <div class="inbox-list" id="inboxList"></div>
        </div>
      </div>
      <a class="avatar" id="profileShortcut" href="profile.php" title="Open profile">
        <span id="profileInitial"><?= htmlspecialchars(substr($u['display_name'] ?? 'A', 0, 1)) ?></span>
      </a>
    </div>
  </header>

  <section class="intro">
    <div class="eyebrow">Management workspace</div>
    <div class="hero-actions">
      <button class="primary-btn" id="heroActionBtn"><i class="fas fa-plus-circle"></i> <span id="heroActionText">New Reservation</span></button>
      <button class="secondary-btn" id="exportBtn"><i class="fas fa-file-export"></i> Export CSV</button>
      <button class="secondary-btn" id="refreshBtn"><i class="fas fa-sync-alt"></i> Refresh</button>
    </div>
  </section>

  <section class="folder-area">
    <nav class="folder-tabs" aria-label="Hotel management sections">
      <button class="folder-tab active" data-page="dashboard"><span class="folder-icon">▤</span><span class="tab-title">Dashboard</span></button>
      <button class="folder-tab" data-page="reservations"><span class="folder-icon">▧</span><span class="tab-title">Reservations</span></button>
      <button class="folder-tab" data-page="rooms"><span class="folder-icon">▣</span><span class="tab-title">Rooms</span></button>
      <button class="folder-tab" data-page="guests"><span class="folder-icon">♙</span><span class="tab-title">Guests</span></button>
      <button class="folder-tab" data-page="staff"><span class="folder-icon">♧</span><span class="tab-title">Staff</span></button>
      <button class="folder-tab" data-page="payments"><span class="folder-icon">₱</span><span class="tab-title">Payments</span></button>
      <button class="folder-tab" data-page="reports"><span class="folder-icon">▥</span><span class="tab-title">Reports</span></button>
    </nav>
    <main class="folder-body" id="page-content" aria-live="polite"></main>
  </section>

  <footer><span>© 2026 SOLMBRA HOTEL</span><span>YOUR SPACE. YOUR SYSTEM.</span></footer>
</div>

<!-- ============ CALENDAR MODAL ============ -->
<div class="modal-overlay" id="calendarModal">
  <div class="modal" style="max-width:520px">
    <div class="modal-header">
      <h2><i class="fas fa-calendar-alt"></i> Property Calendar</h2>
      <button class="modal-close" data-close="calendarModal">&times;</button>
    </div>
    <div class="calendar-header">
      <button class="mini-btn" id="prevMonthBtn"><i class="fas fa-chevron-left"></i></button>
      <h3 id="calendarMonthYear">Month Year</h3>
      <button class="mini-btn" id="nextMonthBtn"><i class="fas fa-chevron-right"></i></button>
    </div>
    <div class="calendar-grid" id="calendarGrid">
      <!-- JS generates the grid -->
    </div>
    <div class="cal-legend">
      <span><div class="cal-dot checkin"></div> Check-in</span>
      <span><div class="cal-dot checkout"></div> Check-out</span>
    </div>
  </div>
</div>

<!-- ============ CALENDAR DAY DETAILS MODAL (TENANTS) ============ -->
<div class="modal-overlay" id="calendarDayModal">
  <div class="modal tenant-modal">
    <div class="modal-header">
      <h2><i class="fas fa-users"></i> <span id="dayModalTitle">Tenants for Date</span></h2>
      <button class="modal-close" data-close="calendarDayModal">&times;</button>
    </div>
    <div class="cal-details" id="calendarDayDetailsContent">
      <!-- Details injected via JS -->
    </div>
  </div>
</div>

<!-- Includes all 7 original modals + the toast stack. -->
<?php include __DIR__ . '/includes/modals.php'; ?>

<script src="assets/js/util.js"></script>
<script src="assets/js/notifications.js"></script>
<script src="assets/js/dashboard.js?v=100"></script>
<script src="assets/js/interactions.js" defer></script>
<script src="assets/js/loader.js" defer></script>

<!-- THEME SWITCHER SCRIPT -->
<script src="assets/js/theme.js"></script>
</body>
</html>
