
const boton_de_stop = document.getElementById('boton_de_reproduccion');
const adelantar = document.getElementById('avanzar');
const retroceder =document.getElementById('retroceder');
const video = document.getElementById('video_a_reproducir');
const siguiete = document.getElementById('siguiente');
const anterior = document.getElementById('anterior');
const parrafos = document.getElementById('parrafos');







// esto son las descripciones e cada video 

var parrafos_escrituras = [
  "Este site era um projeto conceitual que me agradou muito, a ponto de eu decidir dar vida a ele e incluir algumas animações. Decidi criá-lo como um desafio técnico para superar a mim mesmo, mas, como é um protótipo que terminei em uma noite, pode conter muitos erros ortográficos e texto sem sentido. Ele tem alguns detalhes que eu poderia melhorar, como a mudança da cor do fundo: eu poderia usar uma transição para que a cor mudasse suavemente à medida que se escolhe um tênis ou usar uma tipografia mais agradável, mas não o fiz pelo motivo mencionado anteriormente: era apenas um protótipo    ",


  "Você se lembra que eu falei sobre um aplicativo para desktop que criei para meu irmão, para que ele pudesse gerenciar seus memes? Pois é esse mesmo.Eu a criei usando uma biblioteca do Python chamada Flet. O aplicativo funciona com uma pasta chamada “meus memes”, onde os memes são salvos, e vai criando, aos poucos, uma janela com um ícone para cada um. Fazer isso foi um desafio para mim, porque, quando eu a desenvolvi, o ChatGPT e o Gemini ainda não existiam; então, tive que resolver esse problema sozinho.     Como resolvi isso: De forma simplificada, usando um loop `for`, primeiro dei ao aplicativo a capacidade de ler pastas e obter o caminho dos arquivos que estivessem dentro delas. Em seguida, com um `for`, fui armazenando cada caminho de arquivo de cada meme em um array ou lista. Esse array foi passado para outro `for`, que se encarregava de gerar as janelas de acordo com a quantidade de elementos que o array tivesse; ou seja, se no array houvesse 5 caminhos de arquivo, esse loop “for” gerava 5 janelas. Também aproveitei esse mesmo loop “for” que gerava as janelas e o fiz percorrer a matriz com os endereços dos arquivos para exibi-los na tela; assim, cada vez que uma janela era gerada, um meme diferente era exibido em cada uma delas.  Outra coisa que o programa também faz é permitir que o usuário exclua os memes sem precisar apagá-los manualmente da pasta; para isso, coloquei uma barra que tem ao lado um botão com o ícone de uma lixeira. Se você observar, em cada janela onde há um meme, há um número que corresponde à posição do meme. Fiz assim porque meu irmão baixa uma quantidade impressionante de memes por dia e, em uma semana, nem ele sabe mais quantos tem; então, para que ele não precise contar os memes um por um para saber qual é aquele que quer excluir, coloquei o número — ou seja, fiz com que o aplicativo conte por ele quantos memes existem, para que o aplicativo seja mais prático e não seja um saco excluir um único meme . Se você quiser dar uma olhada mais de perto no aplicativo, aqui está o link do GitHub -> (https://github.com/jonansonmetelustoyo-ops/tnt-meme). Aviso também que o código está em espanhol, embora eu também tenha copiado o código em formato de texto traduzido diretamente para o português",



  "Este é o aplicativo em Python para quando não há memes na na pasta aqui fica o  link do GitHub -> (https://github.com/jonansonmetelustoyo-ops/tnt-meme). ",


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