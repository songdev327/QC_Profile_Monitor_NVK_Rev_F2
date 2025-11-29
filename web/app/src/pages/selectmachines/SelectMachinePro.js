import { Link } from "react-router-dom";
import './selectMachine.css'
import Template from "../components/Template"

function SelectMachinePro() {
    return (
        <>
            <Template>
                <div className="content-wrapper">
                    <div className="container-fluid" id="list-master-recordPro">
                        <h1 className="" style={{ marginLeft: "10px" }}>List Master Record Change Tool PDF</h1>
                    </div>
                    <hr></hr>
                    <div style={{ marginLeft: "10px", marginTop: "5px" }}>
                        <Link to="/MachineTCLPro">
                            <button
                                className="btn btn-primary" id="button-slv-rwd1">Machine TCL
                            </button>
                        </Link>
                        <Link to="/MachineTDPro">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine TD
                            </button>
                        </Link>
                        <Link to="/MachineTCFPro">
                            <button
                                className="btn btn-primary ml-3" id="button-slv-rwd1">Machine TCF
                            </button>
                        </Link>
                        <Link to="/MachineSBPro">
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

            </Template>


        </>
    )
}
export default SelectMachinePro;