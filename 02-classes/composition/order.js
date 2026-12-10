export default  class OrderItem{
    #productName
    #unitPrice
    #quantity
    constructor(productName,unitPrice,quantity){
        if(!productName || typeof productName !== 'string')
        throw new TypeError('productName wajib berupa string yang valid');

        if(typeof unitPrice !== 'number' || Number.isNaN(unitPrice)) 
        throw new TypeError('unitPrice wajib berupa angka yang valid');
         if(unitPrice < 0) throw new RangeError('unitPrice harus lebih dari 0');

        if(typeof quantity !== 'number' || Number.isNaN(quantity)) 
        throw new TypeError('quantity wajib berupa angka yang valid');
        if(quantity < 0) throw new RangeError('quantity harus lebih dari 0');
       
         //menyimpan value productName,unitPrice dan quantity ke atribut
        this.#productName = productName;
        this.#unitPrice = unitPrice;
        this.#quantity = quantity;

    }
    
    get productName() {
    return this.#productName;
  }

  get unitPrice() {
    return this.#unitPrice;
  }

  get quantity() {
    return this.#quantity;
  }

  subtotal() {
    return Math.round(this.#unitPrice * this.#quantity * 100) / 100;
  }


  toJSON() {
    return {
      productName: this.#productName,
      unitPrice: this.#unitPrice,
      quantity: this.#quantity,
      subtotal: this.subtotal(),
    };
  }
}


export class Order{
#orderId
#items
constructor(orderId){
 if(!orderId || typeof orderId !== 'string') 
 throw new TypeError('orderId wajib berupa string yang valid');

  //menyimpan value orderId,array item ke atribut
 this.#orderId = orderId;
 this.#items = [];

}

get orderId(){
    return this.#orderId;
}

addItem(name,price,qty){
    const item = new OrderItem(name,price,qty);
    this.#items.push(item);
}

getItems(){
    return [...this.#items]
}

totalAmount(){
    const total = this.#items.reduce((sum,item) => sum + item.subtotal(),0);
    return Math.round(total * 100) / 100;
}

toJSON(){
    return{
    orderId : this.#orderId,
    itemCount: this.#items.length,
    totalAmount: this.totalAmount(),
    items : this.#items.map((item) => item.toJSON()),
    }
}



}
  



