$(document).ready(function () {
    // Only run scroll event if page is scrollable
    const scrollBtn = $('.scrollToTopBtn');
    if ($(document).height() > $(window).height()) {
        $(window).scroll(function() {
            // If scrolled more than 100px
            if ($(this).scrollTop() > 100) {
                scrollBtn.show();
            } else {
                scrollBtn.hide();
            }
        });
    } else {
        scrollBtn.hide();
    }

    scrollBtn.click(function() {
        $('html, body').animate({ scrollTop: 0 }, 'slow');
        return false;
    });
});
