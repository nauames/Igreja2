// Impede zoom por duplo clique em alguns dispositivos

let ultimoToque = 0;

document.addEventListener("touchend", function(e){

    const agora = new Date().getTime();

    if(agora - ultimoToque <= 300){
        e.preventDefault();
    }

    ultimoToque = agora;

}, { passive: false });