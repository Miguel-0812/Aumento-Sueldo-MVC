export default class Cl_vEmpresa {
    constructor() {
        this.btAgregarPerson = document.getElementById("body_btagregarPersonal");
        this.lblAumentoPerson = document.getElementById("body_lblAumentoPerson");
        this.lblAumentoTotal = document.getElementById("body_lblAumentoTotal");
        this.lblCantidadPerson = document.getElementById("body_lblCantidadPerson");
    }
    reporte({ personal, empresa }) {
        this.lblAumentoPerson.innerHTML = `${personal.aumento}`;
        this.lblAumentoTotal.innerHTML = `${empresa.totalAumento}`;
        this.lblCantidadPerson.innerHTML = `${empresa.cantidadPersonal}`;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map