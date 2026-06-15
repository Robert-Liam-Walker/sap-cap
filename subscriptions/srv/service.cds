using com.liamwalker.subscriptions as my from '../db/schema';

/** OData V4 service exposing the Subscriptions domain. */
service SubscriptionService @(path: '/subscriptions') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Subscriptions as projection on my.Subscriptions
    actions {
      /** Transition this Subscription to status 'Submitted'. */
      action submit() returns Subscriptions;
    };

  entity SubscriptionItems as projection on my.SubscriptionItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenSubscriptions as projection on my.Subscriptions where status = 'Open';
}