using com.liamwalker.sales as my from '../db/schema';

/** OData V4 service exposing the Sales domain. */
service SalesOrderService @(path: '/sales') {

  @odata.draft.enabled
  @cds.redirection.target
  entity SalesOrders as projection on my.SalesOrders
    actions {
      /** Transition this SalesOrder to status 'Submitted'. */
      action submit() returns SalesOrders;
    };

  entity SalesOrderItems as projection on my.SalesOrderItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenSalesOrders as projection on my.SalesOrders where status = 'Open';
}