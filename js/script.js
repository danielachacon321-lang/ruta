/*==========================================
        RASK ROUTER
        script.js
==========================================*/

// ===============================
// NAVBAR SCROLL
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        header.style.background = "rgba(2,10,30,.95)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.4)";

    } else {

        header.style.background = "rgba(6,16,40,.75)";
        header.style.boxShadow = "none";

    }

});

// ===============================
// SCROLL SUAVE
// ===============================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        let destino=this.getAttribute("href");

        if(destino.startsWith("#")){

            e.preventDefault();

            document.querySelector(destino).scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ===============================
// CONTADORES
// ===============================

const counters=document.querySelectorAll(".stat h2");

const speed=120;

counters.forEach(counter=>{

const update=()=>{

let target=counter.innerText.replace("+","").replace("%","");

target=parseInt(target);

let count=parseInt(counter.getAttribute("data-count"))||0;

let increment=target/speed;

if(count<target){

count=Math.ceil(count+increment);

counter.setAttribute("data-count",count);

if(counter.innerText.includes("%")){

counter.innerHTML=count+"%";

}else if(counter.innerText.includes("+")){

counter.innerHTML=count+"+";

}else{

counter.innerHTML=count;

}

setTimeout(update,20);

}else{

counter.innerHTML=counter.innerText;

}

};

update();

});

// ===============================
// ANIMACIÓN AL HACER SCROLL
// ===============================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(".service,.card,.step,.dashboard").forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});

// ===============================
// VALIDAR FORMULARIO
// ===============================

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

const nombre=form.querySelector("input[type=text]").value;

const correo=form.querySelector("input[type=email]").value;

const mensaje=form.querySelector("textarea").value;

if(nombre=="" || correo=="" || mensaje==""){

alert("Complete todos los campos.");

return;

}

alert("Gracias por contactarnos.\nSu mensaje fue enviado correctamente.");

form.reset();

});

}

// ===============================
// BOTÓN CON EFECTO NEÓN
// ===============================

const boton=document.querySelector(".btn");

setInterval(()=>{

boton.classList.toggle("glow");

},1200);

// ===============================
// AÑO AUTOMÁTICO FOOTER
// ===============================

const footer=document.querySelector("footer p");

if(footer){

footer.innerHTML="© "+new Date().getFullYear()+" RASK ROUTER - Todos los derechos reservados.";

}

// ===============================
// EFECTO PARALLAX HERO
// ===============================

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

let offset=window.pageYOffset;

hero.style.backgroundPositionY=offset*0.4+"px";

});

// ===============================
// EFECTO MOUSE DASHBOARD
// ===============================

const dashboard=document.querySelector(".dashboard");

if(dashboard){

dashboard.addEventListener("mousemove",(e)=>{

const x=e.offsetX;

const y=e.offsetY;

dashboard.style.background=

`radial-gradient(circle at ${x}px ${y}px,

rgba(0,212,255,.25),

rgba(255,255,255,.05))`;

});

dashboard.addEventListener("mouseleave",()=>{

dashboard.style.background="rgba(255,255,255,.08)";

});

}

// ===============================
// REVELAR ELEMENTOS
// ===============================

const style=document.createElement("style");

style.innerHTML=`

.hidden{

opacity:0;

transform:translateY(60px);

transition:1s;

}

.show{

opacity:1;

transform:translateY(0);

}

.glow{

box-shadow:0 0 35px cyan;

}

`;

document.head.appendChild(style);

// ===============================
// MENSAJE DE CONSOLA
// ===============================

console.log("%cRASK ROUTER","font-size:28px;color:#00D4FF;font-weight:bold;");
console.log("%cSistema de logística cargado correctamente.","color:white;font-size:15px;");

//======== qr========//
document.getElementById("btnCliente").addEventListener("click",function(){

fetch("clientes.json")

.then(res=>res.json())

.then(datos=>{

const cliente=datos.clientes[0];

document.getElementById("infoCliente").innerHTML=`

<h3>Información del Cliente</h3>

<p><strong>ID:</strong> ${cliente.id}</p>

<p><strong>Nombre:</strong> ${cliente.nombre}</p>

<p><strong>Teléfono:</strong> ${cliente.telefono}</p>

<p><strong>Correo:</strong> ${cliente.correo}</p>

<p><strong>Dirección:</strong> ${cliente.direccion}</p>

<p><strong>Pedido:</strong> ${cliente.pedido}</p>

<p><strong>Estado:</strong> ${cliente.estado}</p>

`;

});

});