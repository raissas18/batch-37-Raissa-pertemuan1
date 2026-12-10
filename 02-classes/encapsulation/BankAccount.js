export default class BankAccount {

    // 1. Field privat
    #accountNumber
    #ownerName
    #balance

    constructor(accountNumber,
        ownerName,
        balance = 0) {
        if (!accountNumber || typeof accountNumber !== 'string')
            throw new TypeError('accountNumber wajib berupa string yang valid');

        if (!ownerName || typeof ownerName !== 'string')
            throw new TypeError('ownerName wajib berupa string yang valid');

        if (typeof balance !== 'number' || balance < 0 || Number.isNaN(balance))
            throw new RangeError('balance awal harus angka >= 0');

        //menyimpan value accountNumber,ownerName, dan balance ke private field
        this.#accountNumber = accountNumber;
        this.#ownerName = ownerName;
        this.#balance = Math.round(balance * 100) / 100;


    }

    // 2. accountNumber bersifat read-only (hanya getter, tanpa setter)
    get accountNumber() {
        return this.#accountNumber;
    }

    // Getter balance sesuai class diagram <<get>> balance()
    get balance() {
        return this.#balance
    }

    deposit(amount) {
        if (typeof amount !== 'number' || Number.isNaN(amount))
            throw new TypeError('amount harus berupa angka yang valid')
        if (amount <= 0) throw new RangeError('Nominal deposit harus lebih besar dari 0')

        this.#balance = Math.round((this.#balance + amount) * 100) / 100;

    }

    withdraw(amount) {
        if (typeof amount !== 'number' || Number.isNaN(amount))
            throw new TypeError('amount harus berupa angka yang valid')
        if (amount <= 0) throw new RangeError('Nominal withdraw harus lebih besar dari 0')
        if (amount > this.#balance) throw new RangeError('Saldo tidak mencukupi')
        this.#balance = this.#balance - amount
    }

    // 4. Mengembalikan representasi plain object
    toJSON() {
        return {
            accountNumber: this.#accountNumber,
            ownerName: this.#ownerName,
            balance: this.#balance,
        };
    }



}