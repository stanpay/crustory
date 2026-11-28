export default function ProductDetailLoading() {
  return (
    <div className="pdp-page" aria-busy="true" aria-label="Loading">
      <div className="wrap">
        <div className="crumbs">
          <span className="pdp-skeleton pdp-skeleton--crumb" />
        </div>
        <div className="pdp">
          <div className="pdp__gallery">
            <div className="pdp-skeleton pdp-skeleton--gallery" />
          </div>
          <div className="pdp__info">
            <div className="pdp-skeleton pdp-skeleton--cat" />
            <div className="pdp-skeleton pdp-skeleton--title" />
            <div className="pdp-skeleton pdp-skeleton--price" />
            <div className="pdp-skeleton pdp-skeleton--lead" />
            <div className="pdp-skeleton pdp-skeleton--lead pdp-skeleton--lead-short" />
            <div className="pdp-skeleton pdp-skeleton--cta" />
          </div>
        </div>
      </div>
    </div>
  );
}
