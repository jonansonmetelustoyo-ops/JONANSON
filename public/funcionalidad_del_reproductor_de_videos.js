
const boton_de_stop = document.getElementById('boton_de_reproduccion');
const adelantar = document.getElementById('avanzar');
const retroceder =document.getElementById('retroceder');
const video = document.getElementById('video_a_reproducir');
const siguiete = document.getElementById('siguiente');
const anterior = document.getElementById('anterior');
const parrafos = document.getElementById('parrafos');







// esto son las descripciones e cada video 

var parrafos_escrituras = [
  "esto es la descripcion 1 ",
  "esto es la descripcion 2 ",
  "esto es la descripcion 3 ",
  "esto es la descripcion 4 ",
  "esto es la descripcion 5 "
]











fetch('/archivos') // esto es la funcipon dinamica se adapta ala caticada de videos que alla en la carpeta -> videos asi me aorro escrivir una columna (una linea por video)
  .then((respuesta) => respuesta.json())
  .then((archivos) => {

 var elementos_completos = [] ;
 var elemento_numero = 0 ;

 for (let index = 0; index < archivos.length; index++) {
      var ruta_base = "los_videos"+ "/" + archivos[index]
      elementos_completos[index] = ruta_base
 }
 
 video.src = elementos_completos[0]; // esto lo inicializa para que no comiensa sin ninigun video 
 parrafos.textContent = parrafos_escrituras[0];// esto lo inicializa para que no comiensa sin niniguna descripcion

 siguiete.addEventListener("click",()=>{
  if (elemento_numero != elementos_completos.length-1) {
     elemento_numero += 1
     video.src = elementos_completos[elemento_numero]
     parrafos.textContent = parrafos_escrituras[elemento_numero]
   }
    if (elemento_numero > elementos_completos.length-1) {
    video.src = elementos_completos[elementos_completos.length-1]
    elemento_numero =  elementos_completos.length-1
   }
 })




 anterior.addEventListener("click",()=>{
  
  if (elemento_numero != -1) {
    elemento_numero -= 1
    video.src = elementos_completos[elemento_numero]
    parrafos.textContent = parrafos_escrituras[elemento_numero]
  }
   if (elemento_numero < 0) {
    elemento_numero = 0;
    video.src = elementos_completos[0]
    parrafos.textContent = parrafos_escrituras[0]
   }
 })




    //console.log('Archivos de la carpeta:', archivos);
}).catch((error) => console.error('Error:', error));












boton_de_stop.addEventListener("click",()=>{

 if (video.paused) {
    video.play();
  } else {
    video.pause();
  }

})


adelantar.addEventListener("click",()=>{

 if (!video.paused) {
    video.currentTime += 5;
  } 
})


retroceder.addEventListener("click",()=>{
  if (!video.paused) {
    video.currentTime -= 5;
  } 

})