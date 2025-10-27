(function ($) {
    "use strict";
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Vendor carousel
    $('.vendor-carousel').owlCarousel({
        loop: true,
        margin: 29,
        nav: false,
        autoplay: true,
        smartSpeed: 1000,
        responsive: {
            0:{
                items:2
            },
            576:{
                items:3
            },
            768:{
                items:4
            },
            992:{
                items:5
            },
            1200:{
                items:6
            }
        }
    });


    // Related carousel
    $('.related-carousel').owlCarousel({
        loop: true,
        margin: 29,
        nav: false,
        autoplay: true,
        smartSpeed: 1000,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            }
        }
    });


    // Product Quantity
    $('.quantity button').on('click', function () {
        var button = $(this);
        var oldValue = button.parent().parent().find('input').val();
        if (button.hasClass('btn-plus')) {
            var newVal = parseFloat(oldValue) + 1;
        } else {
            if (oldValue > 0) {
                var newVal = parseFloat(oldValue) - 1;
            } else {
                newVal = 0;
            }
        }
        button.parent().parent().find('input').val(newVal);
    });
    
})(jQuery);

// Theme toggle: enable/disable the theme stylesheet and persist choice
(function () {
    'use strict';
    var THEME_KEY = 'site-theme'; // 'dark' or 'light'
    var themeLink = document.getElementById('theme-stylesheet');
    var toggleBtn = document.getElementById('theme-toggle');

    function setTheme(theme) {
        if (!themeLink || !toggleBtn) return;
        if (theme === 'dark') {
            themeLink.removeAttribute('disabled');
            document.body.classList.add('dark');
            toggleBtn.textContent = '☀️';
        } else {
            themeLink.setAttribute('disabled', 'disabled');
            document.body.classList.remove('dark');
            toggleBtn.textContent = '🌙';
        }
        try { localStorage.setItem(THEME_KEY, theme); } catch (e){}
    }

    function init() {
        if (!toggleBtn) return;
        var saved = null;
        try { saved = localStorage.getItem(THEME_KEY); } catch (e){}
        if (!saved) {
            // prefer dark if user prefers-color-scheme dark
            var m = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
            saved = (m && m.matches) ? 'dark' : 'light';
        }
        setTheme(saved);

        toggleBtn.addEventListener('click', function () {
            var current = (localStorage.getItem(THEME_KEY) === 'dark') ? 'dark' : 'light';
            var next = (current === 'dark') ? 'light' : 'dark';
            setTheme(next);
        });
    }

    // Wait for DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

