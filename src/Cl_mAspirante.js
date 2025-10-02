export default class Cl_mAspirante{
    constructor({nombre = "", condicion = "", cursoElegido = 1}){
        this._nombre = "";
        this._condicion = "";
        this._cursoElegido = 1;

        this.nombre = nombre;
        this.condicion = condicion;
        this.cursoElegido = cursoElegido;
    }

    set nombre(nombre){
        this._nombre = nombre;
    }
    get nombre(){
        return this._nombre;
    }

    set condicion(condicion){
        this._condicion = condicion;
    }
    get condicion(){
        return this._condicion;
    }

    set cursoElegido(cursoElegido){
        this._cursoElegido = +cursoElegido;
    }
    get cursoElegido(){
        return this._cursoElegido;
    }

    costoCurso(){
        if(this.cursoElegido === 1)
            return 10
        else if(this.cursoElegido === 2)
            return 15
        else return 0;
    }

    montoAPagar(){
        if(this.condicion === "BECADO")
            return this.costoCurso() * 0.5;
        else return this.costoCurso();
    }
}