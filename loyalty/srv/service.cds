using com.liamwalker.loyalty as my from '../db/schema';

/** OData V4 service exposing the Loyalty domain. */
service MemberService @(path: '/loyalty') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Members as projection on my.Members
    actions {
      /** Transition this Member to status 'Submitted'. */
      action submit() returns Members;
    };

  entity MemberItems as projection on my.MemberItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenMembers as projection on my.Members where status = 'Open';
}