$(document).ready(function() {

    const search = $('#search');
    const filterCards = function () {
        let value = search.val().toLowerCase();
        $('.card').filter(function() {
            $(this).toggle(
                $(this).find('.card-title').text().toLowerCase().indexOf(value) > -1
            );
        });
        $('.skills').each(function() {
            const badge = $(this).find('.badge');
            if (badge.text().trim().toLowerCase() === 'all') {
                badge.addClass('selected');
            }else{
                badge.removeClass('selected');
            }
        });
    }

    search.on('input', function() {
            let value = $(this).val().toLowerCase();
            if (value.length < 1) {
                $('.card').show();
            }
    });

    search.on('keyup', function(e) {
        //on pressed enter
        if(e.keyCode === 13) {
            filterCards()
        }
    });

    $('.input-group-text').on('click', function() {
        filterCards();
    });


    $('.skills').on('click', function() {

        $('.badge').removeClass('selected');
        search.val('');
        // Then add 'selected' to the clicked badge
        const badge = $(this).find('.badge');
        badge.addClass('selected');
        const selectedSkill = badge.text();

        if(badge.hasClass('selected') && selectedSkill !== 'All') {
            $('.card').filter(function() {
                $(this).toggle(
                    $(this).find('.card-text').find('.text-muted').text().toLowerCase().indexOf(selectedSkill.toLowerCase()) > -1
                );
            });
        }else{
            $('.card').show();
        }
    })
});