export default class Cl_controlador{
    constructor(modelo, vista){
        this.modelo = modelo;
        this.vista = vista;
    }

    procesarAspirante(){
        this.modelo.procesarAspirante(this.vista.procesarAspirante());
        this.vista.reportarAspirante({
            totalInscritosMatematica: this.modelo.totalInscritosMatematica(),
            totalInscritosQuimica: this.modelo.totalInscritosQuimica(),
            montoTotalRecibido: this.modelo.montoTotalRecibido(),
        });
    }
}