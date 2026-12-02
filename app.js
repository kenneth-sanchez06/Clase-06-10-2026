let usuarios = [];
const form = document.getElementById('formUsuario');
const tabla = document.getElementById('tablaUsuarios');
const inputArchivo = document.getElementById('importarJSON');
const bitnDescargar = document.getElementById('descargar');
//funcion de flecha
function generarID (){
    return usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
}
function mostrarUsuarios() {
    tabla.innerHTML = '';
    //Por cada usuario en el arreglo, crear una fila en la tabla
    usuarios.forEach((User,index) => {
        const row = document.getElementById('tr');
        row.innerHTML=`
        <td>${User.id}</td>
        <td>${User.nombre}</td>
        <td>${User.correo}</td>
        <td>
            <button onclick="eliminarUsuario(${index})">Eliminar</button>
        </td>
        `;
        tabla.appendChild(row);
    });
}
form.addEventListener('submit', (e) => {
    e.preventDefault(); //evita que se recargue la pagina
    const nombre = document.getElementById('nombre').value;
    const correo = document.getElementById('correo').value;
    //Agreagar usuario al arreglo con ID generado de forma automatica
    const objeto ={
        id: generarID(),
        nombre: nombre,
        correo: correo
    };
    usuarios.push(objeto);
    mostrarUsuarios();
    form.reset();
    
});