// assets/js/profile.js
(function () {
  'use strict';

  var ME = {};

  function $(id) { return document.getElementById(id); }

  function fillForm() {
    $('nameInput').value = ME.name || '';
    $('emailInput').value = ME.email || '';
    $('phoneInput').value = ME.phone || '';
    $('roleInput').value = ME.role || '';
  }

  function openEdit() {
    fillForm();
    $('message').textContent = '';
    $('editFormWrap').classList.add('open');
    $('viewFields').style.display = 'none';
    $('editBtn').style.display = 'none';
    $('nameInput').focus();
  }

  function closeEdit() {
    $('editFormWrap').classList.remove('open');
    $('viewFields').style.display = '';
    $('editBtn').style.display = '';
  }

  // Document-level, capture-phase click handling: still works if another
  // script or an invisible layer interferes with the button itself.
  function isClickOn(el, e) {
    if (!el) return false;
    if (e.target && e.target.closest && e.target.closest('#' + el.id)) return true;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return false;
    return e.clientX >= r.left && e.clientX <= r.right &&
           e.clientY >= r.top && e.clientY <= r.bottom;
  }

  document.addEventListener('click', function (e) {
    if (isClickOn($('editBtn'), e)) {
      console.log('[profile] edit clicked');
      e.preventDefault();
      openEdit();
    } else if ($('editFormWrap').classList.contains('open') && isClickOn($('cancelBtn'), e)) {
      console.log('[profile] cancel clicked');
      e.preventDefault();
      closeEdit();
    }
  }, true);

  async function loadProfile() {
    try {
      var res = await api('profile.get');
      var data = res && res.data;
      if (!data) { console.warn('[profile] no data returned', res); return; }
      ME = data;

      var role = (data.role || '').replace('_', ' ');
      $('profileAvatar').textContent = (typeof initials === 'function') ? initials(data.name) : (data.name || 'A')[0];
      $('summaryName').textContent = data.name;
      $('summaryEmail').textContent = data.email || '—';
      $('summaryRole').textContent = role;
      $('summaryStatus').textContent = data.status;

      var values = {
        vName: data.name,
        vEmail: data.email,
        vPhone: data.phone || 'Not provided',
        vMember: data.member_since,
        vRole: data.role,
        vStatus: data.status
      };
      Object.keys(values).forEach(function (id) {
        var el = $(id);
        if (el) el.textContent = values[id] || '—';
      });

      fillForm();
    } catch (err) {
      console.error('[profile] could not load profile:', err);
    }
  }

  $('profileForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    try {
      var res = await api('profile.save', { data: {
        name: $('nameInput').value.trim(),
        email: $('emailInput').value.trim(),
        phone: $('phoneInput').value.trim()
      }}, 'POST');
      $('message').textContent = res.ok ? 'Profile saved.' : (res.error || 'Failed.');
      if (res.ok) {
        await loadProfile();
        closeEdit();
      }
    } catch (err) {
      console.error('[profile] save failed:', err);
      $('message').textContent = 'Could not save. Please try again.';
    }
  });

  $('logoutBtn').addEventListener('click', function () {
    location.href = 'logout.php';
  });

  console.log('[profile] script loaded');
  loadProfile();
})();