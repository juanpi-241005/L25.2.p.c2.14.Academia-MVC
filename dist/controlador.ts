import Cl_mAcademia from "./Cl_mAcademia.js";
import Cl_vAcademia from "./Cl_vAcademia.js";

export default class Cl_controlador{
    public modelo: Cl_mAcademia;
    public vista: Cl_vAcademia;

    constructor(modelo: Cl_mAcademia, vista: Cl_vAcademia){
        this.modelo = modelo;
        this.vista = vista;
    }

    procesarAspirante(){
        this.modelo.procesarAspirante(this.vista.procesarAspirante());
        this.vista.reportarAspirante({
            totalInscritosMatematica: this.modelo.totalInscritosMatematica(),
            totalInscritosQuimica: this.modelo.totalInscritosQuimica(),
            montoTotalRecaudado: this.modelo.montoTotalRecaudado()
        });
    }
}