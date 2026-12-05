const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
for(const name of ['index.html','eje4/index.html','eje4/ra.html']){
 const html=fs.readFileSync(path.join(root,name),'utf8');
 assert.match(html,/<title>/);
 for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(match[1]);
 console.log('OK: '+name+' sintaxis inline');
}
const web=fs.readFileSync(path.join(root,'eje4/index.html'),'utf8');
for(const id of ['pre','pref','raanswer','compare','flowers','water','veg','post','reflect','export','reset','evidence'])assert.match(web,new RegExp('id="'+id+'"'));
for(const name of ['Paola Ballesteros Rodríguez','Estiben Rafael Capdevilla Pacheco','Arisleyda Córdoba Murillo','Camilo Andrés Laborde Velaides','Camila Andrea Jimenez Ruiz'])assert.ok(web.includes(name),name);
assert.match(web,/href="ra.html"/);
console.log('OK: controles, autores y enlace RA; esto no sustituye pruebas en navegador.');
