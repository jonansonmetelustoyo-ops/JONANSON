const express = require('express');
const path = require('path');
const fs = require('fs');
//const { render } = require('ejs'); // NOSE que es esta madre pero siempre que no de erreor estabien 
const app  = express(); 
//const puerto = 3004;// esto esta solicitando lo que vale el puerto osea el port = 3006; 





app.set('view engine','ejs');//esto obtiene la ruta de los html
app.use(express.static(path.join(__dirname,'public')));// esto obtiene la ruta y muestra otros archivos como los css y los js 
app.set('views',path.join(__dirname,'views'));// esto reneriza los htmls
app.use(express.json());// esto es importante para que funcione correcta mente

app.get('/',(req,res)=>{
 res.render('index'); // isso aqui NÃO É IMPORTANTE (*v*)--b
});

app.get('/pro_upp',(req,res)=>{
 res.render('loging');
});

app.get("/videos",(req,res)=>{
    res.render('videos')
});


app.get('/archivos', (req, res) => { // esto obtiene la cantidad de videos 
  const ruta_de_la_Carpeta = path.join(__dirname, 'public/los_videos');

  fs.readdir(ruta_de_la_Carpeta, (err, archivos) => {
    if (err) {return res.status(500).json({ error: 'No se pudo leer la carpeta' });}
    res.json(archivos); // Envía el array de nombres al navegador
    //console.log(archivos) depuracion
  });
});









// ngrok http 3000 --request-header-add "ngrok-skip-browser-warning: true"
// esto ejecuta el servidor en el puerto ############## 
///app.listen(puerto,()=>{
///    console.log('server funcionando (*v*)--b');
///    console.log("el puerto en (⌐■_■)--σ",puerto,'(⌘)');
///    console.log("escrivir en el cmd  (⌐■_■)--σ",` ngrok http`,puerto, `--request-header-add "ngrok-skip-browser-warning: true"`,'(⌘)');
///});
//#####################################################