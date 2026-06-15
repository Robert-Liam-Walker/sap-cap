using com.liamwalker.catalog as my from '../db/schema';

/** OData V4 service exposing the Catalog domain. */
service ArticleService @(path: '/catalog') {

  @odata.draft.enabled
  @cds.redirection.target
  entity Articles as projection on my.Articles
    actions {
      /** Transition this Article to status 'Submitted'. */
      action submit() returns Articles;
    };

  entity ArticleItems as projection on my.ArticleItems;

  /** Read-only aggregate view of open items. */
  @readonly
  entity OpenArticles as projection on my.Articles where status = 'Open';
}