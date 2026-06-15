const cds = require('@sap/cds');

module.exports = class ReservationService extends cds.ApplicationService {
  init() {
    const { Reservations } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Reservations, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Reservation.
    this.on('submit', Reservations, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Reservations, id).with({ status: 'Submitted' });
      return SELECT.one.from(Reservations, id);
    });

    return super.init();
  }
};