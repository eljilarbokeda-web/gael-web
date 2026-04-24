// const carrito = document.querySelector("#carrito");
// console.log(carrito);

// const { jsx } = require("react/jsx-runtime");

// // const carrito = document.getElementById("carrito");
// // const carrito = document.getElementsByClassName("carrito")
//  const carrito = document.getElementsByName("img")
//   console.log(carrito);


// eventos de js
// eventos del mouse
// listeners: es poner algo
// evento click

// const carrito = document.querySelector("#carrito");
// carrito.addEventListener("clik",()=>{
//     alert("diste clik en el carrito");

document.addEventListener("DOMContentLoaded",(e)=>{
    const contenedor_carrito = document.getElementById("contenedor-carrito");
    const carrito_count = document.getElementsByClassName("carrito-count")[0];
    let count = 0;
    const carrito = document.querySelector(".carrito");
    let totalcarrito = [];
    const buttons = document.querySelectorAll(".btn");
    buttons.forEach(button=>{
        button.addEventListener("click",(e)=>{
            count++
            carrito_count.textContent = count
            button.textContent = "Producto agregado";
            button.classList.remove('btn-primary')
            button.classList.add('btn-success');
            e.preventDefault();//previene el comportamiento por defecto
            const data = e.target.closest(".producto")
            leerDatos(data);

             
            setTimeout(()=>{
        button.textContent = "Agregar al carrito";

        button.classList.remove('btn-success');

        button.classList.add('btn-primary');  

        },1000)
            
        })

        function leerDatos(producto){
        //aqui cree la objeto
        
        const infoProducto = {
            img: producto.querySelector('img').src,
            titulo : producto.querySelector('h5').textcontent,
            precio: parseInt(producto.querySelector('.precio').textContent),
            id : producto.querySelector('a').getAttribute('data-id'),
            cantidad : 1

        }
            console.log(infoProducto);
            

        // for(let i = 0; i < 10; i++){
        //     console.log(i);
            
        // }

        const existe = totalcarrito.some(producto=>{
            producto.id === infoProducto.id
        });
        if (existe) {
        totalcarrito = totalcarrito.map(producto=>{
            if (producto.id == infoProducto.id) {
                producto.cantidad++   
            }
            return producto;
        }) 

        } else {
            totalcarrito.push(infoProducto);
            
        }
        

        MostarCarrito(totalcarrito);
        }

        
        function MostarCarrito(totalcarrito){
          const tbody = document.querySelector('#lista-carrito tbody');
          const nombre = "angel"
            // console.log(`este es mi nombre ${nombre}`);
            const Total_productos = document.querySelector('#total-carrito');
            let sumatotal = 0
           tbody.innerHTML = "";
            totalcarrito.forEach(producto=>{
              const row = document.createElement('tr');
              let total = producto.precio * producto.cantidad 
              row.innerHTML = `
                    <td><img src="${producto.img}" width="50"></td>
                    <td>${producto.titulo}</td>
                    <td>$${total}</td>
                    <td>${producto.cantidad}</td>
                    <td><a href="#" class="btn btn-danger" data-id="${producto.id}">x</a></td>
            `;

            sumatotal += total;
            console.log(sumatotal);
            Total_productos.textContent = `Total: $${sumatotal}`;

            tbody.appendChild(row);//agregar un hijo,,
            
            });

        
        }
        
    })
    
})
