
//  Capturamios el formulario

let formulario = document.getElementById("formulario");

//Escuchar lo que suceda cuando  se genere el evento submit
formulario.addEventListener("submit",function(e){
    e.preventDefault();

    //Recuperar el valor del input
    let  resulatdo = document.getElementById("resultado");

    let edad = document.getElementById("edad").value;
    //Voy a trabajar con condicionales
    if(edad >= 18){
        resulatdo.textContent="Eres mayor de edad"
    
    }else{
        resulatdo.textContent="Eres menor de edad"
    }
})
   