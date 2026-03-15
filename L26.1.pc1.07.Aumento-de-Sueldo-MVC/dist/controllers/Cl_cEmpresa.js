import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cPersonal from "./Cl_cPersonal.js";
export default class Cl_cEmpresa {
    constructor() {
        this.mEmpresa = new Cl_mEmpresa();
        this.vEmpresa = new Cl_vEmpresa();
        this.vEmpresa.btAgregarPerson.onclick = () => this.procesarPersonal();
    }
    procesarPersonal() {
        new Cl_cPersonal({ callback: (personal) => {
                if (personal) {
                    this.mEmpresa.procesarPersonal(personal);
                    this.vEmpresa.reporte({ empresa: this.mEmpresa, personal });
                }
            },
        });
    }
}
//# sourceMappingURL=Cl_cEmpresa.js.map