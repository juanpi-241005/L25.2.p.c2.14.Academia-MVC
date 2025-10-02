import Cl_vAspirante from "./Cl_vAspirante.js";
import Cl_controlador from "./controlador.js";
import Cl_mAspirante from "./Cl_mAspirante.js";

export default class Cl_vAcademia{
    private _controlador: Cl_controlador | null = null;
    private salida: HTMLElement;
    private vAspirante: Cl_vAspirante;
    private mAspirante: Cl_mAspirante | null = null;

    constructor(){
        this.salida = document.getElementById("mainForm_salida") as HTMLElement;
        if(!this.salida)
            throw new Error("Error: no se encontro mainForm_salida")
        this.vAspirante = new Cl_vAspirante();
    }

    set controlador(controlador: Cl_controlador | null){
        this._controlador = controlador;
        this.vAspirante.controlador = controlador;
    }
    get controlador(): Cl_controlador | null{
        return this._controlador;
    }

    procesarAspirante(): Cl_mAspirante{
        this.mAspirante = new Cl_mAspirante({
            nombre: this.vAspirante.nombre, 
            condicion: this.vAspirante.condicion, 
            cursoElegido: this.vAspirante.cursoElegido
        });
        return this.mAspirante;
    }

    reportarAspirante({totalInscritosMatematica = 0, totalInscritosQuimica = 0, montoTotalRecaudado = 0}){
        if(!this.salida)
            throw new Error("No hay Aspirantes Procesados");

        this.salida.innerHTML += `<br><br>
        <br>${this.mAspirante?.nombre} debe pagar $${this.mAspirante?.costoCurso()}
        <br>Se inscribieron ${totalInscritosMatematica} estudiantes en Matemática
        <br>Se inscribieron ${totalInscritosQuimica} estudiantes en Quimica
        <br>La academia recibe un total de $${montoTotalRecaudado}`;
    }
}