import { useState, useEffect } from "react";
import config from "../../config";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import "./setting.css";
import { AiFillFileExcel } from "react-icons/ai"; // นำเข้าไอคอน Excel
import UndoIcon from '@mui/icons-material/Undo';
import SearchIcon from '@mui/icons-material/Search';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';

import * as XLSX from "sheetjs-style";
import { saveAs } from "file-saver";



function RecordSetter() {
    const [products, setProducts] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    // ✅ เพิ่มตรงนี้
    const cleanCell = (v) => {
        if (v === null || v === undefined) return undefined;
        if (typeof v === "string" && v.trim() === "") return undefined;
        return v;
    };

    const fetchDataSearch = async () => {
        try {
            if (!startDate || !endDate) {
                Swal.fire({
                    title: "CONFIRM",
                    text: "กรุณาใส่วันที่เริ่มและวันที่สิ้นสุด",
                    icon: "warning",
                });
                return;
            }

            const response = await axios.post(
                config.api_path + "/productReject/listRecordWithSpec",
                { startDate, endDate }, // ✅ ไม่มี machineFilter แล้ว
                config.headers()
            );

            console.log("📦 Data results =", response.data.results);

            if (response.data.results.length === 0) {
                Swal.fire({
                    title: "ไม่พบข้อมูล",
                    text: "ไม่มีข้อมูลในช่วงวันที่ที่เลือก",
                    icon: "error",
                });
                return;
            }

            setProducts(response.data.results);
            Swal.fire({
                title: "Success",
                text: "ค้นหาข้อมูลที่ต้องการสำเร็จ",
                icon: "success",
                timer: 1000,
            });
        } catch (e) {
            Swal.fire({
                title: "Error",
                text: e.message,
                icon: "error",
            });
        }
    };

    const clearData = () => {
        window.location.reload();
    };

    const downloadExcel = () => {
        if (products.length === 0) {
            Swal.fire({
                title: "ไม่มีข้อมูล",
                text: "กรุณาค้นหาข้อมูลก่อน",
                icon: "warning",
            });
            return;
        }

        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet([]);

        const headers = [
            "Date", "Shift", "Model", "Process",
            "MC Type", "MC No.", // ✅ แยก 2 คอลัมน์
            "Tool", "Reject Time",
            "AF Chg", "Adj 1st", "Adj 2st", "Adj 3st", "Adj 4st", "Adj 5st", "Adj 6st", "Adj 7st",
            "Spec 1", "Spec 2", "Spec 3", "Spec 4", "Spec 5", "Spec 6", "Spec 7"
        ];

        XLSX.utils.sheet_add_aoa(ws, [headers], { origin: "A1" });

        // 🌀 หมุนแนวข้อความของหัวตาราง (แนวตั้ง)
        headers.forEach((col, i) => {
            const cellRef = XLSX.utils.encode_cell({ r: 0, c: i });
            if (!ws[cellRef]) return;
            ws[cellRef].s = {
                alignment: {
                    textRotation: 90, // หมุน 90 องศาให้เป็นแนวตั้ง
                    vertical: "center",
                    horizontal: "center",
                    wrapText: true
                },
                font: {
                    bold: true
                },
                fill: {
                    fgColor: { rgb: i >= 7 && i <= 15 ? "FFFF99" : i >= 16 ? "CCFFCC" : "FFFFFF" } // แยกสีพื้นหลังตามภาพ
                },
                border: {
                    top: { style: "thin", color: { rgb: "000000" } },
                    bottom: { style: "thin", color: { rgb: "000000" } },
                    left: { style: "thin", color: { rgb: "000000" } },
                    right: { style: "thin", color: { rgb: "000000" } }
                }
            };
        });

        // ฟังก์ชันแยก machine เช่น SB-02 → [SB, 2]
        const splitMachine = (machineStr) => {
            if (!machineStr) return ["", ""];

            const parts = machineStr.split("-");
            const type = parts[0] || "";
            const number = parts[1] || "";
            return [type, parseInt(number)];
        };

        const dataRows = products.map((item) => {
            const [mcType, mcNo] = splitMachine(item.machine);

            return [
                new Date(item.createdAt).toLocaleDateString("en-GB"),
                item.shift,
                item.model,
                item.process,
                mcType,           // ✅ คอลัมน์ใหม่ MC Type
                mcNo,             // ✅ คอลัมน์ใหม่ MC No.
                item.tool_no,
                item.reject_count,

                // item.name_setter,
                // item.nameafterset,
                // item.nameafterset2,
                // item.nameafterset3,
                // item.nameafterset4,
                // item.nameafterset5,
                // item.nameafterset6,
                // item.nameafterset7,
                // item.reject_spec,
                // item.reject_spec2,
                // item.reject_spec3,
                // item.reject_spec4,
                // item.reject_spec5,
                // item.reject_spec6,
                // item.reject_spec7

                cleanCell(item.name_setter),
                cleanCell(item.nameafterset),
                cleanCell(item.nameafterset2),
                cleanCell(item.nameafterset3),
                cleanCell(item.nameafterset4),
                cleanCell(item.nameafterset5),
                cleanCell(item.nameafterset6),
                cleanCell(item.nameafterset7),

                cleanCell(item.reject_spec),
                cleanCell(item.reject_spec2),
                cleanCell(item.reject_spec3),
                cleanCell(item.reject_spec4),
                cleanCell(item.reject_spec5),
                cleanCell(item.reject_spec6),
                cleanCell(item.reject_spec7),

            ];
        });

        XLSX.utils.sheet_add_aoa(ws, dataRows, { origin: -1 });

        // ตั้งความกว้างคอลัมน์ให้ดูสวยงาม
        ws["!cols"] = headers.map(() => ({ wpx: 40 })); // แต่ละคอลัมน์กว้าง 40px

        XLSX.utils.book_append_sheet(wb, ws, "Setter Records");

        const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array", cellStyles: true });
        const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
        saveAs(blob, "setter_records_vertical.xlsx");
    };


    return (
        <>
            <div className="m-4 border rounded border-primary p-2 bg-warning">
                <h1 className="text-center text-bold">SETTER RECORD CHANGE TOOL</h1>
            </div>

            <div className="m-4 border rounded border-primary p-4">
                <div className="row">
                    <div className="col-3">
                        <div className="text-bold ml-2">START DATE</div>
                        <input
                            type="date"
                            onChange={(e) => setStartDate(e.target.value)}
                            className="form-control"
                        />
                    </div>
                    <div className="col-3">
                        <div className="text-bold ml-2">END DATE</div>
                        <input
                            type="date"
                            onChange={(e) => setEndDate(e.target.value)}
                            className="form-control"
                        />
                    </div>
                </div>

                <div className="col-6 mt-4">
                    <button
                        type="button"
                        className="btn btn-primary mr-3"
                        id="search"
                        onClick={fetchDataSearch}
                    >
                        <SearchIcon />
                        SEARCH
                    </button>
                    <button
                        onClick={clearData}
                        className="btn btn-danger ml-3"
                        id="clear"
                    >
                        CLEAR
                        <RotateLeftIcon className="ml-1" />
                    </button>
                    <button
                        onClick={downloadExcel}
                        className="btn btn-success ml-5"
                        id="export"
                    >
                        <AiFillFileExcel style={{ marginRight: "5px" }} />
                        EXPORT TO EXCEL
                    </button>
                </div>
            </div>

            <div className="mb-3">
                <Link to='/settingsForQc'>
                    <button type="button" className="btn btn-danger ml-4">
                        <UndoIcon />
                        BACK
                    </button>
                </Link>
            </div>

            <table className="mt-3 table table-bordered table-striped">
                <thead id="table-product-history">
                    <tr>
                        <th className="text-white">Date</th>
                        <th className="text-white">Shift</th>
                        <th className="text-white">Model</th>
                        <th className="text-white">Process</th>
                        <th className="text-white">Machine</th>
                        <th className="text-white">Tool No.</th>
                        <th className="text-white">Reject Time</th>
                        <th className="text-white">Name</th>
                        <th className="text-white">Adj 1(Name)</th>
                        <th className="text-white">Adj 2(Name)</th>
                        <th className="text-white">Adj 3(Name)</th>
                        <th className="text-white">Adj 4(Name)</th>
                        <th className="text-white">Adj 5(Name)</th>
                        <th className="text-white">Adj 6(Name)</th>
                        <th className="text-white">Adj 7(Name)</th>
                        <th className="text-white">Reject 1(spec)</th>
                        <th className="text-white">Reject 2(spec)</th>
                        <th className="text-white">Reject 3(spec)</th>
                        <th className="text-white">Reject 4(spec)</th>
                        <th className="text-white">Reject 5(spec)</th>
                        <th className="text-white">Reject 6(spec)</th>
                        <th className="text-white">Reject 7(spec)</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((item, index) => (
                        <tr key={index}>
                            <td>{new Date(item.createdAt).toLocaleDateString("en-GB")}</td>
                            <td>{item.shift}</td>
                            <td>{item.model}</td>
                            <td>{item.process}</td>
                            <td>{item.machine}</td>
                            <td>{item.tool_no}</td>
                            <td>{item.reject_count}</td>
                            <td>{item.name_setter}</td>
                            <td>{item.nameafterset}</td>
                            <td>{item.nameafterset2}</td>
                            <td>{item.nameafterset3}</td>
                            <td>{item.nameafterset4}</td>
                            <td>{item.nameafterset5}</td>
                            <td>{item.nameafterset6}</td>
                            <td>{item.nameafterset7}</td>
                            <td>{item.reject_spec}</td>
                            <td>{item.reject_spec2}</td>
                            <td>{item.reject_spec3}</td>
                            <td>{item.reject_spec4}</td>
                            <td>{item.reject_spec5}</td>
                            <td>{item.reject_spec6}</td>
                            <td>{item.reject_spec7}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}


export default RecordSetter;
