const cds = require('@sap/cds');

module.exports = class VehicleService extends cds.ApplicationService {
  init() {
    const { Vehicles } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Vehicles, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Vehicle.
    this.on('submit', Vehicles, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Vehicles, id).with({ status: 'Submitted' });
      return SELECT.one.from(Vehicles, id);
    });

    return super.init();
  }
};