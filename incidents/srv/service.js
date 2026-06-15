const cds = require('@sap/cds');

module.exports = class IncidentService extends cds.ApplicationService {
  init() {
    const { Incidents } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Incidents, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Incident.
    this.on('submit', Incidents, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Incidents, id).with({ status: 'Submitted' });
      return SELECT.one.from(Incidents, id);
    });

    return super.init();
  }
};