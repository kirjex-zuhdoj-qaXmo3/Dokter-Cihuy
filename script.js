(function () {

  /* ==================== DATA DOKTER ==================== */

  var doctors = [
    { id: 'DR001', nama: 'dr. Andi Pratama', spesialis: 'Jantung', filter: 'jantung', desc: 'Spesialis kardiologi dengan pengalaman 10+ tahun di RS Pusat Jantung.', rating: 4.9, pasien: 1230 },
    { id: 'DR002', nama: 'dr. Sari Wijaya', spesialis: 'Anak', filter: 'anak', desc: 'Dokter spesialis anak yang hangat dan berpengalaman menangani tumbuh kembang anak.', rating: 4.8, pasien: 980 },
    { id: 'DR003', nama: 'dr. Budi Santoso', spesialis: 'Umum', filter: 'umum', desc: 'Dokter umum terpercaya untuk konsultasi harian dan penanganan pertama.', rating: 4.7, pasien: 2100 },
    { id: 'DR004', nama: 'dr. Rina Amelia', spesialis: 'Kulit', filter: 'kulit', desc: 'Spesialis dermatologi untuk perawatan kulit, jerawat, dan alergi.', rating: 4.9, pasien: 1560 },
    { id: 'DR005', nama: 'dr. Hendra Gunawan', spesialis: 'Saraf', filter: 'saraf', desc: 'Neurologis berpengalaman dalam penanganan sakit kepala, stroke, dan gangguan saraf.', rating: 4.8, pasien: 870 },
    { id: 'DR006', nama: 'dr. Fitri Handayani', spesialis: 'Umum', filter: 'umum', desc: 'Dokter umum dengan pendekatan personal dan komunikatif.', rating: 4.6, pasien: 1450 },
    { id: 'DR007', nama: 'dr. Agus Permana', spesialis: 'Jantung', filter: 'jantung', desc: 'Kardiolog intervensi, ahli dalam penanganan penyakit jantung koroner.', rating: 4.9, pasien: 1100 },
    { id: 'DR008', nama: 'dr. Dewi Lestari', spesialis: 'Anak', filter: 'anak', desc: 'Dokter anak spesialis nutrisi dan gangguan pertumbuhan.', rating: 4.7, pasien: 720 }
  ];

  /* ==================== RENDER DOKTER ==================== */

  var grid = document.getElementById('dokter-grid');
  var selectDokter = document.getElementById('book-dokter');
  var selectSpesialis = document.getElementById('book-spesialis');

  function renderDoctors(filter) {
    var html = '';
    var options = '<option value="">— Pilih Dokter —</option>';

    doctors.forEach(function (d) {
      if (filter === 'all' || d.filter === filter) {
        var inisial = d.nama.charAt(0) + d.nama.charAt(d.nama.indexOf(' ') + 1);
        html +=
          '<div class="dokter-card visible">' +
            '<div class="dokter-avatar">' + inisial + '</div>' +
            '<h3>' + d.nama + '</h3>' +
            '<div class="dokter-spesialis">Spesialis ' + d.spesialis + '</div>' +
            '<div class="dokter-desc">' + d.desc + '</div>' +
            '<div class="dokter-footer">' +
              '<div class="dokter-rating">&#9733; ' + d.rating + ' <span>(' + d.pasien + ' pasien)</span></div>' +
              '<button class="btn-booking" data-id="' + d.id + '">Booking</button>' +
            '</div>' +
          '</div>';
      }

      if (!filter || filter === 'all') {
        options += '<option value="' + d.id + '">' + d.nama + ' — Spesialis ' + d.spesialis + '</option>';
      }
    });

    grid.innerHTML = html;
    selectDokter.innerHTML = options;

    grid.querySelectorAll('.btn-booking').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = this.getAttribute('data-id');
        var doc = doctors.find(function (d) { return d.id === id; });
        if (doc) {
          selectDokter.value = doc.id;
          selectDokter.dispatchEvent(new Event('change'));
          var section = document.getElementById('booking');
          section.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  renderDoctors('all');

  /* ==================== FILTER DOKTER ==================== */

  document.querySelectorAll('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      renderDoctors(this.getAttribute('data-filter'));
    });
  });

  /* ==================== SELECT DOKTER -> SPESIALIS ==================== */

  selectDokter.addEventListener('change', function () {
    var doc = doctors.find(function (d) { return d.id === this.value; }.bind(this));
    selectSpesialis.value = doc ? doc.spesialis : '';
  });

  /* ==================== SET MIN DATE ==================== */

  var dateInput = document.getElementById('book-tanggal');
  if (dateInput) {
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.setAttribute('min', tomorrow.toISOString().split('T')[0]);
  }

  /* ==================== BOOKING FORM ==================== */

  var form = document.getElementById('booking-form');
  var modalOverlay = document.getElementById('modal-overlay');
  var modalClose = document.getElementById('modal-close');
  var modalOk = document.getElementById('modal-ok');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nama = document.getElementById('book-nama').value.trim();
      var hp = document.getElementById('book-hp').value.trim();
      var dokter = document.getElementById('book-dokter').value;
      var tanggal = document.getElementById('book-tanggal').value;
      var jam = document.getElementById('book-jam').value;
      var keluhan = document.getElementById('book-keluhan').value.trim();

      if (!nama || !hp || !dokter || !tanggal || !jam || !keluhan) return;

      modalOverlay.classList.add('open');
      form.reset();
      selectSpesialis.value = '';
    });
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOk) modalOk.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) closeModal();
  });

  /* ==================== TESTIMONI DATA ==================== */

  var testimonials = [
    { name: 'Ani Rahmawati', role: 'Pasien Jantung', text: 'Pelayanan sangat memuaskan. Dokter Andi sangat profesional dan menjelaskan kondisi saya dengan detail. Tidak perlu antri lama!', color: '#0d9488' },
    { name: 'Bambang Sutrisno', role: 'Pasien Kulit', text: 'Kulit jerawatan saya mulai membaik setelah konsultasi dengan dr. Rina. Resep langsung dikirim ke apotek. Praktis banget!', color: '#0891b2' },
    { name: 'Citra Dewi', role: 'Ibu Pasien Anak', text: 'Anak saya jadi tidak takut ke dokter lagi. dr. Sari sangat sabar dan ramah. Terima kasih SehatPrime!', color: '#7c3aed' },
    { name: 'Dimas Ardiansyah', role: 'Pasien Saraf', text: 'Konsultasi via video call sangat jelas. dr. Hendra memberikan penjelasan yang mudah dipahami. Recommended!', color: '#0d9488' },
    { name: 'Eka Pratiwi', role: 'Pasien Umum', text: 'Awalnya ragu konsultasi online, tapi ternyata sama efektifnya dengan datang langsung. Hemat waktu dan tenaga.', color: '#0891b2' },
    { name: 'Fajar Nugroho', role: 'Pasien Jantung', text: 'Booking mudah, dokter tepat waktu, obat sampai di rumah. SehatPrime benar-benar solusi kesehatan modern.', color: '#7c3aed' }
  ];

  var track = document.getElementById('testimoni-track');
  var currentIdx = 0;

  function renderTestimonials() {
    var html = '';
    testimonials.forEach(function (t) {
      var inisial = t.name.charAt(0);
      html +=
        '<div class="testimoni-card">' +
          '<div class="testimoni-card-header">' +
            '<div class="testimoni-avatar" style="background:' + t.color + '">' + inisial + '</div>' +
            '<div>' +
              '<div class="testimoni-name">' + t.name + '</div>' +
              '<div class="testimoni-role">' + t.role + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="testimoni-text">"' + t.text + '"</div>' +
          '<div class="testimoni-stars">&#9733; &#9733; &#9733; &#9733; &#9733;</div>' +
        '</div>';
    });
    track.innerHTML = html;

    var cards = track.querySelectorAll('.testimoni-card');
    var visible = getVisibleCount();

    cards.forEach(function (card, i) {
      card.style.display = i < visible ? 'block' : 'none';
    });

    currentIdx = 0;
    updateTrack();
  }

  function getVisibleCount() {
    if (window.innerWidth >= 768) return 3;
    return 1;
  }

  function updateTrack() {
    var cards = track.querySelectorAll('.testimoni-card:not([style*="display: none"])');
    var visible = getVisibleCount();
    var total = testimonials.length;
    var max = Math.ceil(total / visible) - 1;
    if (currentIdx > max) currentIdx = max;
    if (currentIdx < 0) currentIdx = 0;

    var offset = -(currentIdx * (100 / visible));
    track.style.transform = 'translateX(' + offset + '%)';
  }

  document.getElementById('testimoni-prev').addEventListener('click', function () {
    var visible = getVisibleCount();
    var total = testimonials.length;
    var max = Math.ceil(total / visible) - 1;
    currentIdx = currentIdx <= 0 ? max : currentIdx - 1;
    updateTrack();
  });

  document.getElementById('testimoni-next').addEventListener('click', function () {
    var visible = getVisibleCount();
    var total = testimonials.length;
    var max = Math.ceil(total / visible) - 1;
    currentIdx = currentIdx >= max ? 0 : currentIdx + 1;
    updateTrack();
  });

  window.addEventListener('resize', function () {
    renderTestimonials();
  });

  renderTestimonials();

  /* ==================== HEADER SCROLL ==================== */

  var header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  /* ==================== NAV TOGGLE ==================== */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('active', open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('active');
      });
    });

    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
        toggle.classList.remove('active');
      }
    });
  }

})();
