function ConvertHandler() {
  const validUnits = ['gal', 'L', 'lbs', 'kg', 'mi', 'km'];

  this.getNum = function (input) {
    const cleanInput = String(input).trim();

    // Captura la parte numérica antes de la unidad.
    const match = cleanInput.match(/^[\d./]*/);
    const numberText = match ? match[0] : '';

    // Si no se entregó número, se usa 1.
    if (numberText === '') {
      return 1;
    }

    // Procesar fracciones.
    if (numberText.includes('/')) {
      const fractionParts = numberText.split('/');

      // Más de una barra significa una fracción inválida.
      if (fractionParts.length !== 2) {
        return 'invalid number';
      }

      const numerator = Number(fractionParts[0]);
      const denominator = Number(fractionParts[1]);

      if (
        !Number.isFinite(numerator) ||
        !Number.isFinite(denominator) ||
        denominator === 0
      ) {
        return 'invalid number';
      }

      return numerator / denominator;
    }

    const result = Number(numberText);

    if (!Number.isFinite(result)) {
      return 'invalid number';
    }

    return result;
  };

  this.getUnit = function (input) {
    const cleanInput = String(input).trim();
    const match = cleanInput.match(/[a-zA-Z]+$/);

    if (!match) {
      return 'invalid unit';
    }

    const unitInput = match[0].toLowerCase();

    // La letra L debe devolverse en mayúscula.
    const normalizedUnit =
      unitInput === 'l' ? 'L' : unitInput;

    if (!validUnits.includes(normalizedUnit)) {
      return 'invalid unit';
    }

    return normalizedUnit;
  };

  this.getReturnUnit = function (initUnit) {
    const returnUnits = {
      gal: 'L',
      L: 'gal',
      lbs: 'kg',
      kg: 'lbs',
      mi: 'km',
      km: 'mi'
    };

    return returnUnits[initUnit];
  };

  this.spellOutUnit = function (unit) {
    const unitNames = {
      gal: 'gallons',
      L: 'liters',
      lbs: 'pounds',
      kg: 'kilograms',
      mi: 'miles',
      km: 'kilometers'
    };

    return unitNames[unit];
  };

  this.convert = function (initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;

    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;

      case 'L':
        result = initNum / galToL;
        break;

      case 'lbs':
        result = initNum * lbsToKg;
        break;

      case 'kg':
        result = initNum / lbsToKg;
        break;

      case 'mi':
        result = initNum * miToKm;
        break;

      case 'km':
        result = initNum / miToKm;
        break;

      default:
        return undefined;
    }

    // El resultado debe quedar redondeado a 5 decimales.
    return Number(result.toFixed(5));
  };

  this.getString = function (
    initNum,
    initUnit,
    returnNum,
    returnUnit
  ) {
    const initialUnitName = this.spellOutUnit(initUnit);
    const returnUnitName = this.spellOutUnit(returnUnit);

    return (
      `${initNum} ${initialUnitName} converts to ` +
      `${returnNum} ${returnUnitName}`
    );
  };
}

module.exports = ConvertHandler;