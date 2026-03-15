export default class Cl_mPersonal{
    private _nombre:string ="";
    private _tipo:string = "";
    private _gana:number = 0;
    constructor({nombre,tipo,gana}:{nombre:string; tipo:string; gana:number}={
    nombre: "",
    tipo : "",
    gana: 0,
}
){this.nombre = nombre;
    this.tipo = tipo;
    this.gana = gana;
}

set nombre(nombre:string){
    this._nombre= nombre;
}
get nombre():string{
    return this._nombre;
}
set tipo(tipo:string){
    this._tipo = tipo;
}
get tipo():string{
    return this._tipo;
}
set gana(gana:number){
    this._gana = +gana;
}
get gana():number{
    return this._gana;
}

get aumento(): number{
    if (this.tipo =="O")
    return this.gana*0.2
    else if(this.tipo== "A")
    return this.gana*0.1
    else return 0;
}

}