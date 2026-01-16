(function() {
    emailjs.init("g99t9_o4eP1Lhr1Gr");
})();

$(document).ready(function() {
    $('#contact-form').on('submit', function(e) {
        // Apply Bootstrap's validation
        if (this.checkValidity() === false) {
            e.preventDefault();
            e.stopPropagation();
            $(this).addClass('was-validated');
            console.log("invalid email");
            return; // Stop if invalid
        }

        // If valid, prevent default and send
        e.preventDefault();

        emailjs.sendForm('service_0z7mni8', 'template_dscoypa', this)
            .then(function(response) {
                window.location.href = 'contact-success.html';
                    }, function(error) {
                console.log('Failed to send message. Error: ' + JSON.stringify(error));
            });


    });
});