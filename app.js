'use strict'

const switcher = document.getElementById('btn1');

switcher.addEventListener('click', function() {
    document.body.classList.toggle('dark-theme')

    console.log('Aqui')

    var className = document.body.className;
    if(className == "light-theme") {
        this.textContent = "escuro";
    }
    else{
        this.textContent = "claro";
    }

});
