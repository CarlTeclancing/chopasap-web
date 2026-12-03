import privacy from "../data/customerPrivacy.json";
import LegalPage from "../components/LegalPage";

const PrivacyPolicy = () => (
  <LegalPage
    title="Privacy Policy"
    updated={privacy.updated}
    introduction={privacy.introduction}
    sections={privacy.sections}
  />
);

export default PrivacyPolicy;
