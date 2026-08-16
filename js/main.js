(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Navbar on scrolling
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.navbar').fadeIn('slow').css('display', 'flex');
        } else {
            $('.navbar').fadeOut('slow').css('display', 'none');
        }
    });


    // Smooth scrolling on the navbar links
    $(".navbar-nav a").on('click', function (event) {
        if (this.hash !== "") {
            event.preventDefault();
            
            $('html, body').animate({
                scrollTop: $(this.hash).offset().top - 45
            }, 1500, 'easeInOutExpo');
            
            if ($(this).parents('.navbar-nav').length) {
                $('.navbar-nav .active').removeClass('active');
                $(this).closest('a').addClass('active');
            }
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });
    

    // Typed Initiate
    if ($('.typed-text-output').length == 1) {
        var typed_strings = $('.typed-text').text();
        var typed = new Typed('.typed-text-output', {
            strings: typed_strings.split(', '),
            typeSpeed: 100,
            backSpeed: 20,
            smartBackspace: false,
            loop: true
        });
    }


    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })
    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Skills
    $('.skill').waypoint(function () {
        $('.progress .progress-bar').each(function () {
            $(this).css("width", $(this).attr("aria-valuenow") + '%');
        });
    }, {offset: '80%'});


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: true,
        loop: true,
    });

    
})(jQuery);

// ========================================
// EMAILJS INITIALIZATION
// ========================================

(function () {

    emailjs.init({
        publicKey: "HaNiCgIbyeTxLmqKT"
    });

})();


// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("contact-form");
const sendButton = document.getElementById("send-btn");
const formMessage = document.getElementById("form-message");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Disable button while sending
    sendButton.disabled = true;

    sendButton.innerHTML =
        '<i class="fa fa-spinner fa-spin me-2"></i> Sending...';


    // ========================================
    // STEP 1: SEND CONTACT EMAIL TO YOU
    // ========================================

    emailjs.sendForm(
        "service_ilt9oe8",
        "template_ipr7fbq",
        contactForm
    )

    .then(function () {

        // ========================================
        // STEP 2: SEND AUTO REPLY TO VISITOR
        // ========================================

        return emailjs.sendForm(
            "service_ilt9oe8",
            "template_8nmuw5e",
            contactForm
        );

    })

    .then(function () {

        // ========================================
        // BOTH EMAILS SENT SUCCESSFULLY
        // ========================================

        formMessage.innerHTML = `
            <div class="alert alert-success mt-3">
                <i class="fa fa-check-circle me-2"></i>
                <strong>Message Sent Successfully!</strong><br>
                Your inquiry has been received. I’ll personally review it
                and get back to you shortly.
            </div>
        `;


        // Reset form
        contactForm.reset();


        // Restore button
        sendButton.disabled = false;

        sendButton.innerHTML =
            '<i class="fa fa-paper-plane me-2"></i> Send Message';


    })

    .catch(function (error) {

        // ========================================
        // ERROR
        // ========================================

        console.error("EmailJS Error:", error);


        formMessage.innerHTML = `
            <div class="alert alert-danger mt-3">
                <i class="fa fa-exclamation-circle me-2"></i>
                Something went wrong. Please try again or contact me on WhatsApp.
            </div>
        `;


        // Restore button
        sendButton.disabled = false;

        sendButton.innerHTML =
            '<i class="fa fa-paper-plane me-2"></i> Send Message';

    });

});