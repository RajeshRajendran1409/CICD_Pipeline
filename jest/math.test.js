const core = require('./math');

test("checking the addition function", () => {
    expect(core.addition(10, 20)).toBe(30)
});

test ("checking the multiple function", () => {
    expect (core.multiple(20, 20)).toBe(400)
});

test ("checking the division function", () => {
    expect (core.division(20, 20)).toBe(1)
});

test ("checking the subtraction function", () => {
    expect (core.subtraction(30, 20)).toBe(10)
});