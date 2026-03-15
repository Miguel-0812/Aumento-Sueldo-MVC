import Cl_mPersonal from "./Cl_mPersonal.js";

export default class Cl_mEmpresa{
    private acAumento:number;
    private cntPersonal:number;

    constructor(){
        this.acAumento = 0;
        this.cntPersonal = 0;
    }
    procesarPersonal(p:Cl_mPersonal): void{

        this.acAumento+= p.aumento;
        this.cntPersonal++;

    }

    get totalAumento():number{
        return this.acAumento;
    }
    get cantidadPersonal():number{
        return this.cntPersonal;
    }
}