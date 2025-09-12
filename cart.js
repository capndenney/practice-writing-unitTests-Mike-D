class Product {
    constructor (item, quantity = 1) {
        this.item = item;
        this.quantity = quantity;
    }
}

function addItem (cart, item, quantity) {
    if(typeof(quantity) === 'number' && quantity > 0 && Number.isInteger(quantity)) {
    const newItem = new Product (
        item,
        quantity
    )
    cart.push(newItem);
    return `Added ${newItem.quantity} ${newItem.item}(s) to the cart.` 
    } else {return `Quantity must be a positive whole number`}
}

function removeItem (cart, item) {
    if (typeof(item) !== 'string') {
        throw new Error(`Please enter a string.`)
    } 
    const cutItem = cart.findIndex(cart => cart.item === item);
        if (cutItem === -1) {
             return cart;
        } else {
            cart.splice(cutItem,1);
            return cart; }
}

function getTotalItems(cart) { 
    if(typeof(cart))
    return cart.reduce((acc, cur) => acc + cur.quantity, 0);
}

module.exports = {
    addItem,
    removeItem,
    getTotalItems
};