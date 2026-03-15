export default class Cl_vPersonal{
    inNombre : HTMLInputElement;
    inTipo : HTMLSelectElement;
    inGana : HTMLInputElement;
    btCancelar: any;
    btAceptar: any;
    vista: HTMLElement;

    constructor(){
        this.vista = document.getElementById("personal") as HTMLElement;
        this.inNombre = document.getElementById("perosnal_inNombre") as HTMLInputElement;
        this.inTipo = document.getElementById("personal_inTipo") as HTMLSelectElement;
        this.inGana = document.getElementById("personal_inGana") as HTMLInputElement;
        this.btCancelar = document.getElementById("personal_btCancelar");
        this.btAceptar = document.getElementById("personal_btAceptar");
        this.mostrar();
    }

    get nombre(): string {
        return this.inNombre.value;
    }
    get tipo(): string{
        return this.inTipo.value;
    }
    get gana():number{
        return +this.inGana.value;
    }
    mostrar():void{
        if (this.vista== null) return;
        this.vista.hidden = false
    }
    ocultar():void{
        if(this.vista==null)return;
        this.vista.hidden = true
    }

}