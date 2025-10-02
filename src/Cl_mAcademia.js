export default class Cl_mAcademia{
    constructor(){
        this.cntInscritosMatematica = 0;
        this.cntInscritosQuimica = 0;
        this.acMontoAPagar = 0;
    }

    procesarAspirante(aspirante){
        this.acMontoAPagar += aspirante.montoAPagar();

        if(aspirante.cursoElegido === 1)
            this.cntInscritosMatematica++
        else this.cntInscritosQuimica++
    }

    totalInscritosMatematica(){
        return this.cntInscritosMatematica;
    }

    totalInscritosQuimica(){
        return this.cntInscritosQuimica;
    }

    montoTotalRecibido(){
        return this.acMontoAPagar;
    }
}