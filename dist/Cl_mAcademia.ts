import Cl_mAspirante from "./Cl_mAspirante.js";

export default class Cl_mAcademia{
    private cntInscritosMatematica: number = 0;
    private cntInscritosQuimica: number = 0;
    private acMontoAPagar: number = 0;

    constructor(){
        this.cntInscritosMatematica = 0;
        this.cntInscritosQuimica = 0;
        this.acMontoAPagar = 0;
    }

    public procesarAspirante(aspirante: Cl_mAspirante): void{
        this.acMontoAPagar += aspirante.montoAPagar();

        if(aspirante.cursoElegido === 1)
            this.cntInscritosMatematica++
        else this.cntInscritosQuimica++
    }

    public totalInscritosMatematica(): number{
        return this.cntInscritosMatematica;
    }

    public totalInscritosQuimica(): number{
        return this.cntInscritosQuimica;
    }

    public montoTotalRecaudado(): number{
        return this.acMontoAPagar;
    }
}