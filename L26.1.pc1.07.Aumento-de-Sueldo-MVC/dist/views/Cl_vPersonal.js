export default class Cl_vPersonal {
    constructor() {
        this.vista = document.getElementById("personal");
        this.inNombre = document.getElementById("perosnal_inNombre");
        this.inTipo = document.getElementById("personal_inTipo");
        this.inGana = document.getElementById("personal_inGana");
        this.btCancelar = document.getElementById("personal_btCancelar");
        this.btAceptar = document.getElementById("personal_btAceptar");
        this.mostrar();
    }
    get nombre() {
        return this.inNombre.value;
    }
    get tipo() {
        return this.inTipo.value;
    }
    get gana() {
        return +this.inGana.value;
    }
    mostrar() {
        if (this.vista == null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista == null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vPersonal.js.map