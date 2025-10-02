export default class Cl_vAspirante{
    constructor(){
        this.controlador = null;
        this.inNombre = document.getElementById("aspiranteForm_inNombre");
        this.inCondicion = document.getElementById("aspiranteForm_inCondicion");
        this.inCursoElegido = document.getElementById("aspiranteForm_inCursoElegido");
        this.btProcesar = document.getElementById("aspiranteForm_btProcesar");

        if(!this.inNombre || !this.inCondicion || !this.inCursoElegido)
            throw new Error("Alguno de los Inputs no Existen");

        this.inCondicion.oninput = () => 
          (this.inCondicion.value = this.inCondicion.value.toUpperCase());
        this.btProcesar.onclick = () => {
            if(!this.controlador)
                throw new Error("No hay Controlador en la vista Menor");
            this.controlador.procesarAspirante();
        };
    }

    get nombre(){
        if(!this.inNombre)
            throw new Error("Elemento inNombre no Inicializado");
        return this.inNombre.value;
    }

    get condicion(){
        if(!this.inCondicion)
            throw new Error("Elemento inCondicion no Inicializado");
        return this.inCondicion.value;
    }

    get cursoElegido(){
        if(!this.inCursoElegido)
            throw new Error("Elemento inCursoElegido");
        return this.inCursoElegido.value;
    }
}