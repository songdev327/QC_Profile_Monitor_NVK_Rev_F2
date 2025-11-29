import { useState, useEffect } from "react";
import config from "../config";
import axios from "axios";
import { format } from "date-fns";
import "../App.css"
import { Link, useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";
import Modal from "./components/Modal";
import Select from "react-select";
import ReactPaginate from 'react-paginate'
import DirectionsRunIcon from '@mui/icons-material/DirectionsRun';
import ModalProjector from "./components/ModalProjector";

function ToolNumberSearchShaft() {
    const [product, setProduct] = useState({});
    const [products, setProducts] = useState([]);

    const [model, setModel] = useState('');
    const [process, setProcess] = useState('');
    const [selectedMachine, setSelectedMachine] = useState(""); // สร้าง state สำหรับเก็บ machine ที่เลือก

    const [productImages, setProductImages] = useState([]);
    const [productImage, setProductImage] = useState({});

    const [productImagesProjector, setProductImagesProjector] = useState([]);

    const [tNumbers, setTNumbers] = useState([]); // สถานะเพื่อเก็บหมายเลข T
    const [productId, setProductId] = useState(null); // Define productId state

    const [selectedOption, setSelectedOption] = useState(null);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    // const [memberName, setMemberName] = useState('');
    const [nameafterset, setNameafterset] = useState('');
    const [dateafterset, setDateafterset] = useState('');
    const [timeafterset, setTimeafterset] = useState('');

    const [name_qc_by_off, setName_qc_by_off] = useState('');
    const [date_qc_by_off, setDate_qc_by_off] = useState('');
    const [time_qc_by_off, setTime_qc_by_off] = useState('');

    const [contour_ng_tool_no, setContour_ng_tool_no] = useState("")
    const [contour_ng_detail, setContour_ng_detail] = useState("")
    const [sulfcom_ng_tool_no, setSulfcom_ng_tool_no] = useState("")
    const [sulfcom_ng_detail, setSulf_ng_detail] = useState("")
    const [roncom_ng_tool_no, setRoncom_ng_tool_no] = useState("")
    const [roncom_ng_detail, setRon_ng_detail] = useState("")
    const [talysurf_ng_tool_no, setTalysurf_ng_tool_no] = useState("")
    const [talysurf_ng_detail, setTalysurf_ng_detail] = useState("")
    const [projector_type, setProjector_type] = useState("Projector")
    const [projector_status, setProjector_status] = useState("")

    const [name_qc_projector_check, setName_qc_projector_check] = useState("")
    const [date_qc_projector_check, setDate_qc_projector_check] = useState();
    const [time_qc_projector_check, setTime_qc_projector_check] = useState();

    const [selectedTNumber, setSelectedTNumber] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [selectedId, setSelectedId] = useState(null);

    const limit = 50; // กำหนดจำนวนรายการที่แสดงต่อหน้า


    const [machines, setMachines] = useState(''); // สร้าง state เพื่อเก็บข้อมูลเครื่อง
    const [machinesSearch, setMachinesSearch] = useState(''); // สร้าง state เพื่อเก็บข้อมูลเครื่อง

    const [af1Checked, setAf1Checked] = useState(false);
    const [af2Checked, setAf2Checked] = useState(false);
    const [af3Checked, setAf3Checked] = useState(false);
    const [af4Checked, setAf4Checked] = useState(false);
    const [af5Checked, setAf5Checked] = useState(false);

    const [currentPage, setCurrentPage] = useState(1); // ประกาศ state currentPage

    const navigate = useNavigate();

    const handleChangeFile = (files) => {
        const selectedFile = files[0];
        console.log(files);
        // Change validation to accept image file types
        if (
            selectedFile &&
            (selectedFile.type === "image/jpeg" ||
                selectedFile.type === "image/jpg" ||
                selectedFile.type === "image/png")
        ) {
            setProductImage(selectedFile);
        } else {
            alert("Please select an image file (jpg, jpeg, or png).");
        }
    };

    useEffect(() => {
        if (product.name_qc_by_off) {
            setName_qc_projector_check(product.name_qc_by_off); // ตั้งค่าอัตโนมัติเมื่อข้อมูล product ถูกดึงมา
        }
    }, [product.name_qc_by_off]);  // เมื่อ product.name_qc_by_off เปลี่ยนแปลง ให้ตั้งค่าใหม่



    const [selectedTNumbers, setSelectedTNumbers] = useState({
        t1: '',
        t2: '',
        t3: '',
        t4: '',
        t5: '',
        t6: '',
        // เพิ่มเติมตามที่จำเป็น
    });
    const handleUploadImage = () => {
        console.log("Projector Type: ", product.projector_type);
        Swal.fire({
            title: "Upload Image",
            text: "โปรดยืนยันการอัปโหลดไฟล์รูปภาพ",
            icon: "question",
            showCancelButton: true,
            showConfirmButton: true,
        }).then(async (res) => {
            if (res.isConfirmed) {
                try {
                    const formData = new FormData();
                    formData.append("productImage", productImage);
                    formData.append("productId", product.id);
                    formData.append("barcode", product.barcode);
                    formData.append("name", product.name);
                    formData.append("shift", product.shift);
                    formData.append("machine", product.machine);
                    formData.append("model", product.model);
                    formData.append("process", product.process);
                    formData.append("afterset", product.afterset);
                    formData.append("projector_type", "Projector");
                    formData.append("projector_status", "NG");

                    const _config = {
                        headers: {
                            Authorization: "Bearer " + localStorage.getItem(config.token_name),
                            "Content-Type": "multipart/form-data",
                        },
                    };

                    await axios
                        .post(config.api_path + "/productImage/insertImageProjector", formData, _config)
                        .then((res) => {
                            if (res.data.message === "success") {
                                Swal.fire({
                                    title: "Upload Image",
                                    text: "Upload Image successful",
                                    icon: "success",
                                    timer: 2000,
                                });
                                window.location.reload();
                            }
                        })
                        .catch((err) => {
                            throw err.response.data;
                        });
                } catch (e) {
                    Swal.fire({
                        title: "Error",
                        text: e.message,
                        icon: "error",
                    });
                }
            }
        });
    };

    useEffect(() => {
        getMachines()

        document.getElementById("checkboxPrimaryAF1").addEventListener("change", handleCheckboxChange);
        document.getElementById("checkboxPrimaryAF2").addEventListener("change", handleCheckboxChange);
        document.getElementById("checkboxPrimaryAF3").addEventListener("change", handleCheckboxChange);
        document.getElementById("checkboxPrimaryAF4").addEventListener("change", handleCheckboxChange);
        document.getElementById("checkboxPrimaryAF5").addEventListener("change", handleCheckboxChange);

        const now = new Date();
        // กำหนดรูปแบบของวันที่
        const formattedDate = now.toISOString().split('T')[0];
        // กำหนดรูปแบบของเวลา
        const formattedTime = now.toTimeString().slice(0, 8);
        // กำหนดค่าวันที่และเวลาให้กับ state
        setDateafterset(formattedDate);
        setTimeafterset(formattedTime);

        const nowOC = new Date();
        // กำหนดรูปแบบของวันที่
        const formattedDateQC = nowOC.toISOString().split('T')[0];
        // กำหนดรูปแบบของเวลา
        const formattedTimeQC = nowOC.toTimeString().slice(0, 8);
        // กำหนดค่าวันที่และเวลาให้กับ state
        setDate_qc_by_off(formattedDateQC);
        setTime_qc_by_off(formattedTimeQC);

        const nowQCProjector = new Date();
        // กำหนดรูปแบบของวันที่
        const formattedDateQCProjector = nowQCProjector.toISOString().split('T')[0];
        // กำหนดรูปแบบของเวลา
        const formattedTimeQCProjector = nowQCProjector.toTimeString().slice(0, 8);
        // กำหนดค่าวันที่และเวลาให้กับ state
        setDate_qc_projector_check(formattedDateQCProjector);
        setTime_qc_projector_check(formattedTimeQCProjector);



    }, []);

    useEffect(() => {
        handlePageClick({ selected: currentPage - 1 });
        const interval = setInterval(() => {
            handlePageClick({ selected: currentPage - 1 });
            window.location.reload()
        }, 600000);

        return () => clearInterval(interval);
    }, [currentPage]);

    // useEffect(() => {
    //   handlePageClick({ selected: currentPage - 1 });
    //   // ลบการตั้งเวลารีเฟรช
    // }, [currentPage]);

    useEffect(() => {
        getMachinesSearch();

    }, []);


    function handleAf1Change(e) {
        const { checked } = e.target;
        setAf1Checked(checked);
        if (checked) {
            setAf2Checked(false) &&
                setAf3Checked(false) &&
                setAf4Checked(false) &&
                setAf5Checked(false)

        }
    }
    function handleAf2Change(e) {
        const { checked } = e.target;
        setAf2Checked(checked);
        if (checked) {
            setAf1Checked(false) &&
                setAf3Checked(false) &&
                setAf4Checked(false) &&
                setAf5Checked(false)
        }
    }
    function handleAf3Change(e) {
        const { checked } = e.target;
        setAf3Checked(checked);
        if (checked) {
            setAf1Checked(false) &&
                setAf2Checked(false) &&
                setAf4Checked(false) &&
                setAf5Checked(false)
        }
    }
    function handleAf4Change(e) {
        const { checked } = e.target;
        setAf4Checked(checked);
        if (checked) {
            setAf1Checked(false) &&
                setAf2Checked(false) &&
                setAf3Checked(false) &&
                setAf5Checked(false)
        }
    }
    function handleAf5Change(e) {
        const { checked } = e.target;
        setAf5Checked(checked);
        if (checked) {
            setAf1Checked(false) &&
                setAf2Checked(false) &&
                setAf3Checked(false) &&
                setAf4Checked(false)
        }
    }

    const handleSave = async (e) => {
        e.preventDefault();

        // ตรวจสอบว่ามีการเลือก QC Check หรือไม่
        if (!product.area_qc_check) {
            Swal.fire({
                title: 'กรุณาเลือก QC Check',
                text: 'กรุณาเลือก QC EQM หรือ QC Line',
                icon: 'warning',
            });
            return;
        }

        if (document.getElementById("barcodeRegister").value === "" ||
            document.getElementById("nameRegister").value === "" ||
            document.getElementById("shiftRegister").value === "" ||
            document.getElementById("machineRegister").value === "" ||
            document.getElementById("modelRegister").value === "" ||
            document.getElementById("processRegister").value === "" ||
            document.getElementById("partSetupRegister").value === "") {
            Swal.fire({
                title: 'กรุณากรอกข้อมูล',
                text: 'กรุณากรอกข้อมูลให้ครบถ้วน',
                icon: 'warning',
            });

            return; // หยุดการทำงานทันทีหากไม่ได้เลือกสถานะ
        }

        try {
            const payload = {
                ...product, // เพิ่มข้อมูลทั้งหมดจาก product
                // name: memberName // เพิ่ม memberName เข้าไปใน payload , Cancel Auto Login uer
            };
            await axios
                .post(
                    config.api_path + "/product/insert",
                    payload, config.headers())

                .then((res) => {
                    if (res.data.message === "success") {
                        Swal.fire({
                            title: "บันทึกข้อมูล",
                            text: "บันทึกข้อมูล Change Tool แล้ว",
                            icon: "success",
                            timer: 10000,
                        });
                        // navigate('/toolnumber');
                        window.location.reload();
                    }
                });
        } catch (e) {
            Swal.fire({
                title: "error",
                text: e.message,
                icon: "error",
            });
        }
    };


    const fetchDataSearch = async (machine) => {
        try {
            // Check if barcodeSearch is empty or undefined
            if (!machine || !machine.trim()) {
                // Show alert if barcodeSearch is empty or undefined
                Swal.fire({
                    title: "CONFIRM",
                    text: "กรุณาใส่ Machine เพื่อค้นหาข้อมูล",
                    icon: "warning",
                });
                return; // Exit function
            }

            if (!startDate || !endDate) {

                Swal.fire({
                    title: "CONFIRM",
                    text: "กรุณาใส่วันที่เริ่มและวันที่สิ้นสุด",
                    icon: "warning",
                });
                return; // Exit function
            }
            const response = await axios.post(
                config.api_path + "/product/ProductMCQC",
                { machine, startDate, endDate },
                config.headers()
            );
            if (response.data.results.length === 0) {
                Swal.fire({
                    title: "ไม่พบข้อมูล Machine",
                    text: "กรุณาตรวจสอบ Machine อีกครั้ง",
                    icon: "error",
                });
                return; // Exit function
            }
            setProducts(response.data.results);
            console.log("Fetched products:", response.data.results);
            Swal.fire({
                title: "Success",
                text: "ค้นหา Machine ที่ต้องการสำเร็จ",
                icon: "success",
            });
        } catch (e) {
            Swal.fire({
                title: "Error",
                text: e.message,
                icon: "error",
            });
        }
    };

    const handlePageClick = async (data) => {
        const selectedPage = data.selected + 1;
        setCurrentPage(selectedPage); // อัปเดตหน้าปัจจุบัน
        const limit = 50; // แสดง 50 รายการต่อหน้า
        const offset = (selectedPage - 1) * limit; // คำนวณ offset ตามหน้าที่เลือก

        try {
            const response = await axios.get(`${config.api_path}/product/listNewMachineShaft?offset=${offset}&limit=${limit}`, config.headers());
            if (response.data.message === "success") {
                setProducts(response.data.results.slice(0, limit)); // แสดงผลเฉพาะ 50 บรรทัดที่ดึงมา
            }
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: error.message,
                icon: "error",
            });
        }
    };

    useEffect(() => {
        fetchProducts(); // ดึงข้อมูลเมื่อโหลดหน้า
    }, []);


    const fetchProducts = async (page = 1) => {
        const offset = (page - 1) * limit; // คำนวณ offset ตามหน้าที่เลือก
        try {
            const response = await axios.get(`${config.api_path}/product/listNewMachineShaft?offset=${offset}&limit=${limit}`, config.headers());
            if (response.data.message === "success") {
                setProducts(response.data.results);
                setFilteredProducts(response.data.results); // ตั้งค่าให้แสดงในตาราง
            }
        } catch (error) {
            Swal.fire({
                title: "Error",
                text: error.message,
                icon: "error",
            });
        }
    };

    const handleChooseProduct = (item) => {
        setProduct(item);
        fetchDataProductImage(item);
    };



    function getStatusColor(status) {
        if (status === 'OK' || status === 'Ok') {
            return '#33cc33'; // green
        } else if (status === 'NG(Drawing)' || status === 'Ng' || status === 'NG') {
            return '#ff0000'; // red
        } else if (status === 'Max') {
            return '#ffff00'; // yellow
        } else if (status === 'Min') {
            return '#ffff00'; // yellow
        } else if (status === 'Over target') {
            return '#ff9966'; // orange
        } else if (status === 'Under target') {
            return '#ff9966'; // orange
        } else {
            return 'black'; // default color for undefined statuses
        }
    }



    const fetchDataProductImage = async (item) => {
        try {
            await axios
                .get(config.api_path + "/productImage/list/" + item.id, config.headers())
                .then((res) => {
                    if (res.data.message === "success") {
                        setProductImages(res.data.results);
                    }
                })
                .catch((err) => {
                    throw err.response.data;
                });
        } catch (e) {
            Swal.fire({
                title: "error",
                text: e.message,
                icon: "error",
            });
        }
    };

    const getMachines = async () => {
        try {
            const response = await axios.get(config.api_path + "/machines/list");
            if (Array.isArray(response.data.results)) {
                setMachines(response.data.results); // ตั้งค่า machines เป็นอาเรย์ที่ดึงมา
            } else {
                setMachines([]); // ถ้าไม่ได้รับข้อมูลเป็นอาเรย์ ให้ตั้งค่าเป็นอาเรย์ว่างเปล่า
            }
        } catch (error) {
            console.error("Error fetching machines:", error);
        }
    };

    const getMachinesSearch = async () => {
        try {
            const response = await axios.get(config.api_path + "/getDataMC"); // แก้ไข path ของ API ตามที่ใช้งานจริง
            setMachinesSearch(response.data); // ตั้งค่า state machines เป็นข้อมูลเครื่องที่ดึงมา
            console.log(response);
        } catch (error) {
            console.error("Error fetching machines:", error);
        }
    };

    // ฟังก์ชันเมื่อเลือก Machine ใน Select
    const handleMachineSelect = async (selectedOption) => {
        // เคลียร์ค่าเก่าของ model และ process ก่อน
        setModel("");
        setProcess("");

        setSelectedMachine(selectedOption.value); // เก็บ machine number ที่เลือกใน state

        try {
            const response = await axios.get(
                `${config.api_path}/machines/${selectedOption.value}/details`
            );

            // แสดงข้อมูลเต็มที่ได้จาก API
            console.log("Full API response:", response.data);

            if (response.data.message === "success") {
                console.log("Model set to:", response.data.model);  // ตรวจสอบ model ที่ได้
                console.log("Process set to:", response.data.process);  // ตรวจสอบ process ที่ได้

                setModel(response.data.model);
                setProcess(response.data.process);

                setProduct({
                    ...product,
                    machine: selectedOption.value,
                    model: response.data.model,
                    process: response.data.process,
                });
            } else {
                Swal.fire({
                    title: "error",
                    text: "ไม่พบข้อมูลที่สอดคล้องกับ Machine Number นี้",
                    icon: "error",
                });
            }
        } catch (error) {
            console.error("Error fetching machine details:", error);
            Swal.fire({
                title: "error",
                text: error.message,
                icon: "error",
            });
        }
    };

    const handleSaveAfterSet = async (e) => {
        e.preventDefault();

        if (document.getElementById("checkboxPrimaryAF1").checked === false &&
            document.getElementById("checkboxPrimaryAF2").checked === false &&
            document.getElementById("checkboxPrimaryAF3").checked === false &&
            document.getElementById("checkboxPrimaryAF4").checked === false &&
            document.getElementById("checkboxPrimaryAF5").checked === false) {

            Swal.fire({
                title: 'แจ้งเตือน',
                text: 'กรุณาเลือก Afterset',
                icon: 'warning'
            });
            return;

        }
        if (document.getElementById("nameafterset").value === "") {
            Swal.fire({
                title: 'แจ้งเตือน',
                text: 'กรุณากรอกชื่อในการ After set',
                icon: 'warning'
            });
            return;
        }

        try {
            let url = config.api_path + '/product/insert';

            if (product.id !== undefined) {
                url = config.api_path + '/product/update';
            }

            // สร้าง payload จาก state ของคุณ
            let payload = {
                ...product,
                nameafterset: nameafterset,
                dateafterset: dateafterset,
                timeafterset: timeafterset
            };
            await axios.post(url, payload, config.headers()).then(res => {
                if (res.data.message === 'success') {
                    Swal.fire({
                        title: 'บันทึกข้อมูล',
                        text: 'บันทึก After Set แล้ว',
                        icon: 'success',
                    })
                    window.location.reload()
                    // fetchData();
                    // handlePageClick()

                }
            })
        } catch (e) {
            Swal.fire({
                title: 'error',
                text: e.message,
                icon: 'error'
            })
        }
    }
    const handleSaveQCBYoff = async (e) => {
        e.preventDefault();

        if (document.getElementById("name_qc_by_off").value === "") {
            Swal.fire({
                title: 'แจ้งเตือน',
                text: 'กรุณากรอกชื่อ Confime QC BY OFF',
                icon: 'warning'
            });
            return;
        }

        try {
            let url = config.api_path + '/product/insert';

            if (product.id !== undefined) {
                url = config.api_path + '/product/update';
            }

            // สร้าง payload จาก state ของคุณ
            let payload = {
                ...product,
                name_qc_by_off: name_qc_by_off,
                date_qc_by_off: date_qc_by_off,
                time_qc_by_off: time_qc_by_off
            };
            await axios.post(url, payload, config.headers()).then(res => {
                if (res.data.message === 'success') {
                    Swal.fire({
                        title: 'บันทึกข้อมูล',
                        text: 'บันทึก QC BY OFF แล้ว',
                        icon: 'success',
                    })
                    window.location.reload()

                    // fetchData();
                    // handlePageClick()

                }
            })
        } catch (e) {
            Swal.fire({
                title: 'error',
                text: e.message,
                icon: 'error'
            })
        }
    }


    function handleCheckboxChange(e) {
        const { name, checked } = e.target;
        if (checked) {
            if (name === "r1") {
                document.getElementById("checkboxPrimaryAF2").checked = false;
                document.getElementById("checkboxPrimaryAF3").checked = false;
                document.getElementById("checkboxPrimaryAF4").checked = false;
                document.getElementById("checkboxPrimaryAF5").checked = false;
            } else if (name === "r2") {
                document.getElementById("checkboxPrimaryAF1").checked = false;
                document.getElementById("checkboxPrimaryAF3").checked = false;
                document.getElementById("checkboxPrimaryAF4").checked = false;
                document.getElementById("checkboxPrimaryAF5").checked = false;
            } else if (name === "r3") {
                document.getElementById("checkboxPrimaryAF1").checked = false;
                document.getElementById("checkboxPrimaryAF2").checked = false;
                document.getElementById("checkboxPrimaryAF4").checked = false;
                document.getElementById("checkboxPrimaryAF5").checked = false;

            } else if (name === "r4") {
                document.getElementById("checkboxPrimaryAF1").checked = false;
                document.getElementById("checkboxPrimaryAF2").checked = false;
                document.getElementById("checkboxPrimaryAF3").checked = false;
                document.getElementById("checkboxPrimaryAF5").checked = false;

            } else if (name === "r5") {
                document.getElementById("checkboxPrimaryAF1").checked = false;
                document.getElementById("checkboxPrimaryAF2").checked = false;
                document.getElementById("checkboxPrimaryAF3").checked = false;
                document.getElementById("checkboxPrimaryAF4").checked = false;

            } else {
                document.getElementById("checkboxPrimaryAF1").checked = false;
                document.getElementById("checkboxPrimaryAF2").checked = false;
                document.getElementById("checkboxPrimaryAF3").checked = false;
                document.getElementById("checkboxPrimaryAF4").checked = false;
                document.getElementById("checkboxPrimaryAF5").checked = false;
            }
        }
    }

    const cancelCheckbox = () => {
        document.getElementById("checkboxPrimaryAF1").checked = false;
        document.getElementById("checkboxPrimaryAF2").checked = false;
        document.getElementById("checkboxPrimaryAF3").checked = false;
        document.getElementById("checkboxPrimaryAF4").checked = false;
        document.getElementById("checkboxPrimaryAF5").checked = false;

    }


    const handleSaveCancelRecord = async (e) => {
        e.preventDefault();

        if (document.getElementById("statusForProduct").value === "" ||
            document.getElementById("remarkForProduct").value === "") {
            Swal.fire({
                title: 'กรุณากรอกข้อมูล',
                text: 'กรุณากรอกข้อมูล Cancel และ Remark',
                icon: 'warning',
            });

            return; // หยุดการทำงานทันทีหากไม่ได้เลือกสถานะ
        }

        try {
            let url = config.api_path + '/product/insert';

            if (product.id !== undefined) {
                url = config.api_path + '/product/update';
            }
            await axios.post(url, product, config.headers()).then(res => {
                if (res.data.message === 'success') {
                    Swal.fire({
                        title: 'บันทึกข้อมูล',
                        text: 'บันทึก Cancel & Remark แล้ว',
                        icon: 'success',
                    });
                    window.location.reload();
                    // fetchData();
                    // handlePageClick()
                }
            });
        } catch (e) {
            Swal.fire({
                title: 'error',
                text: e.message,
                icon: 'error'
            });
        }
    };

    const [specInputs, setSpecInputs] = useState([""]); // เริ่มต้นด้วย 1 ช่อง input
    const handleAddSpec = () => {
        if (specInputs.length < 5) { // จำกัดช่อง input ไม่เกิน 5 ช่อง
            setSpecInputs([...specInputs, ""]);
        }
    };

    const handleSpecChange = (e, index) => {
        const newSpecs = [...specInputs];
        newSpecs[index] = e.target.value;
        setSpecInputs(newSpecs);
    };

    const [projectorStatus, setProjectorStatus] = useState("");


    const handleStatusChange = (e) => {
        setProjectorStatus(e.target.value);
    };

    // const openModalProjector = () => {
    //     const modalElement = document.getElementById("modalProjector");
    //     const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    //     modalInstance.show(); // เปิด Modal
    // };

    const openModalContourOverTarget = () => {
        const modalElement = document.getElementById("modalContourOverTarget");
        const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
        modalInstance.show(); // เปิด Modal
    };


    const closeModalContourOverTarget = () => {
        const modalElement = document.getElementById("modalContourOverTarget");
        if (modalElement) {
            modalElement.classList.remove('show'); // ลบคลาส 'show' เพื่อปิด Modal
            modalElement.setAttribute('aria-hidden', 'true'); // ตั้งค่า aria-hidden
            modalElement.style.display = 'none'; // ซ่อน Modal

            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.parentNode.removeChild(backdrop); // ลบ backdrop ออก
            }
        }
    };

    const [specData, setSpecData] = useState([]);

    const [selectedOverTarget, setSelectedOverTarget] = useState([]);
    const handleInputChangeContourOver = (event, key, type) => {
        if (type === "Over") {
            const { value } = event.target; // ดึงค่าจาก input
            console.log(`Input changed: ${key} = ${value}`); // ตรวจสอบ
            setSelectedOverTarget((prev) => {
                const updatedTargets = { ...prev };
                if (value) {
                    // ถ้ามีการกรอกข้อมูล ให้เก็บค่าใน selectedOverTarget
                    updatedTargets[key] = value;
                }
                console.log("Updated selectedOverTarget:", updatedTargets); // ตรวจสอบ
                return updatedTargets;
            });
        }
    };

    const handleOkClickContourOverTarget = async () => {
        console.log("Check button clicked");
        try {
            const tNumbers = Object.keys(selectedOverTarget).filter(t => selectedOverTarget[t] && selectedOverTarget[t] !== ''); // ตรวจสอบให้แน่ใจว่าค่าที่กรอกไม่ว่างเปล่า
            console.log("T Numbers:", tNumbers);
            
            // ตรวจสอบว่า T Numbers มีค่า
            if (tNumbers.length > 0) {
                const response = await axios.get(`/api/spec`, {
                    params: {
                        tNumbers: tNumbers.join(','), // ส่งค่า T Numbers เป็น string ที่คั่นด้วย comma
                        machineNumber: product.machine, // ส่ง Machine Number
                        partNameModel: product.model // ส่ง Partname Model
                    }
                });
    
                const specs = response.data;
                setSpecData(specs);
                console.log("Specs fetched:", specs);
            } else {
                console.log("No T Numbers selected.");
            }
        } catch (error) {
            console.error("Error fetching specs:", error);
        }
    };



    const [selectedMCType, setSelectedMCType] = useState(() => {
        return localStorage.getItem('selectedMCType') || '';
    });

    const [filteredProducts, setFilteredProducts] = useState([]);
    const handleMCTypeChange = async (e) => {
        const selectedValue = e.target.value;
        setSelectedMCType(selectedValue);
        localStorage.setItem('selectedMCType', selectedValue);
    };

   useEffect(() => {
    const filtered = products.filter(item => {
      if (selectedMCType === 'TB') {
        return item.machine.startsWith('TB-');
      }
      return selectedMCType === '' || item.machine.startsWith(selectedMCType);
    });
    setFilteredProducts(filtered);
  }, [selectedMCType, products]);



    return (
        <>
            <Link to="/home" class="ml-3">
                <i className="text-dark nav-icon fas fa-home mt-1" id="iconM" />
            </Link>
            <Link to="/toolNumber" className="mt-1">
                <i className="fa fa-list ml-3 text-dark" id="icon-search"></i>
            </Link>

            <div className="col-8">
                <div className="col-3 items-per-page-containerSearch">
                    <label htmlFor="itemsPerPage1" className="form-label1 border-label me-2">SELECT M/C TYPE :</label>
                    <select
                        id="itemsPerPage1"
                        className="form-select w-auto ml-2"
                        value={selectedMCType}
                        onChange={handleMCTypeChange}
                        style={{ fontSize: "18px", fontWeight: "bold", color: "red" }} // กำหนดขนาดตัวหนังสือของ select ทั้งหมด
                    >
                        <option style={{ fontWeight: "bold", fontSize: "18px" }} value={''}>ALL</option>
                        <option style={{ fontWeight: "bold", fontSize: "18px" }} value={'TBS'}>TBS</option>
                        <option style={{ fontWeight: "bold", fontSize: "18px" }} value={'TBM'}>TBM</option>
                        <option style={{ fontWeight: "bold", fontSize: "18px" }} value={'TTC'}>TTC</option>
                        <option style={{ fontWeight: "bold", fontSize: "18px" }} value={'TB'}>TB</option>
                    </select>
                </div>
            </div>

            <div className="card-body">
                <button
                    data-toggle="modal"
                    data-target="#modalProductShaft"
                    className="btn btn-success col-1"
                    id="registerTool"
                >
                    Register Tool
                    <i
                        className="fa fa-cash-register"
                        style={{ marginLeft: "0.625rem" }}
                    ></i>
                </button>
            </div>
            <div className="signup_container d-flex justify-content-center">
                <div className="signup_form w-50">
                    <div className="card card-outline card-pink">
                        <div className="card-header text-center" id="record-change-tool">
                            <h3 className="h3">
                                <b className="ml-3">SEARCH DATA HISTORY ( SHAFT )</b>
                                <span className="ml-3"></span>
                            </h3>
                        </div>
                        <div className="card-body" id="bodySurfcom">
                            <form>
                                <div className="input-group">
                                    <div className="row">
                                        <div className="">
                                            <span
                                                className="btn border border-secondary-subtle bg-secondary fw-bold ml-3 mr-2"
                                                id="spanUser"
                                            >
                                                Start Date
                                            </span>
                                            <input
                                                onChange={(e) => setStartDate(e.target.value)}
                                                type="date"
                                                name="startdate"
                                                className="form-control mr-1"
                                            />
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="">
                                            <span
                                                className="btn border border-secondary-subtle bg-secondary fw-bold ml-3  mr-2"
                                                id="spanUser"
                                            >
                                                End Date
                                            </span>
                                            <input
                                                onChange={(e) => setEndDate(e.target.value)}
                                                type="date"
                                                name="endtdate"
                                                className="form-control mr-1"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-6 ml-1">
                                        <div className="form-group clearfix">
                                            <div className="icheck-primary d-inline">
                                                <span
                                                    className="btn border border-secondary-subtle bg-secondary fw-bold mr-2 ml-2"
                                                    id="spanUser"
                                                >
                                                    Machine
                                                </span>
                                                <Select
                                                    options={
                                                        machinesSearch && machinesSearch.result // ตรวจสอบว่า machines และ machines.result มีค่าหรือไม่
                                                            ? machinesSearch.result.map((item) => ({
                                                                value: item.Machine_Number,
                                                                label: item.Machine_Number,
                                                            }))
                                                            : [] // ให้ map ผ่านรายการว่างหากไม่มีค่า
                                                    }
                                                    onChange={(selectedOption) => {
                                                        setSelectedOption(selectedOption); // กำหนดค่าให้กับ selectedOption เมื่อมีการเลือก
                                                        setProduct({
                                                            ...product,
                                                            machine: selectedOption.value,
                                                        });
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-footer border border-secondary-subtle">
                                    <div className="col-6">
                                        <button
                                            type="button"
                                            className="btn btn-success mr-3"
                                            onClick={() => {
                                                if (!selectedOption) {
                                                    Swal.fire({
                                                        title: "ไม่พบข้อมูล Machine",
                                                        text: "กรุณาตรวจสอบ Machine อีกครั้ง",
                                                        icon: "error",
                                                    });
                                                    return;
                                                }
                                                fetchDataSearch(selectedOption.value);
                                            }}
                                        >
                                            SEARCH MACHINE
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <ReactPaginate
                previousLabel={"Previous"}
                nextLabel={"Next"}
                breakLabel={"..."}
                pageCount={4} // จำนวนหน้าทั้งหมดเป็น 2 หน้า (50 รายการต่อหน้า, 200 รายการทั้งหมด)
                marginPagesDisplayed={1}
                pageRangeDisplayed={4}
                onPageChange={handlePageClick}
                containerClassName={"pagination"}
                pageClassName={"page-item"}
                pageLinkClassName={"page-link"}
                previousClassName={"page-item"}
                previousLinkClassName={"page-link"}
                nextClassName={"page-item"}
                nextLinkClassName={"page-link"}
                breakClassName={"page-item"}
                breakLinkClassName={"page-link"}
                activeClassName={"active"}
            />
            <table
                className="mt-3 table table-bordered table-striped"
                id="table-product-number"
            >
                <thead className="bg-dark" id="record-change-tool-2">
                    <tr>
                        <th className="text-white">Barcode</th>
                        <th className="text-white">Date</th>
                        <th className="text-white">Name</th>
                        <th className="text-white">Shift</th>
                        <th className="text-white">Machine</th>
                        <th className="text-white">Model</th>
                        <th className="text-white">Process</th>
                        <th className="text-white">Tool No.</th>
                        <th className="text-white">Remark</th>
                        <th className="text-white">AF</th>
                        <th className="text-center text-white">Contour</th>
                        <th className="text-center text-white">Surfcom</th>
                        <th className="walking-animation text-center text-white">
                            <DirectionsRunIcon />
                            Rondcom
                        </th>
                        <th className="text-center text-white">Talysurf</th>
                        <th className="text-center text-white">Projector</th>
                        <th className="text-center text-white">Result</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredProducts.length > 0
                        ? filteredProducts.map((item) => (
                            <tr>
                                <td
                                    className={`
                              ${item.barcode === "Pass" ? "bg-success" : ""}
                              ${item.barcode === "Cancel" ? "bg-danger" : ""}
                              ${item.barcode === "Reject" ? "bg-danger" : ""}
                            `}
                                    style={{
                                        backgroundColor: item.area_qc_check === "QC Line" ? '#b5f3e5' : ''
                                    }}
                                >
                                    {item.barcode} <br />
                                    -------<br />
                                    {item.area_qc_check}
                                </td>
                                <td>
                                    {format(new Date(item.createdAt), "yyyy-MM-dd HH:mm")}
                                </td>
                                <td>{item.name}</td>
                                <td>{item.shift}</td>
                                <td>{item.machine}</td>
                                <td>{item.model}</td>
                                <td>{item.process}</td>
                                <td>
                                    {item.t1}-{item.t2}-{item.t3}-{item.t4}-{item.t5}-
                                    {item.t6}-{item.t7}-{item.t8}-{item.t9}-{item.t10}-
                                    {item.t11}-{item.t12}-{item.t13}-{item.t14}-{item.t15}-
                                    {item.t16}-{item.t17}-{item.t18}-{item.t19}-{item.t20}-
                                    {item.t21}-{item.t22}-{item.t23}-{item.t24}-{item.t25}-
                                    {item.t26}-{item.t27}-{item.t28}-{item.t29}-{item.t30}-
                                    {item.t31}-{item.t32}-{item.t33}-{item.t34}-{item.t35}-
                                    {item.t36}-{item.t37}-{item.t38}-{item.t39}-{item.t40}-
                                    {item.t41}-{item.t42}
                                </td>
                                <td className="text-danger">{item.remark}</td>
                                <td>{item.afterset}</td>
                                <td
                                    className={`${item.contour === "OK" || item.contour === "Ok"
                                        ? "bg-success text-center"
                                        : item.contour === "NG(Drawing)" || item.contour === "Ng"
                                            ? "bg-danger text-center"
                                            : item.contour === "Max" || item.contour === "Min"
                                                ? "bg-warning text-center"
                                                : item.contour === "Over target" ||
                                                    item.contour === "Under target"
                                                    ? "bg-orange text-center"
                                                    : "text-center"
                                        }`}
                                >
                                    {item.contour} <br />
                                    {/* เงื่อนไขสำหรับ NG(Drawing) */}
                                    {item.contour === "NG(Drawing)" && (
                                        <>
                                            {item.contour_ng_target_spec} <br />
                                            {item.contour_ng_drawing_spec}
                                        </>
                                    )}
                                    {/* เงื่อนไขสำหรับ Over target */}
                                    {item.contour === "Over target" && (
                                        <>{item.contour_over_target}</>
                                    )}
                                    {/* เงื่อนไขสำหรับ Under target */}
                                    {item.contour === "Under target" && (
                                        <>{item.contour_under_target}</>
                                    )}
                                </td>

                                <td
                                    className={`${item.sulfcom === "OK" || item.sulfcom === "Ok"
                                        ? "bg-success text-center"
                                        : item.sulfcom === "NG(Drawing)" || item.sulfcom === "Ng"
                                            ? "bg-danger text-center"
                                            : item.sulfcom === "Max" || item.sulfcom === "Min"
                                                ? "bg-warning text-center"
                                                : item.sulfcom === "Over target" ||
                                                    item.sulfcom === "Under target"
                                                    ? "bg-orange text-center"
                                                    : "text-center"
                                        }`}
                                >
                                    {item.sulfcom} <br />
                                    {/* เงื่อนไขสำหรับ NG(Drawing) */}
                                    {item.sulfcom === "NG(Drawing)" && (
                                        <>
                                            {item.sulfcom_ng_target_spec} <br />
                                            {item.sulfcom_ng_drawing_spec}
                                        </>
                                    )}
                                    {/* เงื่อนไขสำหรับ Over target */}
                                    {item.sulfcom === "Over target" && (
                                        <>{item.sulfcom_over_target}</>
                                    )}
                                    {/* เงื่อนไขสำหรับ Under target */}
                                    {item.sulfcom === "Under target" && (
                                        <>{item.sulfcom_under_target}</>
                                    )}
                                </td>

                                <td
                                    className={`${item.roncom === "OK" || item.roncom === "Ok"
                                        ? "bg-success text-center"
                                        : item.roncom === "NG(Drawing)" || item.roncom === "Ng"
                                            ? "bg-danger text-center"
                                            : item.roncom === "Max" || item.roncom === "Min"
                                                ? "bg-warning text-center"
                                                : item.roncom === "Over target" ||
                                                    item.roncom === "Under target"
                                                    ? "bg-orange text-center"
                                                    : "text-center"
                                        }`}
                                >
                                    {item.roncom} <br />
                                    {/* เงื่อนไขสำหรับ NG(Drawing) */}
                                    {item.roncom === "NG(Drawing)" && (
                                        <>
                                            {item.roncom_ng_target_spec} <br />
                                            {item.roncom_ng_drawing_spec}
                                        </>
                                    )}
                                    {/* เงื่อนไขสำหรับ Over target */}
                                    {item.roncom === "Over target" && (
                                        <>{item.roncom_over_target}</>
                                    )}
                                    {/* เงื่อนไขสำหรับ Under target */}
                                    {item.roncom === "Under target" && (
                                        <>{item.roncom_under_target}</>
                                    )}
                                </td>

                                <td
                                    className={`${item.talysurf === "OK" || item.talysurf === "Ok"
                                        ? "bg-success text-center"
                                        : item.talysurf === "NG(Drawing)" || item.talysurf === "Ng"
                                            ? "bg-danger text-center"
                                            : item.talysurf === "Max" || item.talysurf === "Min"
                                                ? "bg-warning text-center"
                                                : item.talysurf === "Over target" ||
                                                    item.talysurf === "Under target"
                                                    ? "bg-orange text-center"
                                                    : "text-center"
                                        }`}
                                >
                                    {item.talysurf} <br />
                                    {/* เงื่อนไขสำหรับ NG(Drawing) */}
                                    {item.talysurf === "NG(Drawing)" && (
                                        <>
                                            {item.talysurf_ng_target_spec} <br />
                                            {item.talysurf_ng_drawing_spec}
                                        </>
                                    )}
                                    {/* เงื่อนไขสำหรับ Over target */}
                                    {item.talysurf === "Over target" && (
                                        <>{item.talysurf_over_target}</>
                                    )}
                                    {/* เงื่อนไขสำหรับ Under target */}
                                    {item.talysurf === "Under target" && (
                                        <>{item.talysurf_under_target}</>
                                    )}
                                </td>
                                <td
                                    className={`${item.projector_status === "OK"
                                        ? "bg-success text-center text-white"
                                        : item.projector_status === "NG"
                                            ? "bg-danger text-center"
                                            : ""
                                        }`}
                                >
                                    {item.projector_status}

                                </td>

                                {/* {productImages.find((image) => image.productId === product.id)?.status || 'N/A'} */}
                                <td className="text-center">
                                    <button
                                        onClick={(e) => handleChooseProduct(item)}
                                        data-toggle="modal"
                                        data-target="#modalProductImage"
                                        className="btn"
                                        id="add-profile"
                                    >
                                        <i className="fa fa-image mr-2"></i>
                                        Open
                                    </button>
                                </td>
                            </tr>
                        ))
                        : ""}
                </tbody>
            </table>

            {showModal && (
                <Modal id="modalProductTool" title="" modalSize="modal-lg">
                    <div className="col-12 mb-1" id="tool-production-list-p">
                        <h3 className="h3">
                            <b className="ml-3">RECORD TOOL DETAIL</b>
                        </h3>
                        <h4>Selected T Numbers: {selectedTNumber.join(', ')}</h4>
                    </div>
                    <form onSubmit={handleSave}>
                        {/* ฟอร์มอื่น ๆ */}
                    </form>
                </Modal>
            )}
            {/*------ Start Add Modal Register ---------------------------------------------------- */}
            <Modal id="modalProductShaft" title="" modalSize="modal-lg">
          <div className="col-12 mb-1" id="tool-production-list-p">
            <h3 className="h3">
              <b className="ml-3">RECORD TOOL DETAIL</b>
            </h3>
          </div>
          <form onSubmit={handleSave}>
            {/* <form> */}
            <div className="row">
              <div className="mt-3 col-3">
                <label>BARCODE</label>
                <input
                  onChange={(e) =>
                    setProduct({ ...product, barcode: e.target.value })
                  }
                  className="form-control"
                  id="barcodeRegister"
                />
              </div>
              <div className="mt-3 col-3">
                <label>NAME</label>
                <input
                  onChange={(e) =>
                    setProduct({ ...product, name: e.target.value.toUpperCase() })
                  }
                  className="form-control"
                  id="nameRegister"
                  placeholder="Input..."
                />
              </div>

              <div className=" main1 mt-3 col-3">
                <label>SHIFT</label>
                <input
                  onChange={(e) =>
                    setProduct({ ...product, shift: e.target.value })
                  }
                  list="data1"
                  className="form-control"
                  id="shiftRegister"
                  placeholder="Shift..."
                />
                <datalist id="data1">
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                  <option>D</option>
                  <option>M</option>
                  <option>N</option>
                </datalist>
              </div>

              <div className="mt-3 col-3">
                <label>MACHINE</label>
                <Select
                  id="machineRegister"
                  options={
                    machines
                      ? machines.map((item) => ({
                        value: item.Machine_Number,
                        label: item.Machine_Number,
                      }))
                      : []
                  }
                  onChange={handleMachineSelect} // เรียกฟังก์ชันเมื่อเลือก Machine
                />
              </div>

              <div className="mt-3 col-6">
                <label>MODEL</label>
                <input
                  value={model} // แสดงค่าของ model ที่ได้จากการดึงข้อมูล
                  onChange={(e) => setProduct({ ...product, model: e.target.value })}
                  className="form-control"
                  id="modelRegister"
                  placeholder="Model..."
                />
              </div>

              <div className="mt-3 col-6">
                <label>PROCESS</label>
                <input
                  value={process} // แสดงค่าของ process ที่ได้จากการดึงข้อมูล
                  onChange={(e) => setProduct({ ...product, process: e.target.value })}
                  className="form-control"
                  id="processRegister"
                  placeholder="Process..."
                />
              </div>
            </div>

            <div className="row ml-3 mt-2 mb-2">
              <div className="col-2" id="qc-select-room-check">
                <div className="d-inline">
                  <input
                    className="mt-3 ml-2"
                    onChange={(e) => setProduct({ ...product, area_qc_check: "QC Eqm" })}
                    type="radio"
                    id="qc-eqm-radio"
                    name="qc-check"
                  />
                  <label className="ml-2" htmlFor="qc-eqm-radio">
                    QC EQM
                  </label>
                </div>
              </div>
              {/* <div className="col-2" id="qc-select-room-checkl">
                <div className="d-inline">
                  <input
                    className="mt-3 ml-2"
                    onChange={(e) => setProduct({ ...product, area_qc_check: "QC Line" })}
                    type="radio"
                    id="qc-line-radio"
                    name="qc-check"
                  />
                  <label className="ml-2" htmlFor="qc-line-radio">
                    QC Line
                  </label>
                </div>
              </div> */}
            </div>
            <div className="card">
              <div className="card-body" id="bodyRoncom">
                <div className="container" id="tool-number">
                  <h3 className="h3">
                    <b className="ml-3">TOOL NUMBER</b>
                    <span className="ml-3"></span>
                  </h3>
                </div>
                <form>
                  {/* checkbox1 */}
                  <div classname="card-body bg-info">
                    <div className="row ml-3">
                      <div className="col-sm-2 mt-3">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t1: e.target.checked ? "T01" : "-", })
                              }
                              type="checkbox"
                              id="checkboxPrimary1"
                            />

                            <label className="ml-2" htmlFor="checkboxPrimary1">
                              T1
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2 mt-3">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t2: e.target.value })
                              }
                              value="T02"
                              type="checkbox"
                              id="checkboxPrimary2"
                            />
                            <label className="ml-2" htmlFor="checkboxPrimary2">
                              T2
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2 mt-3">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t3: e.target.value })
                              }
                              value="T03"
                              type="checkbox" id="checkboxPrimary3" />
                            <label className="ml-2" htmlFor="checkboxPrimary3">
                              T3
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2 mt-3">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t4: e.target.value })
                              }
                              value="T04"
                              type="checkbox" id="checkboxPrimary4" />
                            <label className="ml-2" htmlFor="checkboxPrimary4">
                              T4
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2 mt-3">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t5: e.target.value })
                              }
                              value="T05"
                              type="checkbox" id="checkboxPrimary5" />
                            <label className="ml-2" htmlFor="checkboxPrimary5">
                              T5
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2 mt-3">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t6: e.target.value })
                              }
                              value="T06"
                              type="checkbox" id="checkboxPrimary6" />
                            <label className="ml-2" htmlFor="checkboxPrimary6">
                              T6
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox1 */}

                    {/* checkbox2 */}
                    <div className="row ml-3">
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t7: e.target.value })
                              }
                              value="T07"
                              type="checkbox" id="checkboxPrimary7" />
                            <label className="ml-2" htmlFor="checkboxDanger7">
                              T7
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t8: e.target.value })
                              }
                              value="T08"
                              type="checkbox" id="checkboxPrimary8" />
                            <label className="ml-2" htmlFor="checkboxDanger8">
                              T8
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t9: e.target.value })
                              }
                              value="T09"
                              type="checkbox" id="checkboxPrimary9" />
                            <label className="ml-2" htmlFor="checkboxDanger9">
                              T9
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t10: e.target.value })
                              }
                              value="T10"
                              type="checkbox" id="checkboxPrimary10" />
                            <label className="ml-2" htmlFor="checkboxDanger10">
                              T10
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t11: e.target.value })
                              }
                              value="T11"
                              type="checkbox" id="checkboxPrimary11" />
                            <label className="ml-2" htmlFor="checkboxDanger11">
                              T11
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t12: e.target.value })
                              }
                              value="T12"
                              type="checkbox"
                              id="checkboxPrimary12"
                            />
                            <label className="ml-2" htmlFor="checkboxDanger12">
                              T12
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox2 */}

                    {/* checkbox3 */}
                    <div className="row ml-3">
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t13: e.target.value })
                              }
                              value="T13"
                              type="checkbox"
                              id="checkboxPrimary13"
                            />
                            <label className="ml-2" htmlFor="checkboxDanger13">
                              T13
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t14: e.target.value })
                              }
                              value="T14"
                              type="checkbox" id="checkboxPrimary14" />
                            <label className="ml-2" htmlFor="checkboxDanger14">
                              T14
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t15: e.target.value })
                              }
                              value="T15"
                              type="checkbox" id="checkboxPrimary15" />
                            <label className="ml-2" htmlFor="checkboxDanger15">
                              T15
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t16: e.target.value })
                              }
                              value="T16"
                              type="checkbox" id="checkboxPrimary16" />
                            <label className="ml-2" htmlFor="checkboxDanger16">
                              T16
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t17: e.target.value })
                              }
                              value="T17"
                              type="checkbox" id="checkboxPrimary17" />
                            <label className="ml-2" htmlFor="checkboxDanger17">
                              T17
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t18: e.target.value })
                              }
                              value="T18"
                              type="checkbox" id="checkboxPrimary18" />
                            <label className="ml-2" htmlFor="checkboxDanger18">
                              T18
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox3 */}

                    {/* checkbox4 */}
                    <div className="row ml-3">
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t19: e.target.value })
                              }
                              value="T19"
                              type="checkbox" id="checkboxPrimary19" />
                            <label className="ml-2" htmlFor="checkboxDanger19">
                              T19
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t20: e.target.value })
                              }
                              value="T20"
                              type="checkbox" id="checkboxPrimary20" />
                            <label className="ml-2" htmlFor="checkboxDanger20">
                              T20
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t21: e.target.value })
                              }
                              value="T21"
                              type="checkbox" id="checkboxPrimary21" />
                            <label className="ml-2" htmlFor="checkboxDanger21">
                              T21
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t22: e.target.value })
                              }
                              value="T22"
                              type="checkbox" id="checkboxPrimary22" />
                            <label className="ml-2" htmlFor="checkboxDanger22">
                              T22
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t23: e.target.value })
                              }
                              value="T23"
                              type="checkbox" id="checkboxPrimary23" />
                            <label className="ml-2" htmlFor="checkboxDanger23">
                              T23
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t24: e.target.value })
                              }
                              value="T24"
                              type="checkbox" id="checkboxPrimary24" />
                            <label className="ml-2" htmlFor="checkboxDanger24">
                              T24
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox4 */}

                    {/* checkbox5 */}
                    <div className="row ml-3">
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t25: e.target.value })
                              }
                              value="T25"
                              type="checkbox" id="checkboxPrimary25" />
                            <label className="ml-2" htmlFor="checkboxDanger25">
                              T25
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t26: e.target.value })
                              }
                              value="T26"
                              type="checkbox" id="checkboxPrimary26" />
                            <label className="ml-2" htmlFor="checkboxDanger26">
                              T26
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t27: e.target.value })
                              }
                              value="T27"
                              type="checkbox" id="checkboxPrimary27" />
                            <label className="ml-2" htmlFor="checkboxDanger27">
                              T27
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t28: e.target.value })
                              }
                              value="T28"
                              type="checkbox" id="checkboxPrimary28" />
                            <label className="ml-2" htmlFor="checkboxDanger28">
                              T28
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t29: e.target.value })
                              }
                              value="T29"
                              type="checkbox" id="checkboxPrimary29" />
                            <label className="ml-2" htmlFor="checkboxDanger29">
                              T29
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t30: e.target.value })
                              }
                              value="T30"
                              type="checkbox" id="checkboxPrimary30" />
                            <label className="ml-2" htmlFor="checkboxDanger30">
                              T30
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox5 */}

                    {/* checkbox6 */}
                    <div className="row ml-3">
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t31: e.target.value })
                              }
                              value="T31"
                              type="checkbox" id="checkboxPrimary31" />
                            <label className="ml-2" htmlFor="checkboxDanger31">
                              T31
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t32: e.target.value })
                              }
                              value="T32"
                              type="checkbox" id="checkboxPrimary32" />
                            <label className="ml-2" htmlFor="checkboxDanger32">
                              T32
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t33: e.target.value })
                              }
                              value="T33"
                              type="checkbox" id="checkboxPrimary33" />
                            <label className="ml-2" htmlFor="checkboxDanger33">
                              T33
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t34: e.target.value })
                              }
                              value="T34"
                              type="checkbox" id="checkboxPrimary34" />
                            <label className="ml-2" htmlFor="checkboxDanger34">
                              T34
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t35: e.target.value })
                              }
                              value="T35"
                              type="checkbox" id="checkboxPrimary35" />
                            <label className="ml-2" htmlFor="checkboxDanger35">
                              T35
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t36: e.target.value })
                              }
                              value="T36"
                              type="checkbox" id="checkboxPrimary36" />
                            <label className="ml-2" htmlFor="checkboxDanger36">
                              T36
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox6 */}

                    {/* checkbox7 */}
                    <div className="row ml-3">
                      <div className="col-sm-2 mb-4">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t37: e.target.value })
                              }
                              value="T37"
                              type="checkbox" id="checkboxPrimary37" />
                            <label className="ml-2" htmlFor="checkboxDanger37">
                              T37
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t38: e.target.value })
                              }
                              value="T38"
                              type="checkbox" id="checkboxPrimary38" />
                            <label className="ml-2" htmlFor="checkboxDanger38">
                              T38
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t39: e.target.value })
                              }
                              value="T39"
                              type="checkbox" id="checkboxPrimary39" />
                            <label className="ml-2" htmlFor="checkboxDanger39">
                              T39
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t40: e.target.value })
                              }
                              value="T40"
                              type="checkbox" id="checkboxPrimary40" />
                            <label className="ml-2" htmlFor="checkboxDanger40">
                              T40
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t41: e.target.value })
                              }
                              value="T41"
                              type="checkbox" id="checkboxPrimary41" />
                            <label className="ml-2" htmlFor="checkboxDanger41">
                              T41
                            </label>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-2">
                        <div className="form-group clearfix">
                          <div className="d-inline">
                            <input
                              onChange={(e) =>
                                setProduct({ ...product, t42: e.target.value })
                              }
                              value="T42"
                              type="checkbox" id="checkboxPrimary42" />
                            <label className="ml-2" htmlFor="checkboxDanger42">
                              T42
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* End checkbox6 */}

                  </div>
                </form>
              </div>
            </div>

            <div className="card mt-3">
              <div className="card-body" id="bodyRoncom">
                <div className="row">
                  <div className="h3 col-6 bg-info ml-3" id="condition-machine">
                    MACHINE CONDITION
                  </div>
                </div>
                {/* checkbox7 */}
                <div className="card">
                  <div className="row ml-3 mt-2">
                    <div className="col-sm-2 mt-1">
                      <div className="form-group clearfix">
                        <div className="d-inline">
                          <input
                            onChange={(e) =>
                              setProduct({ ...product, oil: e.target.value })
                            }
                            value="OK"
                            type="checkbox"
                            id="checkboxPrimaryOil"
                            className="large-checkbox"
                          />
                          <label className="ml-1" htmlFor="checkboxPrimaryOil">
                            Oil OK
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-2 mt-1">
                      <div className="form-group clearfix">
                        <div className="d-inline">
                          <input
                            onChange={(e) =>
                              setProduct({ ...product, air: e.target.value })
                            }
                            value="OK"
                            type="checkbox"
                            id="checkboxPrimaryAir"
                            className="large-checkbox"
                          />
                          <label
                            className="ml-1"
                            htmlFor="checkboxPrimaryAir"
                          >
                            Air OK
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-2 ml-2 mt-1">
                      <div className="form-group clearfix">
                        <div className="d-inline">
                          <input
                            onChange={(e) =>
                              setProduct({ ...product, pusher: e.target.value })
                            }
                            value="OK"
                            type="checkbox"
                            id="checkboxPrimaryPusher"
                            className="large-checkbox"
                          />
                          <label className="" htmlFor="checkboxPrimaryPusher">
                            Pusher OK
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-3 ml-3 mt-1">
                      <div className="form-group clearfix">
                        <div className="d-inline">
                          <input
                            onChange={(e) =>
                              setProduct({ ...product, stopper: e.target.value })
                            }
                            value="OK"
                            type="checkbox"
                            id="checkboxPrimaryStopper"
                            className="large-checkbox"
                          />
                          <label className="" htmlFor="checkboxPrimaryStopper">
                            Stopper OK
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End checkbox6 */}
                <div className="card">
                  <div className="row mt-3">
                    <label className="ml-4">Part set up :</label>
                    <div className="col-3 ml-4">
                      <input
                        onChange={(e) =>
                          setProduct({ ...product, part_set_up: e.target.value })
                        }
                        className="form-control"
                        id="partSetupRegister"
                      />
                    </div>
                    <div className="col-1 mt-3 fw-bold">PCS.</div>
                  </div>
                </div>
              </div>
            </div>


            <div className="mt-4 mb-4">
              <button onChange={handleSave} className="btn btn-success">
                Send record to QC equipment
                <i
                  className="fa fa-share-from-square"
                  style={{ marginLeft: "10px" }}
                ></i>
              </button>
            </div>
          </form>
        </Modal>

            {/*------ End Add Modal Register ---------------------------------------------------------*/}

            {/*------ Start Modal Result ---------------------------------------------------------*/}

            <Modal id="modalProductImage" title="" modalSize="modal-lg">
                <div className="col-12 mb-3" id="tool-production-list">
                    <h3 className="h3">
                        <b className="ml-3">Change tool production list</b>
                    </h3>
                </div>
                <div className="row">
                    <div className="col-2">
                        <div className="text-bold" id="box-product">
                            Barcode
                        </div>
                        <input
                            // onChange={(e) => setBarcode(e.target.value)}
                            value={product.barcode}
                            className="form-control text-primary"
                        />
                    </div>
                    <div className="col-2">
                        <div className="text-bold" id="box-product">
                            Name
                        </div>
                        <input
                            // onChange={(e) => setName(e.target.value)}
                            value={product.name}
                            className="form-control text-primary"
                        />
                    </div>
                    <div className="col-2">
                        <div className="text-bold" id="box-product">
                            Machine
                        </div>

                        <input
                            // onChange={(e) => setMachine(e.target.value)}
                            value={product.machine}
                            className="form-control text-primary"
                        />
                    </div>
                    <div className="col-4">
                        <div className="text-bold" id="box-product">
                            Model
                        </div>
                        <input
                            // onChange={(e) => setModel(e.target.value)}
                            value={product.model}
                            className="form-control text-primary"
                        />
                    </div>
                    <div className="col-2">
                        <div className="text-bold" id="box-product">
                            Process
                        </div>
                        <input
                            // onChange={(e) => setProcess(e.target.value)}
                            value={product.process}
                            className="form-control text-primary"
                        />
                    </div>

                    {/* Start Tool 1 */}
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            // onChange={(e) => setT1(e.target.value)}
                            value={product.t1}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            // onChange={(e) => setT2(e.target.value)}
                            value={product.t2}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t3}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t4}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t5}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t6}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t7}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t8}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t9}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t10}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t11}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-4" id="box">
                            No.
                        </div>
                        <input
                            value={product.t12}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    {/* End Tool 12 */}

                    {/* Start Tool 13 */}
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t13}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t14}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t15}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t16}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t17}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t18}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t19}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t20}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t21}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t22}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t23}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t24}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    {/* End Tool 24 */}

                    {/* Start Tool 25 */}
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t25}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t26}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t27}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t28}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t29}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t30}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t31}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t32}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t33}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t34}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t35}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t36}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    {/* End Tool 36 */}

                    {/* Start Tool 37 */}
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t37}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t38}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t39}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t40}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t41}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-1">
                        <div className="text-bold mt-2" id="box">
                            No.
                        </div>
                        <input
                            value={product.t42}
                            className="form-control text-primary pr-1"
                        />
                    </div>
                    <div className="col-6"></div>
                    {/* End Tool 42 */}

                    <hr className="mt-3 mb-1"></hr>
                    {/* Start Machine condition*/}
                    <div className="row">
                        <div
                            className="h4 fw-bold col-12 ml-1 mt-2"
                            id="tool-production-Afterset-qc"
                        >
                            Machine Condition
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-2 mt-1">
                            <div className="text-bold" id="box">
                                Oil
                            </div>
                            <input
                                value={product.oil}
                                className="form-control text-primary pr-1"
                            />
                        </div>
                        <div className="col-2 mt-1">
                            <div className="text-bold" id="box">
                                Air
                            </div>
                            <input
                                value={product.air}
                                className="form-control text-primary pr-1"
                            />
                        </div>
                        <div className="col-2 mt-1">
                            <div className="text-bold" id="box">
                                Pusher
                            </div>
                            <input
                                value={product.pusher}
                                className="form-control text-primary pr-1"
                            />
                        </div>
                        <div className="col-2 mt-1">
                            <div className="text-bold" id="box">
                                Stopper
                            </div>
                            <input
                                value={product.stopper}
                                className="form-control text-primary pr-1"
                            />
                        </div>
                        <div className="col-2 mt-1">
                            <div className="text-bold" id="box">
                                Part set up :
                            </div>
                            <input
                                value={product.part_set_up}
                                className="form-control text-primary pr-1"
                            />
                        </div>
                        <div className="col-2">
                            <div className="text-bold text-white mt-4">---------</div>
                            <div className="text-bold mt-1">PCS.</div>
                        </div>
                    </div>

                    <div className="col-3 mt-2">
                        <div className="text-bold text-center" id="qc-inprocess-confirm">
                            Name QC Inprocess
                        </div>
                        <input
                            onChange={(e) =>
                                setName_qc_by_off(e.target.value.toUpperCase())
                            }
                            className="form-control text-primary"
                            name="name_qc_by_off"
                            id="name_qc_by_off"
                            placeholder="Input ............."
                        />
                    </div>
                    <div className="col-4 mt-2">
                        <div className="text-bold text-center" id="qc-inprocess-confirm">
                            Status Name QC BY OFF
                        </div>
                        <input
                            value={product.name_qc_by_off}
                            className="form-control text-dark fw-bold text-center"
                            disabled
                        />
                    </div>
                    <div className="col-2 mt-2">
                        <div className="text-bold text-center" id="qc-inprocess-confirm">
                            Date
                        </div>
                        <input
                            value={date_qc_by_off}
                            onChange={(e) => setDate_qc_by_off(e.target.value)}
                            className="form-control text-dark fw-bold text-center"
                            disabled
                        />
                    </div>
                    <div className="col-2 mt-2">
                        <div className="text-bold text-center" id="qc-inprocess-confirm">
                            Time
                        </div>
                        <input
                            value={time_qc_by_off}
                            onChange={(e) => setTime_qc_by_off(e.target.value)}
                            className="form-control text-dark fw-bold text-center"
                            disabled
                        />
                    </div>
                    <div className="col-12 mt-2">
                        {/* ตรวจสอบว่า name_qc_by_off มีข้อมูลหรือไม่ */}
                        {!product.name_qc_by_off && (
                            <button
                                className="btn ml-1 mt-2"
                                id="confirmQCbyoff"
                                type="button"
                                onClick={handleSaveQCBYoff}
                            >
                                Confirm By Off
                            </button>
                        )}
                        {/* {product.area_qc_check === "QC Line" && ( */}
                        {/* <button
                            className="btn mt-2 ml-4"
                            id="confirmQCProjector"
                            type="button"
                            onClick={openModalContourOverTarget}
                        >
                            Projector Check
                        </button> */}
                        {/* )} */}
                    </div>

                    {/* End Machine condition */}

                    <hr className="mt-3 mb-1 "></hr>
                    <hr className=""></hr>
                    <div className="col-8 mt-2 ml-2 mt-4" id="tool-setter-confirm">
                        <h3 className="h3">
                            <b className="ml-3">Setter confirm After set</b>
                        </h3>
                    </div>
                    <div className="col-2"></div>

                    <div className="col-2 mt-2 ml-2">
                        <div className="text-bold text-center" id="tool-setter-confirm1">
                            Name AF
                        </div>
                        <input
                            onChange={(e) => setNameafterset(e.target.value.toUpperCase())}
                            className="form-control text-center text-primary"
                            name="nameafterset"
                            id="nameafterset"
                        />
                    </div>
                    <div className="col-2 mt-2">
                        <div className="text-bold text-center" id="tool-setter-confirm1">
                            Date
                        </div>
                        <input
                            value={dateafterset}
                            onChange={(e) => setDateafterset(e.target.value)}
                            className="form-control text-center text-primary"
                            name="dateafterset"
                            disabled
                        />
                    </div>
                    <div className="col-2 mt-2">
                        <div className="text-bold text-center" id="tool-setter-confirm1">
                            Time
                        </div>
                        <input
                            value={timeafterset}
                            onChange={(e) => setTimeafterset(e.target.value)}
                            className="form-control text-center text-primary"
                            name="timeafterset"
                            disabled
                        />
                    </div>

                    <div className="col-sm-6 mt-1 ml-2">
                        <div className="form-group clearfix" id="afterset-change-tool">
                            <div className="d-inline">
                                <input
                                    onChange={(e) => {
                                        handleAf1Change(e);
                                        setProduct({ ...product, afterset: "AF1" });
                                    }}
                                    checked={af1Checked}
                                    type="checkbox"
                                    id="checkboxPrimaryAF1"
                                    name="r1"
                                />
                                <label className="ml-1" htmlFor="checkboxPrimaryAF1">
                                    AF1
                                </label>
                            </div>
                            <div className="d-inline ml-3">
                                <input
                                    onChange={(e) => {
                                        handleAf2Change(e);
                                        setProduct({ ...product, afterset: "AF2" });
                                    }}
                                    checked={af2Checked}
                                    type="checkbox"
                                    id="checkboxPrimaryAF2"
                                    name="r2"
                                />
                                <label className="ml-1" htmlFor="checkboxPrimaryAF2">
                                    AF2
                                </label>
                            </div>
                            <div className="d-inline ml-3">
                                <input
                                    onChange={(e) => {
                                        handleAf3Change(e);
                                        setProduct({ ...product, afterset: "AF3" });
                                    }}
                                    checked={af3Checked}
                                    type="checkbox"
                                    id="checkboxPrimaryAF3"
                                    name="r3"
                                />
                                <label className="ml-1" htmlFor="checkboxPrimaryAF3">
                                    AF3
                                </label>
                            </div>
                            <div className="d-inline ml-3">
                                <input
                                    onChange={(e) => {
                                        handleAf4Change(e);
                                        setProduct({ ...product, afterset: "AF4" });
                                    }}
                                    checked={af4Checked}
                                    type="checkbox"
                                    id="checkboxPrimaryAF4"
                                    name="r4"
                                />
                                <label className="ml-1" htmlFor="checkboxPrimaryAF4">
                                    AF4
                                </label>
                            </div>
                            <div className="d-inline ml-3">
                                <input
                                    onChange={(e) => {
                                        handleAf5Change(e);
                                        setProduct({ ...product, afterset: "AF5" });
                                    }}
                                    checked={af5Checked}
                                    type="checkbox"
                                    id="checkboxPrimaryAF5"
                                    name="r5"
                                />
                                <label className="ml-1" htmlFor="checkboxPrimaryAF5">
                                    AF5
                                </label>
                            </div>
                            <div className="row">
                                <div className="col-3">
                                    <input
                                        // onChange={(e) => setAfterset(e.target.value)}
                                        value={product.afterset}
                                        className="form-control text-primary ml-2"
                                    />
                                </div>
                            </div>
                            <div className="col-12 mt-3">
                                <button
                                    className="btn btn-primary"
                                    type="button"
                                    onClick={handleSaveAfterSet}
                                >
                                    After set
                                </button>
                                <button
                                    onClick={cancelCheckbox}
                                    className="btn btn-danger ml-4"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="col-5 mt-1">
                        <div className="form-group clearfix" id="afterset-change-tool">
                            <div className="d-flex flex-column">
                                <div className="text-center bg-danger pl-2 mb-2">
                                    Cancel Record
                                </div>
                                <div className="d-flex">
                                    <input
                                        onChange={(e) =>
                                            setProduct({ ...product, barcode: e.target.value })
                                        }
                                        className="col-4 form-control mr-2"
                                        name="statusForProduct"
                                        id="statusForProduct"
                                        list="data15"
                                        type="text"
                                        placeholder="Select ......."
                                    />
                                    <datalist id="data15">
                                        <option>Cancel</option>
                                    </datalist>
                                    <input
                                        onChange={(e) =>
                                            setProduct({ ...product, remark: e.target.value })
                                        }
                                        name="remarkForProduct"
                                        className="form-control"
                                        id="remarkForProduct"
                                        type="text"
                                        placeholder="Input ..........."
                                    />
                                </div>
                            </div>
                            <button
                                onClick={handleSaveCancelRecord}
                                className="col-6 btn btn-danger mt-3"
                                type="button"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                    <hr className="mt-3 mb-1"></hr>
                    <hr className=""></hr>

                    <div className="col-12 mt-4 mb-3" id="tool-qc-confirm">
                        <h3 className="h3">
                            <b className="ml-3">QC Equipment confirm</b>
                        </h3>
                    </div>
                </div>
                <div className="mt-1"></div>

                <div className="btn" id="result-mesering">
                    Result Profile & Image
                </div>
                <div className="row">
                    {productImages.length > 0
                        ? productImages.map((item) => (
                            <div className="col-12" key={item.id}>
                                <button className="btn mt-3" id="mesering">
                                    Mesering type : {item.mesering}
                                </button>
                                <button className="btn mt-3" id="mesering">
                                    After Set : {item.afterset}
                                </button>
                                {/* <button className="btn mt-3 ml-1" id="mesering">{item.status}</button> */}

                                <button className="btn mt-3" id="mesering">
                                    Time :{" "}
                                    {format(new Date(item.updatedAt), "yyyy-MM-dd HH:mm")}
                                </button>

                                <button
                                    className="btn mt-3 ml-1"
                                    id=""
                                    style={{ backgroundColor: getStatusColor(item.status) }}
                                >
                                    {item.status}
                                </button>

                                <div>
                                    <iframe
                                        style={{ width: "40rem", height: "50rem" }}
                                        src={config.api_path + "/uploads/" + item.imageName}
                                        alt=""
                                    ></iframe>
                                </div>
                                <div>{/* {" "} */}</div>
                            </div>
                        ))
                        : ""}
                </div>
            </Modal>

            {/*------ End Modal Result ---------------------------------------------------------*/}

            {/*------ Start Modal Projector ---------------------------------------------------------*/}

            <ModalProjector id="modalContourOverTarget" modalSize="modal-lg">
                <h3 className="h3 qc-line-check">
                    <b className="ml-3">QC Line Check</b>
                </h3>
                <div className="row">
                    <div className="col-2">
                        <div className="text-bold" id="box-product">
                            Barcode
                        </div>
                        <input
                            value={product.barcode}
                            className="form-control text-primary"
                        />
                    </div>
                    <div className="col-2">
                        <div className="text-bold" id="box-product">
                            Machine
                        </div>

                        <input
                            value={product.machine}
                            className="form-control text-primary"
                        />
                    </div>
                    <div className="col-4">
                        <div className="text-bold" id="box-product">
                            Model
                        </div>
                        <input
                            value={product.model}
                            className="form-control text-primary"
                        />
                    </div>
                </div>
                <div className="row">
                    {Object.entries(product).map(([key, value], index) => {
                        if (/^t\d+$/.test(key) && value) { // แสดง T Number ที่มีอยู่ใน product
                            return (
                                <div className="col-2" key={index}>
                                    <div className="form-group clearfix">
                                        <div className="d-inline">
                                            <input
                                                type="text"
                                                id={`input-Over-${key}`}
                                                value={selectedOverTarget[key] || value || ''} // ถ้าใน selectedOverTarget มีค่าก็ใช้ค่านั้น ถ้าไม่มีให้ใช้ค่าเริ่มต้นจาก product[key]
                                                onChange={(e) => handleInputChangeContourOver(e, key, "Over")} // เมื่อมีการกรอกข้อมูลจะอัปเดต selectedOverTarget
                                            />
                                            <label className="ml-2" htmlFor={`input-Over-${key}`}>
                                                {key.toUpperCase()}
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            );
                        }
                        return null; // ซ่อน T Number ที่ไม่มีใน product
                    })}
                </div>
                {specData.map((spec, index) => (
                    <div className="col-12" key={index}>
                        <div className="text-bold">{spec.tool_no}: {spec.spec}</div>
                    </div>
                ))}
                <div className="col-10">
                    <button className="btn btn-primary mb-3"
                        onClick={handleOkClickContourOverTarget}
                    >Check</button>
                </div>
                <hr />

                <button className="btn btn-danger" onClick={closeModalContourOverTarget}>Close</button>
            </ModalProjector>

        </>
    );
}

export default ToolNumberSearchShaft;