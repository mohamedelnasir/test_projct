let titel=document.getElementById("name");
let imgs=["javascript/pexels-falling4utah-1080953.jpg","javascript/pexels-fotorik-11259333.jpg",
  "javascript/pexels-geladelrosario-5504121.jpg","javascript/pexels-jeshoots-com-147458-1040160.jpg","javascript/pexels-kendrick-chen-823736810-20498904.jpg","javascript/pexels-pavel-danilyuk-7234272.jpg","javascript/pexels-rpnickson-2659629.jpg","javascript/pexels-tima-miroshnichenko-7991307.jpg","javascript/pexels-yuraforrat-15327263.jpg"]
let movies=[];
for (i=0;i<10;i++)
{
  let num=i+1
  let movie={name:"movie"+num,img:imgs[i]};
  movies.push(movie);
}
function chois(id)
{
  titel.innerHTML=movies[id-1].name;
  document.body.style.cssText=`background: url(${movies[id-1].img}) center/cover no-repeat;`;
  document.getElementById("main").style.cssText=`background-image: url(${movies[id-1].img});`
}

