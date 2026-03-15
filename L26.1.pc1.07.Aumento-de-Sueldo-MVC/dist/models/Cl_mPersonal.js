export default class Cl_mPersonal {
    constructor({ nombre, tipo, gana } = {
        nombre: "",
        tipo: "",
        gana: 0,
    }) {
        this._nombre = "";
        this._tipo = "";
        this._gana = 0;
        this.nombre = nombre;
        this.tipo = tipo;
        this.gana = gana;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set tipo(tipo) {
        this._tipo = tipo;
    }
    get tipo() {
        return this._tipo;
    }
    set gana(gana) {
        this._gana = +gana;
    }
    get gana() {
        return this._gana;
    }
    get aumento() {
        if (this.tipo == "O")
            return this.gana * 0.2;
        else if (this.tipo == "A")
            return this.gana * 0.1;
        else
            return 0;
    }
}
//# sourceMappingURL=Cl_mPersonal.js.map