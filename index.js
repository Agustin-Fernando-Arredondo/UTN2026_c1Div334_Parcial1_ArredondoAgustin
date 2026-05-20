
//---En todas las funciones se priorizará la claridad del código para que sea fácilmente legible, se trabajará con variables---//

let carrito = []; //Usamos una variable global para carrito


//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carrito = localStorage.getItem("carrito"); //Hacemos una variable let dentro de la función

    if (carrito == null) 
    {
        carrito = [];
    }

    else
    {
        carrito = JSON.parse(carrito);
    }

    return carrito;
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    let carritoTextoPlano = JSON.stringify(carrito);
    localStorage.setItem("carrito", carritoTextoPlano);
}

function buscarProducto(carrito, nombre) //Usamos una función para buscar un producto en el carrito y no repetir código
{
    let productoEnCarrito = carrito.find(producto => producto.nombre == nombre)
    return productoEnCarrito;
}


function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let cardProducto = elementoClickeado.closest("li"); //Busca el li más cercano en el DOM para encontrar la card del Producto

    let nombreProducto = cardProducto.querySelector(".nombre-producto").textContent; //Averiguamos el nombre del producto a traves de la lista

    let precioProducto = cardProducto.querySelector(".precio-producto").textContent;

    let precioNumero = parseInt(precioProducto.replace("$", "")); //Parseo el String que originalmente saco de precioProducto a un int.

    carrito = obtenerCarrito();

    let productoEnCarrito = buscarProducto(carrito, nombreProducto) //Comparo para ver si el producto está ya añadido al carrito

    if (productoEnCarrito)
    {
        productoEnCarrito.cantidad += 1; //En caso de que esté, se suma a la key cantidad
    }

    else
    {
        carrito.push(
            {
                nombre : nombreProducto, precio : precioNumero, cantidad : 1 //En caso de que no esté, se pushea el objeto entero con la cantidad fijada en 1
            }
        );
    }

    alert(`Un/una: ${nombreProducto} fue agregado al carrito`); //Se avisa que un producto nuevo fue agregado al carrito

    console.log(carrito)
    guardarCarrito(carrito); //Guardo el carrito luego de modificarlo
    
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let cardProducto = elementoClickeado.closest("li"); //Misma situacion que en sumarAlCarrito

    let nombreProducto = cardProducto.querySelector(".nombre-producto").textContent;

    //No necesito el precio para eliminar un producto del carrito

    carrito = obtenerCarrito();

    if (carrito.length == 0)
    {
        alert("No hay ningún producto guardado en el carrito.");
        return //Se utilizarán returns vacios en los casos donde queremos evitar if-else anidados
    }

    let productoEnCarrito = buscarProducto(carrito, nombreProducto)

    if(!productoEnCarrito)
    {
        alert(`No hay más ${nombreProducto} en el carrito.`); //En caso de que no se encuentre el producto, se ejecuta este alert
        return
    }

    else
    {
        productoEnCarrito.cantidad -= 1; //Restamos uno a la key cantidad del producto

        alert(`Un/una: ${nombreProducto} fue eliminado del carrito`); //Avisamos del producto eliminado

        carrito = carrito.filter(producto => producto.cantidad > 0); //Verifico que la cantidad de todos los productos sean mayor a 0

        console.log(carrito)

        guardarCarrito(carrito) //Guardo el carrito luego de modificarlo

    }


}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
