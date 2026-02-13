export default class Usuari {
    constructor(nom, email) {
        this._nom = nom;
        this._email = email
    }

    set nom(name) {
        this.nom = name;
    }

    set email(email) {
        this.email = email
    }

    get nom() {
        return this._nom;
    }

    get email() {
        return this._email;
    }

    printUser() {
        return `${this._nom} : ${this._email}`;
    }
}