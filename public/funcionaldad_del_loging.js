
const ver_la_contra = document.getElementById("ver_clave");//boton
const clave = document.getElementById("contrasena");//barra
const entrar = document.getElementById("acceder");//boton
const cuenta = document.getElementById("g-mail");//barra


// OBJETOS ANIMADOS
const logo = document.getElementById('logo');// esto es la (P) 
const fondo = document.getElementById('ventana_de_logueo')
const correcto = document.getElementById('intro')

const boton_reproductor = document.getElementById("acceso_al_reproductor")



cuenta.value;
let esActivo = false;
entrar.addEventListener("click",validar_personas);//




clave.value;



// esto hace la clave vsible con el boton negro
ver_la_contra.addEventListener('click', () => {
    if (!esActivo) {
        // Acción A
        clave.type = "text";
        esActivo = true;
    } else {
        // Acción B

       clave.type = "password"
        esActivo = false;
    }
});
//############################################











function validar_personas(){


        if (  cuenta.value  == 'empresa@negocio.com' && clave.value == '12345' ) {//  proupp@negocio.com 'esta sim é a chave' esto se encarga de borrar la contaraseña y la cuenta cuando te equi vocas   si el condicional se cumple no pasara nada pero caso contrario borrara lo ultimo escrito      Δηδ௹⨕₪@//com
          
        
          console.log('si funciona estas registrado (*v*)--b');
          clave.style.border  = "black solid 3px"
          cuenta.style.border = "black solid 3px"
          fondo.style.transform = 'translateX(-380px) '
           fondo.style.transition = 'transform 0.5s ease-in-out'
           correcto.style.transform = 'translateY(-620px) '
           correcto.style.transition = 'transform 0.5s ease-in-out'

           
           fondo.addEventListener('transitionend',()=>{
            
           
            
           correcto.style.transform = 'translate(360px,-620PX) '
           correcto.style.transition = 'transform 0.5s ease-in-out'
           })
           
           const musica_de_inicio = new Audio('contemplacin-estelar.mp3')
           musica_de_inicio.play();



         
        }
        
        else{
          console.log('no funciona o no estas registrado (*^*)--p');
          clave.value  = ""
          cuenta.value = ""
          clave.style.border  = "red solid 3px"
          cuenta.style.border = "red solid 3px"
          
          logo.classList.add('aplicar_animacion1');
          logo.addEventListener('animationend', () => {// eston permite aplicar la animacion nuevamente
            logo.classList.remove('aplicar_animacion1');// 
         });


       }



 
}

//validar_personas();





boton_reproductor.addEventListener("click",()=>{
  window.location.href = 'videos'
})
















