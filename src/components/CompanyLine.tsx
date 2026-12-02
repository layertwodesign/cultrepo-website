/** Company details CultRepo has to show on the site (Irish law, and for
 *  verifying its social accounts in China). Text as supplied by CultRepo. */
export default function CompanyLine({ className }: { className: string }) {
  return (
    <p className={className}>
      CultRepo is a trading name of <span className="nowrap">Open Source World Films Ltd.</span>, registered in Ireland,{" "}
      <span className="nowrap">no. 777840</span>. <span className="nowrap">Registered office:</span>{" "}
      <span className="nowrap">4 Fortfield Terrace</span>, Rathmines, <span className="nowrap">Dublin 6</span>, Ireland.{" "}
      <span className="nowrap">VAT: IE4366257UH</span>. Contact:{" "}
      <a href="mailto:team@cultrepo.com" className="company-line-link">team@cultrepo.com</a>
    </p>
  );
}
