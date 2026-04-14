$("#ocultar").click(function () {
    $("#myDIV").toggle();
    if ($("#myDIV").is(":visible")) {
        $(this).text('ocultar');
    } else {
        $(this).text('abrir');
    }
});

$("#color").click(function () {
    $('li').css('color', 'red');
});


$(document).ready(function(){
    $('#carouselExampleIndicators').carousel({
        interval: 2000, // Tiempo en milisegundos
        ride: 'carousel'
    });
});



