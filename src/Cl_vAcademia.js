import Cl_mAspirante from "./Cl_mAspirante.js";
import Cl_vAspirante from "./Cl_vAspirante.js";

export default class Cl_vAcademia{
    constructor(){
        this._controlador = null;
        this.mAspirante = null;
        this.salida = document.getElementById("mainForm_salida");
        if(!this.salida)
            throw new Error("Elemento salida no definido");
        this.vAspirante = new Cl_vAspirante();
    }

    set controlador(controlador){
        this._controlador = controlador
        this.vAspirante.controlador = controlador;
    }
    get controlador(){
        return this._controlador;
    }

    procesarAspirante(){
        this.mAspirante = new Cl_mAspirante({
            nombre: this.vAspirante.nombre,
            condicion: this.vAspirante.condicion,
            cursoElegido: this.vAspirante.cursoElegido,
        });
        return this.mAspirante;
    }

    reportarAspirante({totalInscritosMatematica = 0, totalInscritosQuimica = 0, montoTotalRecibido = 0}){
        if(!this.mAspirante)
            throw new Error("No hay Aspirantes Procesados");

        this.salida.innerHTML += `<br><br>
        ${this.mAspirante.nombre} debe pagar $${this.mAspirante.montoAPagar()}
        <br>Se inscribieron ${totalInscritosMatematica} estudiantes en Matemática
        <br>Se inscribieron ${totalInscritosQuimica} estudiantes en Química
        <br>La Academia recibe un total de $${montoTotalRecibido}`;
    }
}