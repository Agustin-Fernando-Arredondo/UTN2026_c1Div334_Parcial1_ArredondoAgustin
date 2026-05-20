
//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{
    let carritoGuardado = localStorage.getItem("carrito");

    if (carritoGuardado == null) {
        carritoGuardado = [];
    }

    else
        {
            carritoGuardado = JSON.parse(carritoGuardado);
        } 
    return carritoGuardado; 
}


function cargarProductosCarrito() 
{
    let tablaCarrito = document.getElementById("tabla-carrito");

    let valorFinal = document.getElementById("valor-final"); //Representa el texto que se muestra junto al totalFinal

    let carrito = obtenerCarrito();

    let totalFinal = 0; //Representa el valor del total a pagar

    if (carrito.length == 0)
    {
        valorFinal.textContent = "El valor final a pagar es de: 0$"; //En caso de no tener productos en nuestro carrito, modificamos el texto de valorFinal para que diga $0
        return; //Return vacío para evitar if y else anidados
    }

    carrito.forEach(producto => 
        {
            if (producto.cantidad < 1)
            {
                return; //En caso de que la cantidad del producto sea 0 no vamos a mostrar nada, retornamos.
            }

            tablaCarrito.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>$${producto.precio}</td>
            </tr>`

            //tr se refiere a filas en la tabla, cada td es una celda. Por cada elemento se crea una fila.
            
            totalFinal += producto.precio * producto.cantidad; //Sumo al total final lo que corresponde por cada producto seleccionado

        });

    valorFinal.textContent = `El valor final a pagar es de: $${totalFinal}` //En este caso se usan las backticks para poder expresar el totalFinal con la variable correspondiente

}

function limpiarCarrito() 
{
    localStorage.clear()
    alert("Carrito limpiado correctamente");
    location.reload()
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});