const cds = require('@sap/cds');

module.exports = class TripService extends cds.ApplicationService {
  init() {
    const { Trips } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Trips, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Trip.
    this.on('submit', Trips, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Trips, id).with({ status: 'Submitted' });
      return SELECT.one.from(Trips, id);
    });

    return super.init();
  }
};