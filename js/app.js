//Constructores
function Seguro(marca, year, tipo){

    this.marca=marca;
    this.year= year;
    this.tipo= tipo;

}

//realiza la cotizacion con los datos 
Seguro.prototype.cotizarSeguro= function(){
    /*
        1= Americano incrementa en 1.15
        2= Asiatico incrementa 1.05
        3= Europeo incrementa 1.35
    */
    let cantidad;
    const base= 2000;

   switch(this.marca){
    case '1':
        cantidad= base* 1.15;
        break;
    case '2':
        cantidad=base*1.05;
        break;
    case '3':
        cantidad=base*1.35;
        break;
    default:
        break;
   }
   console.log(cantidad)

   //leer el año
   const diferencia = new Date().getFullYear() - this.year;
   //cada año la diferencia es mayor, el costo se reduceun 3%
   cantidad-= ((diferencia * 3) * cantidad)/100

   console.log(cantidad)

   /*
    si el seguro es basico se multiplica por un 30 porciento mas
    si el seguro es completo se multiplica por un 50 porciento mas
   */

   if(this.tipo==='basico'){
        cantidad*= 1.30
   } else{
        cantidad*= 1.50
   }
   return cantidad;

}
 
function UI(){}


//llena las opciones de los años
UI.prototype.llenarOpciones= ()=>{
    const max= new Date().getFullYear(),
          min= max-25; 

    const selectYear= document.querySelector('#year');
    for(let i= max; i> min; i--){
        let option= document.createElement('option');
        option.value= i;
        option.textContent= i;
        selectYear.appendChild(option)
    }
             
}

//Muestra alertas en la pantalla

UI.prototype.mostrarMensaje= (mensaje, tipo) =>{
    const div= document.createElement('div');

    if(tipo=== 'error'){
        div.classList.add('error')
    } else{
        div.classList.add( 'correcto')
       
    }

    div.classList.add('mensaje', 'mt-10')
    div.textContent= mensaje;
    
    const formulario= document.querySelector('#cotizar-seguro')
    formulario.insertBefore(div, document.querySelector('#resultado'));

     setTimeout(()=>{
            div.remove()
        }, 3000)
}


UI.prototype.mostrarResultado= (total, seguro)=>{

    const {marca, year, tipo}= seguro;

    let textoMarca;

    switch(marca){
        case '1':
            textoMarca= 'Americano';
            break;
        case '2':
            textoMarca= 'Asiatico';
            break;
        case '3':
            textoMarca= 'Europeo';
            break;
        default:
            break;
    }

    //Crear el resultado
    const div=document.createElement('div')
    div.classList.add('mt-10');
    div.innerHTML= `
        <p class="header">Tu Resumen</p>
        <p class="font-bold">Marca: <span class="font-normal"> $${textoMarca}</span></p>
        <p class="font-bold">Año: <span class="font-normal"> ${year}</span></p>
        <p class="font-bold">Total: <span class="font-normal"> ${total}</span></p>
        <p class="font-bold">Tipo de seguro: <span class="font-normal capitalize"> ${tipo}</span></p>


    `;

    const resultadoDIV= document.querySelector('#resultado');

    //Mostrar el spinner
    const spinner= document.querySelector('#cargando');
    spinner.style.display= 'block';
    setTimeout(()=>{
        spinner.style.display= 'none';//se borra elspinner 
        resultadoDIV.appendChild(div); // se muestra el resultado
    },3000)



}

//instanciar UI
const ui= new UI();
console.log( ui)

document.addEventListener('DOMContentLoaded', ()=>{
    ui.llenarOpciones(); //llena el select con los años
})

eventListeners();
function eventListeners(){
    const formulario= document.querySelector('#cotizar-seguro')
    formulario.addEventListener('submit', cotizarSeguro)
}

function cotizarSeguro(e){
    e.preventDefault();

    //Leer la marca seleccionada
    const marca= document.querySelector('#marca').value;



    //Leer el año seleccionado
    const year= document.querySelector('#year').value;


    //Leer el tipo de cobertura
    const tipo= document.querySelector('input[name="tipo"]:checked').value;
    
    if (marca=== '' || year=== '' || tipo=== '' ){
        ui.mostrarMensaje('Todos los campos son obligatorios', 'error');
        return;
    }

    ui.mostrarMensaje('Cotizando...', 'exito')

     //ocultar las cotizaciones previas

    const resultados= document.querySelector('#resultado div')
    if(resultados!== null){
        resultados.remove();
    }
    

     //Instanciar seguro
    const seguro= new Seguro( marca, year, tipo)
    const total= seguro.cotizarSeguro()    

     //Utilizar prototype para cotizar
    ui.mostrarResultado(total, seguro)

}