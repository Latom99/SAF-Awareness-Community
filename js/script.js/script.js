document.addEventListener("DOMContentLoaded",function(){ //Este comando verifica que la página termine de cargar antes de ejecutar su código.
	console.log("Consola y sistema interactivo de SAF-Awareness-Community iniciado."); //Nos enseña un mensaje de la consola del navegador que nuestro script inicio exitosamente.
	
const formulario=document.querySelector("form"); //Se escoge el form del documento y el contador de apoyos.
const contadorElemento=document.getElementById("contador-seguidores o apoyo");

if(contadorElemento){ //Este comando busca en la memoria del navegador de la página si el numero fue guardado anteriormente.
	let numeroGuardado=localStorage.getItem("totalSeguidores/Apoyos");
	if(numeroGuardado){ //Verifica si existía un numero o registro previo, además lo convierte a un número.
		contadorElemento.textContent=parseInt(numeroGuardado).toLocaleString();
}else{ //Si el usuario es el primero que entra el cambiará o definirá el valor inicial predefinido o número de nuestra meta.
	contadorElemento.textContent="0";
}
}


if(formulario){ //Monitorea cuando el usuario presiona el botón de submit o enviar.
	formulario.addEventListener("submit",function(event){
		event.preventDefault();//Este comando nos permite evitar que se recargue la página automáticamente.
		const emailInput=document.getElementById("email"); //Adquiere los valores o datos ingresados en sus campos respectivos de correo y nombre. 
		const nombreInput=document.getElementById("Nombre");
		
		if(!emailInput.value.includes("@") ||emailInput.value.trim() === ""){ //Este comando valida si el campo del correo electrónico se quedó vacío o si no contiene el símbolo del @.
			alert("Por favor, ingrese su correo electronico o un email valido antes de enviar.");
			event.preventDefault(); //El previene que envié si hay algún tipo de error.
		}else{
			alert(`!Gracias por unirse a la causa, ${nombreInput.value ||"amigo/a"}! Juntos con tu ayuda nos ayudaras a limpiar el aire con SAF.`);
			//Alert se usa para mostrar un mensaje de alerta. Además , en nuestro mensaje sale el mensaje con el nombre del usuario que ingreso.
			
			if(contadorElemento){ //Incrementa el contador de la página si existe.
				let numeroActual=parseInt(contadorElemento.textContent.replace(/,/g,"")) ||0; //Convierte el número a entero y le quita las comas.
				numeroActual += 1; //Este comando sirve para aumentar el contador por 1.
				
				contadorElemento.textContent=numeroActual.toLocaleString(); //Actualiza el texto de la página con el nuevo número aumentado.
				localstorage.setItem("totalSeguidores/Apoyos",numeroActual); //Nos permite guardar el nuevo número actualizado dentro de la página y el navegador.
			}
		}
	});
}
const secciones= document.querySelectorAll("section"); //Identifica todas las etiquetas section de las páginas.
secciones.forEach((seccion,index)=>{ //Aplica efectos de transición y animación dinámica.
	seccion.style.opacity="0"; //Establece el estado inicial de los sections. Además, los desplaza hacia abajo.
	seccion.style.transform="translateY(20px)";
	seccion.style.transition="opacity 0.6s ease-out,transform 0.6s ease-out";
	setTimeout(()=>{ //Aplica un timeout o retraso para que los sections aparezcan de una forma más fluida y fácil para cargar en la página.
		seccion.style.opacity="1";
		seccion.style.transform="translateY(0)";
	},150 *(index +1));
});
});

//IA usada Gemini.
//Fue utilizada para proveer comandos y arreglar errores de sintaxis.
//Código o comandos proveídos: event.preventDefault(); ,const secciones= document.querySelectorAll("section"); ,let numeroGuardado=localStorage.getItem("totalSeguidores/Apoyos"); ,${nombreInput.value ||"amigo/a"} ,if(!emailInput.value.includes("@") ||emailInput.value.trim() === "").
