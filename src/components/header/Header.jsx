import {Link} from 'react-router-dom'
import Logo2 from "../../assets/Logo2.png";
import S from "./header.module.scss";

const Header = () => {
  return (
    <header>
      <div className={S.boxlogo2}>
        <img src={Logo2} alt="logo do site, coraçao verde"/>
        <Link to="/">Medicos e Dentistas</Link>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/voluntario">Seja Voluntario</Link>
      </nav>
    </header>
  )
}

export default Header
