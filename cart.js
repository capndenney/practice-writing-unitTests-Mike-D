Class Product {
    constructor (itemName, quantity = 1) {
        this.itemName = itemName;
        this.quantity = quantity;
    }
}

function addItem (cart, item, quantity) {
    const newItem = new Product (
        item,
        quantity
    )
    cart.push(newItem);
    console.log(`Added ${newItem.quantity} ${newItem.item}(s) to the cart.`)
}

function removeItem (cart, item) {
    const cutItem = cart.findIndex(cart => cart.itemName === item);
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