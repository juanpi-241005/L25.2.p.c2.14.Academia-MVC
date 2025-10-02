import Cl_controlador from "./controlador.js";

export default class Cl_vAspirante{
    public controlador: Cl_controlador | null = null;
    private inNombre: HTMLInputElement;
    private inCondicion: HTMLInputElement;
    private inCursoElegido: HTMLInputElement;
    public btProcesar: HTMLElement;

    constructor(){
        this.inNombre = document.getElementById("aspiranteForm_inNombre") as HTMLInputElement;
        this.inCondicion = document.getElementById("aspiranteForm_inCondicion") as HTMLInputElement;
        this.inCursoElegido = document.getElementById("aspiranteForm_inCursoElegido") as HTMLInputElement;
        this.btProcesar = document.getElementById("aspiranteForm_btProcesar") as HTMLElement;

        if(!this.inNombre || !this.inCondicion || !this.inCursoElegido)
            throw new Error("Error en la inicialización de la Vista")
        this.inCondicion.oninput = () => 
          (this.inCondicion.value = this.inCondicion.value.toUpperCase());
        this.btProcesar.onclick = () => {
            if(!this.controlador)
                throw new Error("Error: no hay Controlador en la Vista")
            this.controlador.procesarAspirante();
        };
    }

    get nombre(): string{
        if(!this.inNombre)
            throw new Error("Error: Elemento inNombre no Inicializado")
        return this.inNombre.value;
    }

    get condicion(): string{
        if(!this.inCondicion)
            throw new Error("Error: Elemento inCondicion no Inicializado")
        return this.inCondicion.value;
    }

    get cursoElegido(): number{
        if(!this.inCursoElegido)
            throw new Error("Erros: Elemento inCursoElegido no Inicializado")
        return +this.inCursoElegido.value;
    }
}