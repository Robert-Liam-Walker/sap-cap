const cds = require('@sap/cds');

module.exports = class ConsignmentService extends cds.ApplicationService {
  init() {
    const { Consignments } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Consignments, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Consignment.
    this.on('submit', Consignments, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Consignments, id).with({ status: 'Submitted' });
      return SELECT.one.from(Consignments, id);
    });

    return super.init();
  }
};