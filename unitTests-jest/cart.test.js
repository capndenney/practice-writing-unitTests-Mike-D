const carts = require('../cart.js');

let starterCart = [
    {item: "apple", quantity: 5},
    {item: "orange", quantity: 4},
    {item: "pear", quantity: 14}
];

let removeCart = [
    {item: "apple", quantity: 5},
    {item: "orange", quantity: 4}
];

//Add Item Function Tests
describe("The addItem function", function() {

    test('should return message describing items added.',
function() {
    expect(carts.addItem(starterCart, "banana", 5)
    ).toBe('Added 5 banana(s) to the cart.')
});

    test('should return an error for an incorrect input.',
function() {
    expect(carts.addItem(starterCart, "banana", "three")
    ).toBe('Quantity must be a positive whole number')
});

    test('should return an error for an incorrect input.',
function() {
    expect(carts.addItem(starterCart, "banana", -5)
    ).toBe('Quantity must be a positive whole number')
});

    test('should return an error for an incorrect input.',
function() {
    expect(carts.addItem(starterCart, "banana", 0)
    ).toBe('Quantity must be a positive whole number')
});

});

//Remove Item Function Tests
describe("The removeItem function", function() {

    beforeEach(() => {
        starterCart = [
            {item: "apple", quantity: 5},
            {item: "orange", quantity: 4},
            {item: "pear", quantity: 14}
        ];
    })

    test('Should return the existing cart for items not in the cart.',
function() {
    expect(carts.removeItem(starterCart, "papaya")
    ).toEqual(starterCart)
});

    test('should return the starter cart without pears in the array.',
function() {
    expect(carts.removeItem(starterCart, "pear")
    ).toEqual(removeCart)
});

    test('should return an error for an incorrect input.',
function() {
    expect(() => carts.removeItem(starterCart, false)
    ).toThrow(`Please enter a string.`)
});

    test('should return an error for an incorrect input.',
function() {
    expect(() => carts.removeItem(starterCart, 42)
    ).toThrow('Please enter a string.')
});

});