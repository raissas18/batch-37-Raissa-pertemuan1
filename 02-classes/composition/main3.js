
import OrderItem,{Order} from './order.js'

const order = new Order("ORD-001");
order.addItem("Mechanical Keyboard", 750000, 2);
order.addItem("Mouse Pad", 150000, 1);
const copyItems = order.getItems();
copyItems.pop(); 
console.log("ITEM_COUNT:", order.getItems().length);
console.log(JSON.stringify(order.toJSON()));