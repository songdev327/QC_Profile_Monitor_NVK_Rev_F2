import Template from "../components/Template";
import { useState } from "react";
import axios from "axios";
import config from "../../config";
import Swal from "sweetalert2";

function Addcomment() {
  const [comment, setComment] = useState("");

  const handleComment = async (e) => {
    e.preventDefault();

    // ตรวจสอบว่าช่อง input ว่างหรือไม่
    if (comment.trim() === "") {
      Swal.fire({
        title: "Error",
        text: "กรุณากรอก Comment",
        icon: "error",
      });
      return; // หยุดการทำงานของฟังก์ชันถ้ามีข้อผิดพลาด
    }

    try {
      const confirmation = await Swal.fire({
        title: "ADD A COMMENT",
        text: "โปรดยืนยันการเพิ่ม COMMENT",
        icon: "question",
        showCancelButton: true,
        showConfirmButton: true,
      });

      if (confirmation.isConfirmed) {
        const payload = {
          comment: comment,
        };

        const response = await axios.post(
          config.api_path + "/comment/commentRegister",
          payload
        );

        if (response.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก COMMENT แล้ว",
            icon: "success",
            timer: 100000,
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
    <Template>
      <div className="signup_container d-flex justify-content-center">
        <div className="signup_form w-50">
          <div className="card card-outline card-success">
            <div className="card-header text-center">
              <div className="card">
                <div className="card-header">
                  <h3>
                    <b className="fw-bold">Add New comment</b>
                  </h3>
                </div>
                <div className="card-body">
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="form-group clearfix">
                        <div className="icheck-primary d-inline">
                          <label></label>
                          <input
                            type="text"
                            onChange={(e) => setComment(e.target.value)}
                            className="form-control"
                            placeholder="Input New comment"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-footer">
                  <div className="col-3">
                    <button
                      type="button"
                      onClick={handleComment}
                      className="btn btn-success"
                    >
                      INSERT DATA
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Template>
  );
}

export default Addcomment;
