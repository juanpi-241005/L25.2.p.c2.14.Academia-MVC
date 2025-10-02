export default class Cl_mAspirante{
    private _nombre: string = "";
    private _condicion: string = "";
    private _cursoElegido: number = 1;
    constructor({nombre = "", condicion = "", cursoElegido = 1}){
        this._nombre = nombre;
        this._condicion = condicion;
        this._cursoElegido = cursoElegido;
    }

    public set nombre(nombre: string){
        this._nombre = nombre;
    }
    public get nombre(): string{
        return this._nombre;
    }

    public set condicion(condicion: string){
        this._condicion = condicion;
    }
    public get condicion(): string{
        return this._condicion;
    }

    public set cursoElegido(cursoElegido: number){
        this._cursoElegido = +cursoElegido;
    }
    public get cursoElegido(): number{
        return this._cursoElegido;
    }

    public costoCurso(): number{
        if(this.cursoElegido === 1)
            return 10
        else if(this.cursoElegido === 2)
            return 15
        else return 0;
    }

    public montoAPagar(): number{
        if(this.condicion === "BECADO")
            return this.costoCurso() * 0.5
        else return this.costoCurso();
    }
}