//pedir salario
//bonificacion
//si el salario esta comprendido dentro de 5000 o 10000 la boni va a ser del 10%
//menor al 5000, un aumento del 5% sobre el salarios
//descuentos
//-75 de parqueo
//calcular el isr, y el igss, sobre el salario base
//calcularme y mostrarme el salario de la persona, los descuentos aplicados y la boni aplicada
function calcular(){
    // const mensaje = document.getElementById("mensaje");
    const mensaje = document.createElement("p");
    mensaje.classList = "mensaje";
    const resultaldos = document.getElementById("resultados");
    resultaldos.appendChild(mensaje);
    try{
        resultaldos.innerText = '';
        let salario = parseFloat(document.getElementById("salario").value);
        if(!salario){
            mensaje.textContent = "Ingrese un valor en salario";
            resultaldos.appendChild(mensaje);
            return
        } 
        let bonificacion = 0;
        if(salario >=5000 && salario<=10000){
            bonificacion = (salario* 0.1);
        }else{
            bonificacion = (salario * 0.05);
        }
        //descuentos
        let parqueo = 75;
        let igss = (salario * 0.0483);
        let isr = (salario * 0.05);

        let salarioFinal = (salario + bonificacion - parqueo - igss - isr);
        //creacion de elementos
        const titulo1 = document.createElement("p");
        titulo1.textContent = "Salario ingresado:";
        resultaldos.appendChild(titulo1);
        const resSalario = document.createElement("p");
        resSalario.textContent = `$${salario}`;
        resSalario.classList = "salarioP";
        resultaldos.appendChild(resSalario);

        const titulo2 = document.createElement("p");
        titulo2.textContent = "Bonificaciones:";
        resultaldos.appendChild(titulo2);
        const resBonificacion = document.createElement("p");
        resBonificacion.textContent = `$${bonificacion.toFixed(2)}`;
        resBonificacion.classList = "bonificacionP";
        resultaldos.appendChild(resBonificacion);

        const titulo3 = document.createElement("p");
        titulo3.textContent = "Descuentos:";
        resultaldos.appendChild(titulo3);
        const resDescuento1 = document.createElement("p");
        resDescuento1.textContent = `Parqueo $${parqueo}`;
        resDescuento1.classList = "descuentoP";
        resultaldos.appendChild(resDescuento1);

        const resDescuento2 = document.createElement("p");
        resDescuento2.textContent = `IGSS: $${igss.toFixed(2)}`;
        resDescuento2.classList = "descuentoP";
        resultaldos.appendChild(resDescuento2);
        const resDescuento3 = document.createElement("p");
        resDescuento3.textContent = `ISR $${isr.toFixed(2)}`;
        resDescuento3.classList = "descuentoP";
        resultaldos.appendChild(resDescuento3);

        const titulo4 = document.createElement("p");
        titulo4.textContent = "Salario Final:";
        resultaldos.appendChild(titulo4);
        const resFinal = document.createElement("p");
        resFinal.textContent = `$${salarioFinal.toFixed(2)}`;
        resFinal.classList = "final";
        resultaldos.appendChild(resFinal);

    }
    catch(err){
        mensaje.textContent = `ha ocurrido un error, ${err}`;
    }
}