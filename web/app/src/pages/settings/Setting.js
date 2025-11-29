import Template from "../components/Template";
import { Link } from "react-router-dom";
import SettingsIcon from "@mui/icons-material/Settings";
import { useEffect, useState } from "react";
import HowToRegIcon from '@mui/icons-material/HowToReg';
import DnsIcon from '@mui/icons-material/Dns';
import IronIcon from '@mui/icons-material/Iron';
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing';
import ArticleIcon from '@mui/icons-material/Article';
import DashboardIcon from '@mui/icons-material/Dashboard';


function Setting() {

  const [userPermission, setUserPermission] = useState(""); // เก็บข้อมูลสิทธิ์ผู้ใช้

  const [userPassword, setUserPassword] = useState(""); // เก็บข้อมูลรหัสผ่าน

  useEffect(() => {
    const userPermissionsFromStorage = localStorage.getItem("userPermissions");
    const userPasswordFromStorage = localStorage.getItem("userPassword"); // ดึงรหัสผ่านจาก localStorage
    console.log("Permissions from storage:", userPermissionsFromStorage);
    console.log("Password from storage:", userPasswordFromStorage);

    if (userPermissionsFromStorage) {
      const trimmedPermissions = userPermissionsFromStorage.trim(); // ตัดช่องว่าง
      setUserPermission(trimmedPermissions); // เก็บค่า permission ไว้ใน state
    } else {
      console.error("No permissions found in localStorage");
    }

    if (userPasswordFromStorage) {
      setUserPassword(userPasswordFromStorage); // เก็บรหัสผ่านไว้ใน state
    }
  }, []);


  return (
    <>
      <Template>
        <div className="signup_container d-flex justify-content-center">
          {/* <div className="register-box"> */}
          <div className="signup_form w-50">
            <div className="card card-outline card-success mt-1">
              <div className="card-header text-center" id="">
                <h3 className="h2">
                  <SettingsIcon className="mb-2 fw-bold" id="setting" />
                  <b className="ml-3">SETTING</b>
                  <span className="ml-3"></span>
                  {/* แสดงรหัสผ่านที่ดึงมาจาก localStorage */}
                  <input
                    type="text"
                    className="ml-3"
                    id="userLogin"
                    value={userPassword}
                    readOnly />
                </h3>
              </div>
              <div className="card-body" id="">
                <form>
                  <div className="col-12">

                    {/* ปุ่มสำหรับ Leader และ Admin */}
                    {(userPermission === "Leader" || userPermission === "Admin") && (
                      <>
                        <Link to="/addmachine">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <IronIcon className="mr-1" />
                            ADD MACHINE
                          </button>
                        </Link>
                      </>
                    )}

                    {/* ปุ่มสำหรับ Admin เท่านั้น */}
                    {userPermission === "Admin" && (
                      <>
                        <Link to="/addpartname">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <DnsIcon className="mr-1" />
                            ADD PART NAME
                          </button>
                        </Link>
                        <Link to="/addprocess">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <i className="fa-solid fa-sliders mr-2"></i>
                            ADD PROCESS
                          </button>
                        </Link>
                        <Link to="/addmachineType">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <PrecisionManufacturingIcon className="mr-1" />
                            ADD MACHINE TYPE
                          </button>
                        </Link>

                        <Link to="/register">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <HowToRegIcon className="mr-1" />
                            REGISTER
                          </button>
                        </Link>
                        {/* <Link to="/historyImages">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <i className="fa-solid fa-bars mr-2"></i>
                            HISTORY IMAGES
                          </button>
                        </Link> */}
                        <Link to="/recordProduction">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <i className="fa-solid fa-bars mr-2"></i>
                            HISTORY RECORD
                          </button>
                        </Link>
                        {/* <Link to="/recordSetter">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <i className="fa-solid fa-bars mr-2"></i>
                            RECORD SETTER
                          </button>
                        </Link> */}
                        <Link to="/adminDashboard">
                          <button className="btn btn-warning mt-2">
                            <DashboardIcon
                              className="text-dark fw-bold"
                            />
                            DASHBOARD
                          </button>
                        </Link>


                        {/* <Link to="/testPateliet">
                          <button type="button" className="btn btn-success mr-3 mt-2">
                            <i className="fa-solid fa-bars mr-2"></i>
                            TEST PATELITE
                          </button>
                        </Link> */}

                        {/* <Link to="/addMasterSpecQcLine">
                      <button type="button" className="btn btn-primary mr-3 mt-2">
                        MASTER SPEC QC LINE
                      </button>
                    </Link> */}

                      </>
                    )}
                  </div>
                </form>

                {userPermission === "Admin" && (
                  <>
                    <hr></hr>
                    <hr></hr>
                    <div className="h3 bg-secondary col-12">
                      MACHINE TCL ADD RECORD
                    </div>
                    <Link to="/AddMasterToolNumberTCL">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER TOOL NUMBER TCL
                      </button>
                    </Link>
                    <Link to="/AddMasterToolNumberSpecTCL">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER SPEC TOOL NUMBER TCL
                      </button>
                    </Link>
                    <Link to="/AddPdfMachineTCLAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link>
                    <hr></hr>
                    <hr></hr>
                    <div className="h3 bg-secondary col-12">
                      MACHINE TD ADD RECORD
                    </div>
                    <Link to="/AddMasterToolNumberTD">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER TOOL NUMBER TD
                      </button>
                    </Link>
                    <Link to="/AddMasterToolNumberSpecTD">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER SPEC TOOL NUMBER TD
                      </button>
                    </Link>
                    <Link to="/AddPdfMachineTDAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link>
                    <hr></hr>
                    <hr></hr>
                    <div className="h3 bg-secondary col-12">
                      MACHINE TCF ADD RECORD
                    </div>
                    <Link to="/AddMasterToolNumberTCF">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER TOOL NUMBER TCF
                      </button>
                    </Link>
                    <Link to="/AddMasterToolNumberSpecTCF">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER SPEC TOOL NUMBER TCF
                      </button>
                    </Link>
                    <Link to="/AddPdfMachineTCFAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link>
                    <hr></hr>
                    <hr></hr>
                    <div className="h3 bg-secondary col-12">
                      MACHINE SB ADD RECORD
                    </div>
                    <Link to="/AddMasterToolNumberSB">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER TOOL NUMBER SB
                      </button>
                    </Link>
                    <Link to="/AddMasterToolNumberSpecSB">
                      <button
                        type="button"
                        className="btn btn-success mr-3 mt-2"
                      >
                        <ArticleIcon className="mr-1" />
                        MASTER SPEC TOOL NUMBER SB
                      </button>
                    </Link>
                    <Link to="/AddPdfMachineSBAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link>

                    <hr></hr>
                    <hr></hr>

                    <div className="h3 bg-primary col-12">
                      CONDITION MACHINE SETTING
                    </div>
                    <Link to="/searchFormMach1Setting">
                      <button
                        type="button"
                        className="btn mr-3 mt-2 bg-secondary"
                      >
                        CONDITION MACH.1
                      </button>
                    </Link>
                    <Link to="/searchFormMach2Setting">
                      <button
                        type="button"
                        className="btn ml-2 mt-2 bg-secondary"
                      >
                        CONDITION MACH.2
                      </button>
                    </Link>
                    <Link to="/searchFormTurningSetting">
                      <button
                        type="button"
                        className="btn ml-2 mt-2 bg-secondary"
                      >
                        CONDITION TURNING
                      </button>
                    </Link>
                    <hr></hr>
                    {/* <div className="h3 bg-secondary col-12">
                      Machine CS add record PDF
                    </div>
                    <Link to="/AddPdfMachineCSAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link>
                    <hr></hr>
                    <div className="h3 bg-secondary col-12">
                      Machine SB add record PDF
                    </div>
                    <Link to="/AddPdfMachineSBAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link>

                    <hr></hr>
                    <div className="h3 bg-secondary col-12">
                      Machine TN add record PDF
                    </div>
                    <Link to="/AddPdfMachineTNAllModelInput">
                      <button
                        type="button"
                        className="btn mr-3 mt-2"
                        id="button-machine"
                      >
                        Add PDF All Model
                      </button>
                    </Link> */}

                  </>
                )}
              </div>
            </div>
          </div>
        </div>

      </Template>
    </>
  );
}
export default Setting;
