import U from "./Usuaris.js";

export default class GestioUsuaris {

    constructor() {
        this._llistaUsuaris = []
    }

    addUser(name, email) {
        this._llistaUsuaris.push(new U(name, email))
    }

    delUser(name) {
        this._llistaUsuaris.forEach((valor, index) => {
            if (valor.nom == name) {
                this._llistaUsuaris.splice(index, 1);
                return;
            }
        });
    }

    get llistaUsuaris() {
        return this._llistaUsuaris;
    }

    printUsers() {
        let cadenaUsuaris = [];
        this._llistaUsuaris.forEach((valor, index) => {
            cadenaUsuaris.push(valor.printUser());
        });
        return cadenaUsuaris;
    }

    comprobarRepetit(name, email) {
        for (let i = 0; i < this._llistaUsuaris.length; i++) {
            if (this._llistaUsuaris[i].nom == name && this._llistaUsuaris[i].email == email) {
                return false;
            }
        }
        return true;
    }
}