import Template from "../components/Template";
import { useState, useEffect } from "react";
import axios from "axios";
import config from "../../config";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import UndoIcon from '@mui/icons-material/Undo';
import AddIcon from '@mui/icons-material/Add';

function TestPateliet() {
  const [password_input, setPassword_input] = useState("");
  const [ip_address, setIp_address] = useState();
  const [system_no, setSystem_no] = useState();
  const [address_type, setAddress_type] = useState();
  const [address_no, setAddress_no] = useState();

  useEffect(() => {
    const storedPassword = localStorage.getItem("userPassword"); // ดึง password จาก localStorage
    if (storedPassword) {
      setPassword_input(storedPassword); // ตั้งค่า state ของ password
    }
  }, []); 

  const handleMachine = async (e) => {
    e.preventDefault();

    try {
      const confirmation = await Swal.fire({
        title: "ADD MACHINE NUMBER",
        text: "โปรดยืนยันการเพิ่ม MACHINE",
        icon: "question",
        showCancelButton: true,
        showConfirmButton: true,
      });
      if (confirmation.isConfirmed) {
        const payload = {
          ip_address: ip_address,
          system_no: system_no,
          address_type: address_type,
          address_no: address_no,
          password_input: password_input,
        };
        const response = await axios.post(config.api_path + "/machine/machineRegisterIP", payload);
        if (response.data.message === "Machine is ON, ready for insertion or status check passed") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก MACHINE NUMBER แล้ว",
            icon: "success",
            timer: 1000,
          });
          window.location.reload();
        }
      }
    } catch (error) {
      Swal.fire({
        title: "error",
        text: error.message,
        icon: "error",
      });
    }
  };

  return (
    <>
      <Template>
        <div className="signup_container d-flex justify-content-center">
          <div className="signup_form w-50">
            <div className="card card-outline card-success">
              <div className="card-header text-center">
                <h3>
                  <b className="fw-bold">TEST PATELITE</b>
                </h3>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-12">
                    <div className="input-group">
                      <input
                        type="text"
                        onChange={(e) => setIp_address(e.target.value)}
                        className="col-3 form-control mt-3"
                        placeholder="Ip Address..."
                      />
                      <input
                        type="text"
                        onChange={(e) => setSystem_no(e.target.value)}
                        className="col-4 form-control mt-3 ml-3"
                        placeholder="System no....."
                      />
                      <input
                        type="text"
                        onChange={(e) => setAddress_type(e.target.value)}
                        className="col-4 form-control mt-3 ml-3"
                        placeholder="Address type......"
                      />
                      <input
                        type="text"
                        onChange={(e) => setAddress_no(e.target.value)}
                        className="col-4 form-control mt-3 ml-3"
                        placeholder="Address no......"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-footer">
                <div className="col-10">
                  <button
                    type="button"
                    onClick={handleMachine}
                    className="btn btn-success"
                  >
                    <AddIcon />
                    SEND DATA
                  </button>
                  <Link to='/settings'>
                    <button
                      type="button"
                      className="btn btn-danger ml-3"
                    >
                      <UndoIcon />
                      BACK
                    </button>
                  </Link>
                  <input
                    type="text"
                    className="ml-2 text-center"
                    id="userLogin-addmachine" 
                    value={password_input} // แสดง password ที่เก็บใน localStorage
                    readOnly // ป้องกันไม่ให้แก้ไขข้อมูลนี้
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Template>
    </>
  );
}

export default TestPateliet;