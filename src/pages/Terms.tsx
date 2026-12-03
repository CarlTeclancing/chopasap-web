import terms from "../../../shared/customerTerms.json";
import LegalPage from "../components/LegalPage";

const Terms = () => (
  <LegalPage
    title="Terms & Conditions"
    updated={terms.updated}
    introduction={terms.introduction}
    sections={terms.sections}
  />
);

export default Terms;
