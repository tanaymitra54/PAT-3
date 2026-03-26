let canvas = document.querySelector("canvas");
//canvas.style.backgroundColor = "yellow";
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


//context 
//passing a tons of methods we are passing here in 2d space 
let c = canvas.getContext('2d');
c.fillRect(100,100,100,100);
c.fillRect(400,100,100,100);
c.fillRect(700,100,100,100);
