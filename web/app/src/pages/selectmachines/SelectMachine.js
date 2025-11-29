import { Link } from "react-router-dom";
import './selectMachine.css'
import TemplateQC from "../components/TemplateQC";

function SelectMachine() {
    return (
        <>
            <TemplateQC>
                <div className="content-wrapper">
                    <div className="container-fluid" id="list-master-record">
                        <h1 className="" style={{ marginLeft: "10px" }}>List Master Record Change Tool PDF</h1>
                    </div>
                    <hr></hr>
                    <div style={{ marginLeft: "10px", marginTop: "5px" }}>
                        <Link to="/MachineTCL">
                            <button
                                className="btn btn-primary" id="button-slv-rwd1">Machine TCL
                            </button>
                        </Link>
                        <Link to="/MachineTD">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine TD
                            </button>
                        </Link>
                        <Link to="/MachineTCF">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine TCF
                            </button>
                        </Link>
                        <Link to="/MachineSB">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine SB
                            </button>
                        </Link>
                        {/* <Link to="/MachineTN">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine TN
                            </button>
                        </Link> */}
                        {/* <Link to="/MachineCH">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine CH
                            </button>
                        </Link> */}
                    </div>
                </div>

            </TemplateQC>


        </>
    )
}
export default SelectMachine;