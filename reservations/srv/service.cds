using com.liamwalker.reservations as my from '../db/schema';

/** OData V4 service exposing the Reservations domain. */
service ReservationService @(path: '/reservations') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Reservations as projection on my.Reservations
    actions {
      /** Transition this Reservation to status 'Submitted'. */
      action submit() returns Reservations;
    };

  entity ReservationItems as projection on my.ReservationItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenReservations as projection on my.Reservations where status = 'Open';
}