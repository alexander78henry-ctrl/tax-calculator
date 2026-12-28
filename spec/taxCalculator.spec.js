const { calculateTax, calculateTotal } = require("../script.js");

describe("Tax Calculator", function () {

    it("calculates 5% tax correctly", function () {
        expect(calculateTax(100, 5)).toBe(5);
    });

    it("calculates total including tax", function () {
        expect(calculateTotal(100, 5)).toBe(105);
    });

    it("returns zero tax for zero tax rate", function () {
        expect(calculateTax(100, 0)).toBe(0);
    });

    it("rejects negative amounts", function () {
        expect(function () {
            calculateTax(-100, 5);
        }).toThrowError();
    });

    it("rejects tax rates above 100%", function () {
        expect(function () {
            calculateTax(100, 150);
        }).toThrowError();
    });

    it("calculates decimal amounts correctly", function () {
        expect(calculateTax(50.50, 10)).toBe(5.05);
    });

    it("calculates 100% tax correctly", function () {
        expect(calculateTax(100, 100)).toBe(100);
    });

});
