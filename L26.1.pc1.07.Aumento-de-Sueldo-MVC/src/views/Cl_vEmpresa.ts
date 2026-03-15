import Cl_mPersonal from "../models/Cl_mPersonal.js";
import Cl_mEmpresa from "../models/Cl_mEmpresa.js";

export default class Cl_vEmpresa{
    btAgregarPerson: HTMLButtonElement;
    lblAumentoPerson: HTMLLabelElement;
    lblAumentoTotal: HTMLLabelElement;
    lblCantidadPerson: HTMLLabelElement;

constructor(){
    this.btAgregarPerson = document.getElementById("body_btagregarPersonal") as HTMLButtonElement;
    this.lblAumentoPerson = document.getElementById("body_lblAumentoPerson") as HTMLLabelElement;
    this.lblAumentoTotal = document.getElementById("body_lblAumentoTotal") as HTMLLabelElement;
    this.lblCantidadPerson = document.getElementById("body_lblCantidadPerson") as HTMLLabelElement;
    }
    reporte({personal, empresa} : {personal: Cl_mPersonal, empresa: Cl_mEmpresa}):void{
        this.lblAumentoPerson!.innerHTML = `${personal.aumento}`;
        this.lblAumentoTotal!.innerHTML = `${empresa.totalAumento}`;
        this.lblCantidadPerson!.innerHTML =`${empresa.cantidadPersonal}`;
    }
}