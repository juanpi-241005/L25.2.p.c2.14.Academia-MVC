/*14. ACADEMIA
Se dictan 2 cursos distintos (1, 2), de los cuales se conoce su nombre, precio y cantidad de
estudiantes a admitir. Por cada aspirante se conoce su nombre, condición (i. normal, ii. becado)
y curso a elegir. Los becados tendrán 50% dcto. Se desean procesar las inscripciones y reportar
por cada aspirante a) el monto a pagar, y por la academia: b) total inscritos en cada curso, y
c) monto total recibido.

La academia suministra el siguiente formato de salida, sabiendo que los cursos son
1: Matemáticas ($10 y 5 cupos) y Química ($15 y 4 cupos), y suponiendo que se procesaron a
Juan, Carlos, Ana y Raúl como aspirantes, quienes pedían los cursos 2, 1, 1, 1 respectivamente,
y que sólo Carlos y Raul eran becados: 

Juan debe pagar $15
Carlos debe pagar $10
Ana debe pagar $10
Raúl debe pagar $10

Se inscribieron 3 estudiantes en matemáticas
Se inscribieron 1 estudiantes en química
La academia recibe un total de $45 
*/

import Cl_vAcademia from "./Cl_vAcademia.js";
import Cl_mAcademia from "./Cl_mAcademia.js";
import Cl_controlador from "./controlador.js";
export default class Cl_principal{
    constructor(){
        let vista = new Cl_vAcademia();
        let modelo = new Cl_mAcademia();
        let controlador = new Cl_controlador(modelo, vista);
        vista.controlador = controlador;
    }
}