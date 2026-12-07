$(function () {
  // Back-to-top button
  var $btn = $('#backTop');
  $(window).on('scroll', function () {
    $(this).scrollTop() > 300 ? $btn.fadeIn() : $btn.fadeOut();
  });
  $btn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  // Active nav link
  var page = location.pathname.split('/').pop() || 'index.html';
  $('.navbar .nav-link').each(function () {
    if ($(this).attr('href') === page) $(this).addClass('active');
  });

  // Scroll reveal
  function reveal() {
    var bottom = $(window).scrollTop() + $(window).height() - 60;
    $('.reveal:not(.in)').each(function () {
      if ($(this).offset().top < bottom) $(this).addClass('in');
    });
  }
  $(window).on('scroll resize', reveal); reveal();

  // Counter animation
  var counted = false;
  function runCounters() {
    if (counted || !$('.counter').length) return;
    var top = $('.counter').first().offset().top - $(window).height() + 80;
    if ($(window).scrollTop() > top) {
      counted = true;
      $('.counter').each(function () {
        var $el = $(this), end = +$el.data('to');
        $({ n: 0 }).animate({ n: end }, {
          duration: 1500,
          step: function () { $el.text(Math.floor(this.n)); },
          complete: function () { $el.text(end + ($el.data('suffix') || '')); }
        });
      });
    }
  }
  $(window).on('scroll', runCounters); runCounters();

  // Contact form -> opens WhatsApp with a pre-filled message
  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    var f = this;
    if (!f.checkValidity()) { $(f).addClass('was-validated'); return; }
    var msg = 'Hello, my name is ' + $('#name').val() + ' (Phone: ' + $('#phone').val() +
      '). Course: ' + $('#course').val() + '. Message: ' + $('#message').val();
    window.open('https://wa.me/918354071013?text=' + encodeURIComponent(msg), '_blank');
  });
});

// Animations (AOS) and Fancybox gallery
$(function () {
  // stagger cards inside the same row
  $('.row').each(function () {
    $(this).children('[data-aos]').each(function (i) {
      $(this).attr('data-aos-delay', Math.min(i, 4) * 120);
    });
  });
  if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60, easing: 'ease-out-cubic' });
  if (window.Fancybox) Fancybox.bind('[data-fancybox]', {
    Thumbs: { type: 'classic' },
    Toolbar: { display: { left: ['infobar'], middle: [], right: ['slideshow', 'fullscreen', 'close'] } }
  });
});
