import jullyRocha from "../assets/img/jully-rocha.png";
import logoAprovaMestre from "../assets/img/logo-aprova-mestre.png";
import sealOfApproval from "../assets/img/selo-99-aprovacao.png";

import "../assets/styles/header.scss";

const Header = () => {
  return (
    <header className="main-header">
      <div className="container">
        <div className="header-content">
          <div className="main-logo">
            <img src={logoAprovaMestre} alt="Logotipo do Aprova Mestre" />
          </div>
          <div className="main-hero">
            <img src={jullyRocha} alt="Foto de Jully Rocha" />
          </div>
        </div>
      </div>
      <div className="headliner">
        <div className="headliner-text container">
          <h1>
            O método inovador para você <b>passar no mestrado!</b>
          </h1>
          <img src={sealOfApproval} alt="Selo 99% de aprovação" />
        </div>
      </div>
    </header>
  );
};

export default Header;
