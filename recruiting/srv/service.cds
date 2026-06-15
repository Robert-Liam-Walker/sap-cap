using com.liamwalker.recruiting as my from '../db/schema';

/** OData V4 service exposing the Recruiting domain. */
service CandidateService @(path: '/recruiting') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Candidates as projection on my.Candidates
    actions {
      /** Transition this Candidate to status 'Submitted'. */
      action submit() returns Candidates;
    };

  entity CandidateItems as projection on my.CandidateItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenCandidates as projection on my.Candidates where status = 'Open';
}