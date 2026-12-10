export default class Vehicle{
    constructor(brand,model){
        if(!brand || typeof brand !== 'string') 
    throw new TypeError('brand wajib berupa string yang valid');
       if(!model || typeof model !== 'string')
     throw new TypeError('model wajib berupa string yang valid')

    //menyimpan value brand,model dan speed ke atribut   
     this.brand= brand;
     this.model= model;
     this.speed = 0;

    }
   accelerate(delta){
    if(typeof delta !=='number' || Number.isNaN(delta)) 
        throw new TypeError ('delta harus berupa angka yang valid')

    if(delta <=0 ) throw new RangeError('delta harus lebih besar dari 0')
    
    this.speed += delta
    }

    brake(delta){
        if(typeof delta !== 'number' || Number.isNaN(delta)) 
        throw new TypeError ('delta harus berupa angka yang valid')
        if(delta < 0) 
        throw new RangeError('delta harus lebih besar dari 0');
      
        this.speed = Math.max(0, this.speed - delta)
    }

    info() {
    return `${this.brand} ${this.model} - Speed: ${this.speed} km/h)`;
  }

  toJSON(){
    return{
        brand: this.brand,
        model: this.model,
        speed: this.speed,
    }
  }



}

export class ElectricCar extends Vehicle{
#batteryLevel
constructor({brand,model,batteryLevel=100}={}){
    super(brand,model)
    if(typeof batteryLevel !== 'number' || Number.isNaN(batteryLevel)) 
    throw new TypeError('batteryLevel harus berupa angka yang valid');

    if(batteryLevel < 0 || batteryLevel > 100) 
    throw new RangeError('batteryLevel harus di antara 0 sampai 100');
    //menyimpan value batteryLevel ke atribut
    this.#batteryLevel = batteryLevel;
}

get batteryLevel(){
    return this.#batteryLevel;
}

charge(percent){
    if(typeof percent !== 'number'|| Number.isNaN(percent))
    throw new TypeError('percent harus berupa angka yang valid');
    if(percent < 0) throw new RangeError('percent harus lebih dari 0');

    this.#batteryLevel = Math.min(100, this.#batteryLevel + percent);

}

info(){
    return `${super.info()} | Battery: ${this.#batteryLevel}%`;
}

toJSON() {
    return {
      ...super.toJSON(),
      batteryLevel: this.#batteryLevel,
    };
  }

}