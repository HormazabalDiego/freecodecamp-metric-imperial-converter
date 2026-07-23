const chai = require('chai');
const assert = chai.assert;

const ConvertHandler = require(
  '../controllers/convertHandler.js'
);

const convertHandler = new ConvertHandler();

suite('Unit Tests', function () {
  test(
    'convertHandler should correctly read a whole number input.',
    function () {
      assert.equal(
        convertHandler.getNum('32L'),
        32
      );
    }
  );

  test(
    'convertHandler should correctly read a decimal number input.',
    function () {
      assert.equal(
        convertHandler.getNum('3.7L'),
        3.7
      );
    }
  );

  test(
    'convertHandler should correctly read a fractional input.',
    function () {
      assert.equal(
        convertHandler.getNum('1/2kg'),
        0.5
      );
    }
  );

  test(
    'convertHandler should correctly read a fractional input with a decimal.',
    function () {
      assert.closeTo(
        convertHandler.getNum('3.5/2.1kg'),
        3.5 / 2.1,
        0.00001
      );
    }
  );

  test(
    'convertHandler should correctly return an error on a double-fraction.',
    function () {
      assert.equal(
        convertHandler.getNum('3/2/3kg'),
        'invalid number'
      );
    }
  );

  test(
    'convertHandler should correctly default to a numerical input of 1 when no numerical input is provided.',
    function () {
      assert.equal(
        convertHandler.getNum('kg'),
        1
      );
    }
  );

  test(
    'convertHandler should correctly read each valid input unit.',
    function () {
      assert.equal(convertHandler.getUnit('32gal'), 'gal');
      assert.equal(convertHandler.getUnit('32L'), 'L');
      assert.equal(convertHandler.getUnit('32lbs'), 'lbs');
      assert.equal(convertHandler.getUnit('32kg'), 'kg');
      assert.equal(convertHandler.getUnit('32mi'), 'mi');
      assert.equal(convertHandler.getUnit('32km'), 'km');
    }
  );

  test(
    'convertHandler should correctly return an error for an invalid input unit.',
    function () {
      assert.equal(
        convertHandler.getUnit('32min'),
        'invalid unit'
      );
    }
  );

  test(
    'convertHandler should correctly return the correct return unit for each valid input unit.',
    function () {
      assert.equal(
        convertHandler.getReturnUnit('gal'),
        'L'
      );

      assert.equal(
        convertHandler.getReturnUnit('L'),
        'gal'
      );

      assert.equal(
        convertHandler.getReturnUnit('lbs'),
        'kg'
      );

      assert.equal(
        convertHandler.getReturnUnit('kg'),
        'lbs'
      );

      assert.equal(
        convertHandler.getReturnUnit('mi'),
        'km'
      );

      assert.equal(
        convertHandler.getReturnUnit('km'),
        'mi'
      );
    }
  );

  test(
    'convertHandler should correctly return the spelled-out string unit for each valid input unit.',
    function () {
      assert.equal(
        convertHandler.spellOutUnit('gal'),
        'gallons'
      );

      assert.equal(
        convertHandler.spellOutUnit('L'),
        'liters'
      );

      assert.equal(
        convertHandler.spellOutUnit('lbs'),
        'pounds'
      );

      assert.equal(
        convertHandler.spellOutUnit('kg'),
        'kilograms'
      );

      assert.equal(
        convertHandler.spellOutUnit('mi'),
        'miles'
      );

      assert.equal(
        convertHandler.spellOutUnit('km'),
        'kilometers'
      );
    }
  );

  test(
    'convertHandler should correctly convert gal to L.',
    function () {
      assert.equal(
        convertHandler.convert(1, 'gal'),
        3.78541
      );
    }
  );

  test(
    'convertHandler should correctly convert L to gal.',
    function () {
      assert.equal(
        convertHandler.convert(1, 'L'),
        0.26417
      );
    }
  );

  test(
    'convertHandler should correctly convert mi to km.',
    function () {
      assert.equal(
        convertHandler.convert(1, 'mi'),
        1.60934
      );
    }
  );

  test(
    'convertHandler should correctly convert km to mi.',
    function () {
      assert.equal(
        convertHandler.convert(1, 'km'),
        0.62137
      );
    }
  );

  test(
    'convertHandler should correctly convert lbs to kg.',
    function () {
      assert.equal(
        convertHandler.convert(1, 'lbs'),
        0.45359
      );
    }
  );

  test(
    'convertHandler should correctly convert kg to lbs.',
    function () {
      assert.equal(
        convertHandler.convert(1, 'kg'),
        2.20462
      );
    }
  );
});