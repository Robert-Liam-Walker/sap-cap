namespace com.liamwalker.subscriptions;

using { cuid, managed, Currency } from '@sap/cds/common';

/** Root business object for the Subscriptions domain. */
entity Subscriptions : cuid, managed {
  title       : String(111) @mandatory;
  status      : String(20) default 'Open';
  amount      : Decimal(15, 2) default 0;
  currency    : Currency;
  dueDate     : Date;
  description : String(1000);
  items       : Composition of many SubscriptionItems on items.parent = $self;
}

/** Line items belonging to a Subscription. */
entity SubscriptionItems : cuid {
  parent   : Association to Subscriptions;
  position : Integer;
  name     : String(111);
  quantity : Integer default 1;
  price    : Decimal(15, 2) default 0;
}