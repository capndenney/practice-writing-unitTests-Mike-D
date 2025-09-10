class Product {
    constructor (item, quantity = 1) {
        this.item = item;
        this.quantity = quantity;
    }
}

function addItem (cart, item, quantity) {
    const newItem = new Product (
        item,
        quantity
    )
    cart.push(newItem);
    return `Added ${newItem.quantity} ${newItem.item}(s) to the cart.`
}

function removeItem (cart, item) {
    const cutItem = cart.findIndex(cart => cart.item === item);
    cart.splice(cutItem,1);
    return cart;
}

function getTotalItems(cart) {
    return cart.reduce((acc, cur) => acc + cur.quantity, 0);
}

module.exports = {
    addItem,
    removeItem,
    getTotalItems
};