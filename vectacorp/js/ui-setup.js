/* ui-setup.js
   Initializes jQuery UI widgets, sticky quick nav, back-to-top, Cycle2, and mobile menu.
*/
(function ($) {
  $(function () {

    /* ======== Mobile menu (your plugin) ======== */
    // Turns #responsive-menu into a small-screen <select> menu
    if ($.fn.mobileMenu) {
      $('#responsive-menu').mobileMenu({ prependTo: 'nav', switchWidth: 768 });
    }

    /* ======== Global: jQuery UI Tooltip on top nav (all 5 pages) ======== */
    $('#responsive-menu a[title]').tooltip({
      track: true,
      show: { effect: 'fadeIn', duration: 150 },
      hide: { effect: 'fadeOut', duration: 100 }
    });

    /* ======== Home (index.html) ======== */
    if ($('#home-solutions-tabs').length) {
      $('#home-solutions-tabs').tabs();
    }
    if ($('#testimonials-accordion').length) {
      $('#testimonials-accordion').accordion({
        heightStyle: 'content',
        collapsible: true
      });
    }

    /* ======== About Us (aboutus.html) ======== */
    if ($('#mgmt-tabs').length) {
      $('#mgmt-tabs').tabs().addClass('ui-tabs-vertical ui-helper-clearfix');
      $('#mgmt-tabs li').removeClass('ui-corner-top').addClass('ui-corner-left');
    }
    // Cycle2 slideshow autostarts from data attributes in markup

    /* ======== Solutions (solutions.html) ======== */
    // Smooth-scroll for in-page anchors (Quick Nav & Back-to-Top)
    $('a[href^="#"]').on('click', function (e) {
      var target = $(this.getAttribute('href'));
      if (target.length) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: target.offset().top - 8 }, 400);
      }
    });

    // Super-light sticky behavior
    $.fn.stikky = function (opts) {
      var $el = this, top = $el.offset().top, cls = (opts && opts.className) || 'is-sticky';
      $(window).on('scroll.stikky resize.stikky', function () {
        if ($(window).scrollTop() > top) $el.addClass(cls);
        else $el.removeClass(cls);
      }).trigger('scroll.stikky');
      return $el;
    };
    var $quick = $('#quick-nav');
    if ($quick.length) $quick.stikky({ className: 'is-sticky' });

        // Make the Solutions Quick Nav sticky (if present)
    var $quick = $('#quick-nav');
    if ($quick.length) {
      $quick.stikky({ className: 'is-sticky' });
    }

    // NEW: turn the Quick Nav into a small accordion with a header row
    if ($('#quick-nav-acc').length) {
      $('#quick-nav-acc').accordion({
        heightStyle: 'content',
        collapsible: true,
        active: 0
      });
    }


    // Add a tiny Back-to-Top button to every page
    (function backToTop() {
      if ($('#back-to-top').length) return;
      var $btn = $('<a id="back-to-top" href="#top" aria-label="Back to top">↑ Top</a>')
        .hide()
        .appendTo('body')
        .on('click', function (e) {
          e.preventDefault();
          $('html, body').animate({ scrollTop: 0 }, 400);
        });
      $(window).on('scroll', function () {
        if ($(this).scrollTop() > 300) $btn.fadeIn(150);
        else $btn.fadeOut(100);
      });
    })();

    /* ======== Contact Us (contactus.html) ======== */
    if ($('form[name="contactform"]').length) {
      $('input[type="radio"], input[type="checkbox"]').checkboxradio();
      $('select').selectmenu();
      $('input[type="submit"], button[type="submit"]').button();
    }
  });
})(jQuery);
