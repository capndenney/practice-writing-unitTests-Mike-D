const carts = require('../cart.js');

let starterCart = [
    {item: "apple", quantity: 5},
    {item: "orange", quantity: 4}
];

describe("addItem", function() {
    test('should return message describing items added.',
function() {
    expect(carts.addItem(starterCart, "banana", 5)
    ).toBe('Added 5 banana(s) to the cart.')
});

});