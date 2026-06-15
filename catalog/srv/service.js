const cds = require('@sap/cds');

module.exports = class ArticleService extends cds.ApplicationService {
  init() {
    const { Articles } = this.entities;

    // Validation: amount must not be negative.
    this.before(['CREATE', 'UPDATE'], Articles, (req) => {
      const { amount } = req.data;
      if (amount != null && amount < 0) {
        req.error(400, 'Amount must not be negative', 'amount');
      }
    });

    // Bound action: submit a Article.
    this.on('submit', Articles, async (req) => {
      const id = req.params[req.params.length - 1];
      await UPDATE(Articles, id).with({ status: 'Submitted' });
      return SELECT.one.from(Articles, id);
    });

    return super.init();
  }
};