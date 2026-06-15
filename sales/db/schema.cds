namespace com.liamwalker.sales;

using { cuid, managed, Currency } from '@sap/cds/common';

/** Root business object for the Sales domain. */
entity SalesOrders : cuid, managed {
  title       : String(111) @mandatory;
  status      : String(20) default 'Open';
  amount      : Decimal(15, 2) default 0;
  currency    : Currency;
  dueDate     : Date;
  description : String(1000);
  items       : Composition of many SalesOrderItems on items.parent = $self;
}

/** Line items belonging to a SalesOrder. */
entity SalesOrderItems : cuid {
  parent   : Association to SalesOrders;
  position : Integer;
  name     : String(111);
  quantity : Integer default 1;
  price    : Decimal(15, 2) default 0;
}