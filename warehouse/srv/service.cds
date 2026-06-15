using com.liamwalker.warehouse as my from '../db/schema';

/** OData V4 service exposing the Warehouse domain. */
service StockService @(path: '/warehouse') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Stocks as projection on my.Stocks
    actions {
      /** Transition this Stock to status 'Submitted'. */
      action submit() returns Stocks;
    };

  entity StockItems as projection on my.StockItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenStocks as projection on my.Stocks where status = 'Open';
}