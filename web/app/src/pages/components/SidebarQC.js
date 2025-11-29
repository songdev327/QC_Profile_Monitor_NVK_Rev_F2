import { Link } from "react-router-dom";
import BalanceIcon from "@mui/icons-material/Balance";
import ScreenSearchDesktopIcon from "@mui/icons-material/ScreenSearchDesktop";
import FactCheckIcon from "@mui/icons-material/FactCheck";
// import GradingIcon from '@mui/icons-material/Grading';

import DomainVerificationIcon from '@mui/icons-material/DomainVerification';
import "../../Style.css";

function SidebarQC() {
  return (
    <>
      <aside class="main-sidebar sidebar-white elevation-4" id="sidebar-qc">
        <a href=" " class="brand-link" id="pos-on-qc1">
          {/* <img src="dist/img/AdminLTELogo.png" alt="AdminLTE Logo" class="brand-image img-circle elevation-3" style={{opacity: '.8'}} /> */}
          <span class="brand-text text-dark fw-bold">
            QC EQUIPMENT SYSTEM
          </span>
        </a>

        <div class="sidebar">
          <nav class="mt-2">
            <ul
              class="nav nav-pills nav-sidebar flex-column"
              data-widget="treeview"
              role="menu"
              data-accordion="false"
            >
              <li className="nav-item">
                <Link to="/homeqc" className="nav-link">
                  <i className="text-dark nav-icon fas fa-home" id="iconM" />
                  <p className="text-dark fw-bold ml-3">HOME</p>
                </Link>
              </li>
              {/* <li class="nav-item">
                <Link to="/toolNumberQC" class="nav-link">
                  <BalanceIcon className="text-dark fw-bold mr-3" id="iconM" />
                  <p className="text-dark fw-bold mr-3">QC CHECK</p>
                </Link>
              </li> */}
              <li class="nav-item mt-2">
                <Link to="/toolNumberQC" class="nav-link">
                  <DomainVerificationIcon className="text-dark fw-bold mr-3" id="iconM" />
                  <p className="text-dark fw-bold mr-3">SELECT CHECK</p>
                </Link>
              </li>
              <li class="nav-item mt-3">
                <Link to="/toolQCSearch" class="nav-link">
                  <ScreenSearchDesktopIcon
                    className="text-dark fw-bold mr-3"
                    id="iconM"
                  />
                  <p className="text-dark fw-bold mr-3">QC SEARCH ALL</p>
                </Link>
              </li>
              <li class="nav-item mt-3">
                <Link to="/SelectMachine" class="nav-link">
                  <FactCheckIcon
                    className="text-dark fw-bold mr-3"
                    id="iconM"
                  />
                  <p className="text-dark fw-bold mr-3">MASTER MODEL</p>
                </Link>
              </li>
              {/* <li class="nav-item mt-4">
                <Link to="/inspectionSelectProductionQc" class="nav-link">
                  <FactCheckIcon
                    className="text-dark fw-bold mr-3"
                    id="iconM"
                  />
                  <p className="text-dark fw-bold mr-3">IN SPECTION</p>
                </Link>
              </li> */}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
}

export default SidebarQC;
