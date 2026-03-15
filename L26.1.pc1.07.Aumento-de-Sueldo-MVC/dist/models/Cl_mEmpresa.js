export default class Cl_mEmpresa {
    constructor() {
        this.acAumento = 0;
        this.cntPersonal = 0;
    }
    procesarPersonal(p) {
        this.acAumento += p.aumento;
        this.cntPersonal++;
    }
    get totalAumento() {
        return this.acAumento;
    }
    get cantidadPersonal() {
        return this.cntPersonal;
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map