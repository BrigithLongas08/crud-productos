const productForm = document.getElementById("productForm");
const productTable = document.getElementById("productTable");

let productos = JSON.parse(localStorage.getItem("productos")) || [];
let editIndex = null;

mostrarProductos();

productForm.addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const cantidad = document.getElementById("cantidad").value;
    const categoria = document.getElementById("categoria").value;

    const producto = {
        nombre,
        precio,
        cantidad,
        categoria
    };

    if(editIndex === null){
        productos.push(producto);
    }else{
        productos[editIndex] = producto;
        editIndex = null;
    }

    guardarLocalStorage();
    mostrarProductos();
    productForm.reset();
});

function mostrarProductos(){

    productTable.innerHTML = "";

    productos.forEach((producto, index) => {

        productTable.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio}</td>
                <td>${producto.cantidad}</td>
                <td>${producto.categoria}</td>
                <td>
                    <button class="btn-editar" onclick="editarProducto(${index})">
                        Editar
                    </button>

                    <button class="btn-eliminar" onclick="eliminarProducto(${index})">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
}

function guardarLocalStorage(){
    localStorage.setItem("productos", JSON.stringify(productos));
}

function eliminarProducto(index){

    if(confirm("¿Deseas eliminar este producto?")){

        productos.splice(index,1);

        guardarLocalStorage();
        mostrarProductos();
    }
}

function editarProducto(index){

    const producto = productos[index];

    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("cantidad").value = producto.cantidad;
    document.getElementById("categoria").value = producto.categoria;

    editIndex = index;
}