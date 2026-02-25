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
import React from "react";
import ModalStartTime from "./components/ModalStartTime";
import ModalProjector from "./components/ModalProjector";
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';

function ToolNumberSearchTCF(props) {
  const [product, setProduct] = useState({

    afterset: "",
    afterset2: "",
    afterset3: "",
    afterset4: "",
    afterset5: "",
    afterset6: "",
    afterset7: "",
    nameafterset: "",
    nameafterset2: "",
    nameafterset3: "",
    nameafterset4: "",
    nameafterset5: "",
    nameafterset6: "",
    nameafterset7: "",

  });

  let currentStep = null;
  if (product.afterset === "AF1" && product.nameafterset?.trim()) {
    currentStep = 1;
  }
  if (product.afterset2 === "AF2" && product.nameafterset2?.trim()) {
    currentStep = 2;
  }
  if (product.afterset3 === "AF3" && product.nameafterset3?.trim()) {
    currentStep = 3;
  }
  if (product.afterset4 === "AF4" && product.nameafterset4?.trim()) {
    currentStep = 4;
  }
  if (product.afterset5 === "AF5" && product.nameafterset5?.trim()) {
    currentStep = 5;
  }
  if (product.afterset6 === "AF6" && product.nameafterset6?.trim()) {
    currentStep = 6;
  }
  if (product.afterset7 === "AF7" && product.nameafterset7?.trim()) {
    currentStep = 7;
  }

  const getLockedStatus = (stepNumber) => {
    if (stepNumber === 1) {
      return (
        product.afterset !== "" || // กำลังอยู่ระหว่างขั้นตอน
        product.afterset2 !== "" ||
        product.afterset3 !== "" ||
        product.afterset4 !== "" ||
        product.afterset5 !== "" ||
        product.afterset6 !== "" ||
        product.afterset7 !== "" ||
        (product.afterset === "AF1" && product.nameafterset?.trim()) // เงื่อนไขนี้ทำให้ติ๊กได้ครั้งแรก
      );
    }
    return currentStep !== null && stepNumber !== currentStep + 1;
  };


  const [products, setProducts] = useState([]);

  const [model, setModel] = useState('');
  const [process, setProcess] = useState('');
  const [ip_address, setIp_address] = useState('');
  const [system_no, setSystem_no] = useState('');
  const [address_type, setAddress_type] = useState('');
  const [address_no, setAddress_no] = useState('');

  const [selectedMachine, setSelectedMachine] = useState(""); // สร้าง state สำหรับเก็บ machine ที่เลือก

  const [productImages, setProductImages] = useState([]);
  const [productImage, setProductImage] = useState({});

  const [productImagesProjector, setProductImagesProjector] = useState([]);


  const [selectedOption, setSelectedOption] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // const [memberName, setMemberName] = useState('');
  const [nameafterset, setNameafterset] = useState('');
  const [dateafterset, setDateafterset] = useState('');
  const [timeafterset, setTimeafterset] = useState('');

  const [nameafterset2, setNameafterset2] = useState("");
  const [dateafterset2, setDateafterset2] = useState("");
  const [timeafterset2, setTimeafterset2] = useState("");
  const [nameafterset3, setNameafterset3] = useState("");
  const [nameafterset4, setNameafterset4] = useState("");
  const [nameafterset5, setNameafterset5] = useState("");
  const [nameafterset6, setNameafterset6] = useState("");
  const [nameafterset7, setNameafterset7] = useState("");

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
  const [i_series_ng_tool_no, setI_series_ng_tool_no] = useState("")
  const [i_series_ng_detail, setI_series_ng_detail] = useState("")
  const [projector_type, setProjector_type] = useState("Projector")
  const [projector_status, setProjector_status] = useState("")

  const [name_qc_projector_check, setName_qc_projector_check] = useState("")
  const [date_qc_projector_check, setDate_qc_projector_check] = useState();
  const [time_qc_projector_check, setTime_qc_projector_check] = useState();


  const [machines, setMachines] = useState(''); // สร้าง state เพื่อเก็บข้อมูลเครื่อง
  const [machinesSearch, setMachinesSearch] = useState(''); // สร้าง state เพื่อเก็บข้อมูลเครื่อง

  const [af1Checked, setAf1Checked] = useState(false);
  const [af2Checked, setAf2Checked] = useState(false);
  const [af3Checked, setAf3Checked] = useState(false);
  const [af4Checked, setAf4Checked] = useState(false);
  const [af5Checked, setAf5Checked] = useState(false);
  const [af6Checked, setAf6Checked] = useState(false);
  const [af7Checked, setAf7Checked] = useState(false);

  const [currentPage, setCurrentPage] = useState(1); // ประกาศ state currentPage

  const [selectedOverTarget, setSelectedOverTarget] = useState([]);
  const [specData, setSpecData] = useState([]);
  const [toolNumbersFetched, setToolNumbersFetched] = useState(false);
  const [toolNumbers, setToolNumbers] = useState([]);
  const [selectAllTool, setSelectAllTool] = useState(false);
  const [selectAll, setSelectAll] = useState(false);

  const [passChecked, setPassChecked] = useState([]);
  const [rejectChecked, setRejectChecked] = useState([]);

  const [showSpec, setShowSpec] = useState(false); // กำหนดค่าเริ่มต้นให้เป็น false

  const [timeLeft, setTimeLeft] = useState(1800); // Time in seconds for countdown (30 minutes)

  const navigate = useNavigate();

  const isQcEquipmentCheck = (v) =>
    String(v || "").trim() === "QC Equipment";

  const isQcLineCheck = (v) =>
    String(v || "").trim() === "QC Line Check";

  const handleSpecToggle = (toolIndex, specIndex, status) => {
    const spec = toolNumbers?.[toolIndex]?.specs?.[specIndex];

    // ถ้าหา spec ไม่เจอ ให้ใช้ของเดิมไปก่อน (กัน error)
    if (!spec) {
      handleStatusChangeSpec(toolIndex, specIndex, status);
      return;
    }

    // ✅ ถ้าเป็น QC Equipment Check: เตือนทุกครั้ง + ไม่ให้ติ๊ก
    if (isQcEquipmentCheck(spec.section_check)) {
      Swal.fire({
        title: "แจ้งเตือน",
        text: "รายการนี้เป็น QC Equipment (ไม่อนุญาตให้เลือก Pass/Reject ในหน้านี้)",
        icon: "warning",
      });
      return; // ❌ ไม่เรียก handleStatusChangeSpec -> checkbox จะไม่เปลี่ยน
    }

    // ✅ QC Line Check: เตือนทุกครั้ง แต่อนุญาตให้ติ๊กได้
    if (isQcLineCheck(spec.section_check)) {
      Swal.fire({
        title: "แจ้งเตือน",
        text: "รายการนี้เป็น QC Line Check (ไม่อนุญาตให้เลือก Pass/Reject ในหน้านี้)",
        icon: "warning",
      });
      return; // สำคัญ: stop ไว้ก่อน เพราะเราจะอัปเดตใน then()
    }

    // ✅ กรณีปกติให้ทำงานเหมือนเดิม
    handleStatusChangeSpec(toolIndex, specIndex, status);
  };

  const [checkboxValues, setCheckboxValues] = useState({
    oil: false,
    air: false,
    pusher: false,
    stopper: false,
  });
  const handleSelectAllChange = () => {
    setSelectAll(!selectAll);
    setCheckboxValues({
      oil: !selectAll,
      air: !selectAll,
      pusher: !selectAll,
      stopper: !selectAll,
    });
    setProduct({
      ...product,
      oil: !selectAll ? "OK" : "",
      air: !selectAll ? "OK" : "",
      pusher: !selectAll ? "OK" : "",
      stopper: !selectAll ? "OK" : "",
    });
  };

  const handleCheckboxChangeAll = (field) => {
    setCheckboxValues((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
    setProduct((prev) => ({
      ...prev,
      [field]: !checkboxValues[field] ? "OK" : "",
    }));
  };

  useEffect(() => {
    getMachines()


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

    const nowAutoDate = new Date();
    const DateAF2 = nowAutoDate.toISOString().split("T")[0];
    const TimeAF2 = nowAutoDate.toTimeString().slice(0, 8);
    setDateafterset2(DateAF2);
    setTimeafterset2(TimeAF2);


  }, []);

  useEffect(() => {
    handlePageClick({ selected: currentPage - 1 });
    const interval = setInterval(() => {
      handlePageClick({ selected: currentPage - 1 });
      window.location.reload()
    }, 1800000);

    return () => clearInterval(interval);
  }, [currentPage]);

  useEffect(() => {
    // Timer countdown for 30 minutes
    const interval = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime === 0) {
          window.location.reload(); // Reload the page after 30 minutes
          return 1800; // Reset the timer to 30 minutes = 1800
        }
        return prevTime - 1;
      });
    }, 1000); // Update every second

    // Clear interval when component is unmounted
    return () => clearInterval(interval);
  }, []);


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
        setAf5Checked(false) &&
        setAf6Checked(false) &&
        setAf7Checked(false)

    }
  }
  function handleAf2Change(e) {
    const { checked } = e.target;
    setAf2Checked(checked);
    if (checked) {
      setAf1Checked(false) &&
        setAf3Checked(false) &&
        setAf4Checked(false) &&
        setAf5Checked(false) &&
        setAf6Checked(false) &&
        setAf7Checked(false)
    }
  }
  function handleAf3Change(e) {
    const { checked } = e.target;
    setAf3Checked(checked);
    if (checked) {
      setAf1Checked(false) &&
        setAf2Checked(false) &&
        setAf4Checked(false) &&
        setAf5Checked(false) &&
        setAf6Checked(false) &&
        setAf7Checked(false)
    }
  }
  function handleAf4Change(e) {
    const { checked } = e.target;
    setAf4Checked(checked);
    if (checked) {
      setAf1Checked(false) &&
        setAf2Checked(false) &&
        setAf3Checked(false) &&
        setAf5Checked(false) &&
        setAf6Checked(false) &&
        setAf7Checked(false)
    }
  }
  function handleAf5Change(e) {
    const { checked } = e.target;
    setAf5Checked(checked);
    if (checked) {
      setAf1Checked(false) &&
        setAf2Checked(false) &&
        setAf3Checked(false) &&
        setAf4Checked(false) &&
        setAf6Checked(false) &&
        setAf7Checked(false)
    }
  }
  function handleAf6Change(e) {
    const { checked } = e.target;
    setAf6Checked(checked);
    if (checked) {
      setAf1Checked(false) &&
        setAf2Checked(false) &&
        setAf3Checked(false) &&
        setAf4Checked(false) &&
        setAf5Checked(false) &&
        setAf7Checked(false)
    }
  }
  function handleAf7Change(e) {
    const { checked } = e.target;
    setAf7Checked(checked);
    if (checked) {
      setAf1Checked(false) &&
        setAf2Checked(false) &&
        setAf3Checked(false) &&
        setAf4Checked(false) &&
        setAf5Checked(false) &&
        setAf6Checked(false)
    }
  }

  const fetchDataSearch = async (machine) => {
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
        config.api_path + "/product/ProductMC_TCF",
        { machine: machine || "", startDate, endDate },
        config.headers()
      );

      if (response.data.results.length === 0) {
        Swal.fire({
          title: "ไม่พบข้อมูล Machine",
          text: "กรุณาตรวจสอบ Machine อีกครั้ง",
          icon: "error",
        });
        return;
      }

      setProducts(response.data.results);
      console.log("✅ Fetched products:", response.data.results);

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
      const response = await axios.get(`${config.api_path}/product/listNewProductionTCF?offset=${offset}&limit=${limit}`, config.headers());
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
    } else if (status === 'Request 3pcs') {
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
      const response = await axios.get(config.api_path + "/getDataMCTCFList");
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
      const response = await axios.get(config.api_path + "/getDataMCTCFSearch"); // แก้ไข path ของ API ตามที่ใช้งานจริง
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
    setIp_address("");
    setSystem_no("");
    setAddress_type("");
    setAddress_no("");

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
        setIp_address(response.data.ip_address);
        setSystem_no(response.data.system_no);
        setAddress_type(response.data.address_type);
        setAddress_no(response.data.address_no);

        setProduct({
          ...product,
          machine: selectedOption.value,
          model: response.data.model,
          process: response.data.process,
          ip_address: response.data.ip_address,
          system_no: response.data.system_no,
          address_type: response.data.address_type,
          address_no: response.data.address_no,
        });
        handleOkClickToolNumberList();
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

  const handleSaveAfterSet = async (e, afKey) => {
    e.preventDefault();

    // console.log("🚀 เริ่ม handleSaveAfterSet");
    // console.log("🔑 afKey =", afKey);
    // console.log("🔍 showSpec =", showSpec);
    // ✅ เช็คว่าเปิด Spec แล้วหรือยัง

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    // ✅ เช็คว่าติ๊ก AF1 หรือยัง
    if (!af1Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF1 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!nameafterset || nameafterset.trim() === "") {
      Swal.fire({
        title: "แจ้งเตือน",
        text: "กรุณากรอกชื่อในการ AF1",
        icon: "warning",
      });
      return;
    }

    try {

      const url = config.api_path + "/product/updateAfterSet1";
      const payload = {
        ...product,
        nameafterset,
        dateafterset,
        timeafterset,
        afterset: afKey,
      };

      // console.log("📦 ส่งข้อมูล product:", payload);
      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      // console.log("🔍 เริ่มรวมค่า reject_spec ทั้งหมด");

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset: nameafterset,
          afterset: "AF1",
          reject_spec: combinedRejectSpec
        };

        // console.log("✅ รวม reject_spec =", combinedRejectSpec);
        // console.log("✅ สร้าง row เดียวสำหรับ AF2:", row);

        aftersetRows.push(row);
      }

      // console.log("📤 aftersetRows ที่จะส่งไปยัง API:", aftersetRows);

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product1/updateAftersetDetailProduct1",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct1):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 1 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };

  const handleSaveAfterSet_2 = async (e, afKey) => {
    e.preventDefault();

    // console.log("🚀 เริ่ม handleSaveAfterSet");
    // console.log("🔑 afKey =", afKey);
    // console.log("🔍 showSpec =", showSpec);
    // ✅ เช็คว่าเปิด Spec แล้วหรือยัง

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    // ✅ เช็คว่าติ๊ก AF2 หรือยัง
    if (!af2Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF2 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!document.getElementById("nameafterset2").value) {
      Swal.fire({ title: 'แจ้งเตือน', text: 'กรุณากรอกชื่อในการ After set', icon: 'warning' });
      return;
    }

    try {

      // ✅ Update only
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id (ต้องมี ID ก่อนถึงจะ Update ได้) กรุณารีเฟรช/เลือกข้อมูลใหม่",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterSet2";
      const payload = {
        ...product,
        nameafterset2,
        dateafterset2: dateafterset,
        timeafterset2: timeafterset,
        afterset: afKey,
      };

      // console.log("📦 ส่งข้อมูล product:", payload);
      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      // console.log("🔍 เริ่มรวมค่า reject_spec ทั้งหมด");

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset2: nameafterset2,
          afterset2: "AF2",
          reject_spec2: combinedRejectSpec
        };

        // console.log("✅ รวม reject_spec =", combinedRejectSpec);
        // console.log("✅ สร้าง row เดียวสำหรับ AF2:", row);

        aftersetRows.push(row);
      }

      // console.log("📤 aftersetRows ที่จะส่งไปยัง API:", aftersetRows);

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product2/updateAftersetDetailProduct2",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct2):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 2 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };

  const handleSaveAfterSet_3 = async (e, afKey) => {
    e.preventDefault();

    // console.log("🚀 เริ่ม handleSaveAfterSet");
    // console.log("🔑 afKey =", afKey);
    // console.log("🔍 showSpec =", showSpec);
    // ✅ เช็คว่าเปิด Spec แล้วหรือยัง

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    // ✅ เช็คว่าติ๊ก AF2 หรือยัง
    if (!af3Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF3 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!document.getElementById("nameafterset3").value) {
      Swal.fire({ title: 'แจ้งเตือน', text: 'กรุณากรอกชื่อในการ After set', icon: 'warning' });
      return;
    }

    try {

      // ✅ Update only
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id (ต้องมี ID ก่อนถึงจะ Update ได้) กรุณารีเฟรช/เลือกข้อมูลใหม่",
          icon: "error",
        });
        return;
      }


      const url = config.api_path + "/product/updateAfterSet3";
      const payload = {
        ...product,
        nameafterset3,
        dateafterset3: dateafterset,
        timeafterset3: timeafterset,
        afterset: afKey,
      };

      // console.log("📦 ส่งข้อมูล product:", payload);
      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      // console.log("🔍 เริ่มรวมค่า reject_spec ทั้งหมด");

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset3: nameafterset3,
          afterset3: "AF3",
          reject_spec3: combinedRejectSpec
        };

        // console.log("✅ รวม reject_spec =", combinedRejectSpec);
        // console.log("✅ สร้าง row เดียวสำหรับ AF3:", row);

        aftersetRows.push(row);
      }

      // console.log("📤 aftersetRows ที่จะส่งไปยัง API:", aftersetRows);

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product3/updateAftersetDetailProduct3",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct3):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 3 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };
  const handleSaveAfterSet_4 = async (e, afKey) => {
    e.preventDefault();

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    if (!af4Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF4 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!document.getElementById("nameafterset4").value) {
      Swal.fire({ title: 'แจ้งเตือน', text: 'กรุณากรอกชื่อในการ After set', icon: 'warning' });
      return;
    }

    try {

      // ✅ Update only
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id (ต้องมี ID ก่อนถึงจะ Update ได้) กรุณารีเฟรช/เลือกข้อมูลใหม่",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterSet4";
      const payload = {
        ...product,
        nameafterset4,
        dateafterset4: dateafterset,
        timeafterset4: timeafterset,
        afterset: afKey
      };

      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset4: nameafterset4,
          afterset4: "AF4",
          reject_spec4: combinedRejectSpec
        };

        aftersetRows.push(row);
      }

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product4/updateAftersetDetailProduct4",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct4):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 4 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };
  const handleSaveAfterSet_5 = async (e, afKey) => {
    e.preventDefault();

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    if (!af5Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF5 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!document.getElementById("nameafterset5").value) {
      Swal.fire({ title: 'แจ้งเตือน', text: 'กรุณากรอกชื่อในการ After set', icon: 'warning' });
      return;
    }

    try {

      // ✅ Update only
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id (ต้องมี ID ก่อนถึงจะ Update ได้) กรุณารีเฟรช/เลือกข้อมูลใหม่",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterSet5";
      const payload = {
        ...product,
        nameafterset5,
        dateafterset5: dateafterset,
        timeafterset5: timeafterset,
        afterset: afKey
      };

      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset5: nameafterset5,
          afterset5: "AF5",
          reject_spec5: combinedRejectSpec
        };

        aftersetRows.push(row);
      }

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product5/updateAftersetDetailProduct5",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct5):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 5 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };
  const handleSaveAfterSet_6 = async (e, afKey) => {
    e.preventDefault();

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    if (!af6Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF6 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!document.getElementById("nameafterset6").value) {
      Swal.fire({ title: 'แจ้งเตือน', text: 'กรุณากรอกชื่อในการ After set', icon: 'warning' });
      return;
    }

    try {

      // ✅ Update only
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id (ต้องมี ID ก่อนถึงจะ Update ได้) กรุณารีเฟรช/เลือกข้อมูลใหม่",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterSet6";
      const payload = {
        ...product,
        nameafterset6,
        dateafterset6: dateafterset,
        timeafterset6: timeafterset,
        afterset: afKey
      };

      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset6: nameafterset6,
          afterset6: "AF6",
          reject_spec6: combinedRejectSpec
        };

        aftersetRows.push(row);
      }

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product6/updateAftersetDetailProduct6",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct6):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 6 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };
  const handleSaveAfterSet_7 = async (e, afKey) => {
    e.preventDefault();

    if (!showSpec) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณากดปุ่ม "Open Spec" เพื่อโหลดข้อมูลก่อน',
        icon: 'warning',
      });
      return;
    }

    if (!af7Checked) {
      Swal.fire({
        title: 'แจ้งเตือน',
        text: 'กรุณาติ๊กเลือก AF7 ก่อนบันทึกข้อมูล',
        icon: 'warning',
      });
      return;
    }

    if (!document.getElementById("nameafterset7").value) {
      Swal.fire({ title: 'แจ้งเตือน', text: 'กรุณากรอกชื่อในการ After set', icon: 'warning' });
      return;
    }

    try {

      // ✅ Update only
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id (ต้องมี ID ก่อนถึงจะ Update ได้) กรุณารีเฟรช/เลือกข้อมูลใหม่",
          icon: "error",
        });
        return;
      }


      const url = config.api_path + "/product/updateAfterSet7";
      const payload = {
        ...product,
        nameafterset7,
        dateafterset7: dateafterset,
        timeafterset7: timeafterset,
        afterset: afKey
      };

      await axios.put(url, payload, config.headers());

      const aftersetRows = [];

      let rejectSpecs = [];
      let firstToolNo = null;

      specData.forEach((spec, index) => {
        const tool_no = spec.tool_no?.trim();
        const isReject = rejectChecked[index];
        const reject_spec_value = spec.spec_tool_no?.trim();

        if (isReject && reject_spec_value) {
          if (!firstToolNo) firstToolNo = tool_no;
          rejectSpecs.push(reject_spec_value);
        }
      });

      const combinedRejectSpec = rejectSpecs.join(', ');

      if (rejectSpecs.length > 0 && firstToolNo) {
        const row = {
          productId: product.id,
          tool_no: firstToolNo,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          name_setter: product.name,
          nameafterset7: nameafterset7,
          afterset7: "AF7",
          reject_spec7: combinedRejectSpec
        };

        aftersetRows.push(row);
      }

      if (aftersetRows.length > 0) {
        const response = await axios.put(
          config.api_path + "/product7/updateAftersetDetailProduct7",
          { aftersetRows },
          config.headers()
        );
        console.log("✅ ผลลัพธ์จาก API (updateAftersetDetailProduct7):", response.data);
      } else {
        console.warn("⚠️ ไม่มี aftersetRows ที่จะส่งไป backend");
      }

      Swal.fire({
        title: 'บันทึกข้อมูล',
        text: 'บันทึก After Set 7 แล้ว',
        icon: 'success',
        timer: 1500,
      });
      window.location.reload();
    } catch (e) {
      console.error("❌ ERROR ใน handleSaveAfterSet:", e);
      Swal.fire({ title: 'error', text: e.message, icon: 'error' });
    }
  };



  const handleSaveCancelRecord = async (e) => {
    e.preventDefault();

    if (document.getElementById("statusForReject").value === "" ||
      document.getElementById("remarkForCanael").value === "") {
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

  const [specInputs, setSpecInputs] = useState({}); // เริ่มต้นด้วย 1 ช่อง input


  const [selectedMCType, setSelectedMCType] = useState(() => {
    return localStorage.getItem('selectedMCType') || '';
  });

  const [filteredProducts, setFilteredProducts] = useState([]);


  const handleMCTypeChange = (value) => {
    setSelectedMCType(value);
    localStorage.setItem("selectedMCType", value); // บันทึกค่าลงใน LocalStorage

    // เมื่อกดปุ่มแต่ละปุ่ม ให้ไปที่หน้าเฉพาะ
    if (value === "TCL") {
      navigate("/toolNumberSearch");
      window.location.reload();
    } else if (value === "TCF") {
      navigate("/toolNumberSearchTCFlist");
      window.location.reload();
    } else if (value === "TD") {
      navigate("/toolNumberSearchTDlist");
      window.location.reload();
    } else if (value === "SB") {
      navigate("/toolNumberSearchSBlist");
      window.location.reload();
    } else {
      console.log("No specific navigation for the selected value.");
    }
  };

  useEffect(() => {
    const filtered = products.filter(item => {
      return selectedMCType === '' || item.machine.startsWith(selectedMCType);
    });
    setFilteredProducts(filtered);

  }, [selectedMCType, products]);

  //------- Start Add web socket 20-10-25 -------------------------------------------------

  useEffect(() => {
    const socket = config.socket;

    socket.on("productUpdated", (updatedProduct) => {
      console.log("🟡 Product updated via socket:", updatedProduct);

      // ✅ อัปเดต state ตาม id ถ้าคุณใช้ list
      setProducts((prev) =>
        prev.map((item) => (item.id === updatedProduct.id ? updatedProduct : item))
      );
    });

    return () => {
      socket.off("productUpdated");
    };
  }, []);


  useEffect(() => {
    const socket = config.socket;

    // 🔌 Event การเชื่อมต่อ
    socket.on("connect", () => console.log("✅ Connected to socket:", socket.id));
    socket.on("disconnect", () => console.log("❌ Disconnected from socket"));

    // 🆕 รับข้อมูลเมื่อมีการเพิ่มรายการใหม่
    socket.on("productAdded", (newProduct) => {
      // console.log("🆕 New product:", newProduct);
      setProducts((prev) => [newProduct, ...prev]);
      // setTotalItems((prev) => prev + 1);

      if (
        selectedMCType === "" ||
        newProduct.machine.startsWith(selectedMCType)
      ) {
        setFilteredProducts((prev) => [newProduct, ...prev]);
      }
    });

    // 🔄 รับข้อมูลเมื่อมีการแก้ไขรายการ (Contour, Sulfcom)
    socket.on("productUpdated", (updatedProduct) => {
      // console.log("🔄 Product updated:", updatedProduct);
      setProducts((prev) =>
        prev.map((item) =>
          item.id === updatedProduct.id ? updatedProduct : item
        )
      );
      if (
        selectedMCType === "" ||
        updatedProduct.machine.startsWith(selectedMCType)
      ) {
        setFilteredProducts((prev) =>
          prev.map((item) =>
            item.id === updatedProduct.id ? updatedProduct : item
          )
        );
      }
    });

    return () => {
      // ✅ ล้าง event ทั้งหมดตอน unmount
      socket.off("connect");
      socket.off("disconnect");
      socket.off("productAdded");
      socket.off("productUpdated");
    };
  }, [selectedMCType]);


  //------- End Add web socket 20-10-25  ------------------------------------------------------------


  const handleSaveNewAuto = async (e) => {
    e.preventDefault();
    if (!product.area_qc_check) {
      Swal.fire({
        title: "กรุณาเลือก QC Check",
        text: "กรุณาเลือก QC EQM หรือ QC Line",
        icon: "warning",
      });
      return;
    }
    if (
      document.getElementById("barcodeRegister").value === "" ||
      document.getElementById("nameRegister").value === "" ||
      document.getElementById("shiftRegister").value === "" ||
      document.getElementById("machineRegister").value === "" ||
      document.getElementById("modelRegister").value === "" ||
      document.getElementById("processRegister").value === "" ||
      document.getElementById("partSetupRegister").value === ""
    ) {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณากรอกข้อมูลให้ครบถ้วน",
        icon: "warning",
      });
      return;
    }
    try {
      const selectedTools = {};
      const toolChangeCases = [];
      const tToolList = []; // ✅ สำหรับสร้าง aftersetRows

      toolNumbers.forEach((tool) => {
        if (tool.selected) {
          const toolNo = tool.tool_no.toLowerCase();
          const toolKey = parseInt(toolNo.slice(1), 10);

          if (toolKey >= 1 && toolKey <= 42) {
            selectedTools[`t${toolKey}`] = tool.tool_no;
            tToolList.push(tool.tool_no); // ✅ บันทึก T Tool

            if (tool.statusOptions.complete) {
              toolChangeCases.push(`${tool.tool_no}, Complete`);
            }
            if (tool.statusOptions.burr) {
              toolChangeCases.push(`${tool.tool_no}, Burr`);
            }
            if (tool.statusOptions.broken) {
              toolChangeCases.push(`${tool.tool_no}, Broken`);
            }
            if (tool.statusOptions.cf) {
              toolChangeCases.push(`${tool.tool_no}, C/F`);
            }
          }
        }
      });

      const statusCheck = toolNumbers.some(
        (tool) =>
          tool.selected && !Object.values(tool.statusOptions).some((v) => v)
      );
      if (statusCheck) {
        Swal.fire({
          title: "กรุณาเลือกสถานะ",
          text: "กรุณาเลือกสถานะสำหรับ Tool Number ที่เลือก",
          icon: "warning",
        });
        return;
      }

      const payload = {
        ...product,
        ...selectedTools,
        origin_barcode: product.barcode,
        tool_change_case: toolChangeCases.join("; "),
      };

      const productResponse = await axios.post(
        config.api_path + "/product/insertNewToolAuto",
        payload,
        config.headers()
      );

      if (productResponse.data.message === "success") {
        Swal.fire({
          title: "บันทึกข้อมูล",
          text: "บันทึกข้อมูล Change Tool แล้ว",
          icon: "success",
        });

        const productInputSpecs = [];
        toolNumbers.forEach((tool, toolIndex) => {
          if (tool.selected) {
            tool.specs.forEach((spec, specIndex) => {
              const toolStatus = [];
              if (tool.statusOptions.complete) toolStatus.push("Complete");
              if (tool.statusOptions.burr) toolStatus.push("Burr");
              if (tool.statusOptions.broken) toolStatus.push("Broken");
              if (tool.statusOptions.cf) toolStatus.push("cf");
              productInputSpecs.push({
                productId: productResponse.data.result.id,
                barcode: product.barcode,
                name: product.name,
                tool_no: tool.tool_no,
                Machine_Number: product.machine,
                Partname_Model: product.model,
                section_check: spec.section_check,
                rev_control: spec.rev_control,
                part_no: spec.part_no,
                spec_tool_no: spec.spec_tool_no,
                mesering_type: spec.mesering_type,
                sequence_number_spec: spec.sequence_number_spec,
                spec_tool_no_input:
                  specInputs[toolIndex]?.[specIndex] || spec.spec_tool_no_input,
                pass: spec.pass || "",
                reject: spec.reject || "",
                tool_change_case: toolStatus.join(", "),
              });
            });
          }
        });

        await axios.post(
          config.api_path + "/product/insertProductInputSpec",
          productInputSpecs,
          config.headers()
        );

        // ✅ เพิ่มส่งข้อมูลเข้า insertAftersetDetail
        const aftersetRows = tToolList.map((tool_no) => ({
          productId: productResponse.data.result.id,
          shift: product.shift,
          model: product.model,
          process: product.process,
          machine: product.machine,
          tool_no,
          reject_count: "",
          name_setter: product.name,

        }));

        if (aftersetRows.length > 0) {
          await axios.post(
            config.api_path + "/product/insertAftersetDetail",
            { aftersetRows },
            config.headers()
          );
        }

        window.location.reload();
      }
    } catch (e) {
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }
  };


  //------------------------- Auto Tool -----------------------------------------------------------------------

  useEffect(() => {
    if (product) {
      console.log("Product data:", product);
      setSelectedOverTarget({
        t1: product.t1 || '',
        t2: product.t2 || '',
        t3: product.t3 || '',
        t4: product.t4 || '',
        t5: product.t5 || '',
        t6: product.t6 || '',
        t7: product.t7 || '',
        t8: product.t8 || '',
        t9: product.t9 || '',
        t10: product.t10 || '',
        t11: product.t11 || '',
        t12: product.t12 || '',
        t13: product.t13 || '',
        t14: product.t14 || '',
        t15: product.t15 || '',
        t16: product.t16 || '',
        t17: product.t17 || '',
        t18: product.t18 || '',
        t19: product.t19 || '',
        t20: product.t20 || '',
        t21: product.t21 || '',
        t22: product.t22 || '',
        t23: product.t23 || '',
        t24: product.t24 || '',
        t25: product.t25 || '',
        t26: product.t26 || '',
        t27: product.t27 || '',
        t28: product.t28 || '',
        t29: product.t29 || '',
        t30: product.t30 || '',
        t31: product.t31 || '',
        t32: product.t32 || '',
        t33: product.t33 || '',
        t34: product.t34 || '',
        t35: product.t35 || '',
        t36: product.t36 || '',
        t37: product.t37 || '',
        t38: product.t38 || '',
        t39: product.t39 || '',
        t40: product.t40 || '',
        t41: product.t41 || '',
        t42: product.t42 || '',
      });
    }
  }, [product]);

  const handleOkClickContourOverTarget = async () => {
    try {
      const tNumbers = Object.keys(selectedOverTarget)
        .filter((t) => selectedOverTarget[t] && selectedOverTarget[t] !== "")
        .map((t) => {
          const numberPart = t.replace(/^T/i, "");
          return "T" + numberPart.padStart(2, "0");
        });
      const machineNumber = product.machine;
      const response = await axios.post(
        `${config.api_path}/api/spec1`,
        {
          tNumbers: tNumbers,
          machineNumber: machineNumber,
          partNameModel: product.model,
          productId: product.id,
        },
        config.headers()
      );
      const specs = response.data;
      console.log("Specs fetched:", specs);
      setSpecData(specs);
    } catch (error) {
      console.error("Error fetching specs:", error);
    }
  };

  const handleUpdateClick = async () => {
    try {
      console.log("🔍 เรียก handleUpdateClick สำหรับ product.id =", product?.id);
      if (!product?.id) {
        console.warn("⚠️ ไม่มี product.id → ยกเลิกการโหลด specData");
        return;
      }
      setSpecData([]);
      const response = await axios.get(
        `${config.api_path}/api/qc-line-input-updateNew/${product.id}`
      );
      const qcData = response.data;
      if (qcData.length > 0) {
        const updatedSpecData = qcData.map((item) => ({
          id: item.id,
          tool_no: item.tool_no,
          section_check: item.section_check,
          spec_tool_no: item.spec_tool_no,
          spec_tool_no_input: item.spec_tool_no_input,
          rev_control: item.rev_control,
          mesering_type: item.mesering_type,
          sequence_number_spec: item.sequence_number_spec,
          pass: item.pass,
          reject: item.reject,
        }));
        setSpecData(updatedSpecData);
        setInputValues(
          updatedSpecData.map((item) => item.spec_tool_no_input || "")
        );
        setPassChecked(updatedSpecData.map((item) => item.pass === "Yes"));
        setRejectChecked(updatedSpecData.map((item) => item.reject === "Yes"));
      }
    } catch (error) {
      console.error("Error fetching QC Line Input data:", error);
    }
  };

  const openModalContourOverTarget = async () => {
    try {

      const response = await axios.get(
        `${config.api_path}/api/qc-line-input-latestNew/${product.id}`
      );
      const latestQcData = response.data;

      if (product?.id) {
        await handleUpdateClick(); // ✅ รอให้ข้อมูลโหลดก่อน
        setShowSpec(true);
      } else {
        console.warn("⚠️ product.id ยังไม่มีค่า");
      }

      // handleOkClickContourOverTarget();
      handleUpdateClick();
      setShowSpec(true); // แสดง specData
    } catch (error) {
      console.error("❌ Error ใน openModalContourOverTarget:", error);
    }
  };

  const closeSpec = () => {
    setShowSpec(false); // ซ่อน specData
  };

  const closeModalContourOverTarget = () => {
    const modalElement = document.getElementById("modalContourOverTarget");
    if (modalElement) {
      modalElement.classList.remove("show");
      modalElement.setAttribute("aria-hidden", "true");
      modalElement.style.display = "none";
      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) {
        backdrop.parentNode.removeChild(backdrop);
      }
    }
  };


  const [inputValues, setInputValues] = useState([]);
  const handleInputChange = (e, index) => {
    const { value } = e.target;
    setInputValues((prevValues) => {
      const updatedValues = [...prevValues];
      updatedValues[index] = value || "";
      return updatedValues;
    });
  };

  const handleOkClickToolNumberList = async () => {
    try {
      if (!product || !product.machine || !product.model) {
        return;
      }
      const machineNumber = product.machine.split("-")[0];
      const partNameModel = product.model;
      const processName = product.process;
      const response = await axios.post(`${config.api_path}/api/toolNumBerListNewSpecTCF`, {
        machineNumber: machineNumber,
        partNameModel: partNameModel,
        processName: processName,
      });
      if (response.status !== 200 || !Array.isArray(response.data)) {
        return;
      }
      const fetchedToolNumbers = response.data.map(item => ({
        tool_no: item.tool_no || '',
        selected: false,
        specs: item.specs || [],
        statusOptions: { complete: false, burr: false, broken: false },
      }));

      const newSpecInputs = fetchedToolNumbers.reduce(
        (acc, tool, toolIndex) => {
          acc[toolIndex] = tool.specs.reduce((specAcc, spec, specIndex) => {
            specAcc[specIndex] = spec.spec_center || ""; // ใช้ spec_center เป็นค่า default
            return specAcc;
          }, {});
          return acc;
        },
        {}
      );

      setToolNumbers(fetchedToolNumbers);
      setSpecInputs(newSpecInputs); // ตั้งค่า specInputs
      setToolNumbersFetched(true);
    } catch (error) {
    }
  };

  const handleStatusChangeSpec = (toolIndex, specIndex, status) => {
    if (!toolNumbers || !toolNumbers[toolIndex] || !toolNumbers[toolIndex].specs || !toolNumbers[toolIndex].specs[specIndex]) {
      console.error('Invalid tool or spec data');
      return;
    }
    const updatedToolNumbers = [...toolNumbers];
    const updatedSpec = { ...updatedToolNumbers[toolIndex].specs[specIndex] };
    if (status === "pass") {
      updatedSpec.pass = updatedSpec.pass === "Yes" ? "-" : "Yes";
      updatedSpec.reject = updatedSpec.pass === "Yes" ? "No" : "-";
    } else if (status === "reject") {
      updatedSpec.reject = updatedSpec.reject === "Yes" ? "-" : "Yes";
      updatedSpec.pass = updatedSpec.reject === "Yes" ? "No" : "-";
    }
    updatedToolNumbers[toolIndex].specs[specIndex] = updatedSpec;
    setToolNumbers(updatedToolNumbers);
  };

  const handleSpecInputChange = (toolIndex, specIndex, e) => {
    const value = e.target.value;
    setSpecInputs(prevState => ({
      ...prevState,
      [toolIndex]: {
        ...prevState[toolIndex],
        [specIndex]: value,
      }
    }));

    const updatedToolNumbers = [...toolNumbers];
    const updatedSpec = updatedToolNumbers[toolIndex]?.specs[specIndex] || {};
    if (value.trim() !== "") {
      updatedSpec.pass = "Yes";
      updatedSpec.reject = "No";
    } else {
      updatedSpec.pass = "-";
      updatedSpec.reject = "-";
    }
    updatedToolNumbers[toolIndex].specs[specIndex] = updatedSpec;
    setToolNumbers(updatedToolNumbers);
  };

  const handleStatusChangeToolNumber = (toolIndex, option) => {
    const updatedToolNumbers = [...toolNumbers];
    if (option === "complete") {
      updatedToolNumbers[toolIndex].statusOptions = {
        complete: !updatedToolNumbers[toolIndex].statusOptions.complete,
        burr: false,
        broken: false,
      };
    } else if (option === "burr") {
      updatedToolNumbers[toolIndex].statusOptions = {
        complete: false,
        burr: !updatedToolNumbers[toolIndex].statusOptions.burr,
        broken: false,
      };
    } else if (option === "broken") {
      updatedToolNumbers[toolIndex].statusOptions = {
        complete: false,
        burr: false,
        broken: !updatedToolNumbers[toolIndex].statusOptions.broken,
      };
    }
    setToolNumbers(updatedToolNumbers);
  };

  const handleToolSelectionToolNumber = (toolIndex) => {
    const updatedToolNumbers = [...toolNumbers];
    updatedToolNumbers[toolIndex].selected =
      !updatedToolNumbers[toolIndex].selected;
    setToolNumbers(updatedToolNumbers);
  };

  const handleReset = () => {
    setSelectAllTool(false);
    const updatedToolNumbers = toolNumbers.map(tool => ({
      ...tool,
      selected: false
    }));
    setToolNumbers(updatedToolNumbers);
  };

  const handleSelectAllChangeAllTool = () => {
    const newSelectAll = !selectAllTool;
    setSelectAllTool(newSelectAll);
    const updatedToolNumbers = toolNumbers.map(tool => ({
      ...tool,
      selected: newSelectAll
    }));
    setToolNumbers(updatedToolNumbers);
  };

  const handleInputChangeContourOver = (event, key, type) => {
    const { value } = event.target;
    console.log(`Input changed: ${key} = ${value}`);

    if (type === "Over") {
      setSelectedOverTarget((prev) => {
        const updatedTargets = { ...prev };
        updatedTargets[key] = value || "";
        console.log("Updated selectedOverTarget:", updatedTargets);
        return updatedTargets;
      });
    }
  };

  useEffect(() => {
    if (specData.length > 0) {
      const initialPassChecked = specData.map((spec) => spec.pass === "Yes");
      const initialRejectChecked = specData.map(
        (spec) => spec.reject === "Yes"
      );
      setPassChecked(initialPassChecked);
      setRejectChecked(initialRejectChecked);
    }
  }, [specData]);

  // const handleCheckboxChangePassReject = (index, type) => {
  //   let updatedSpecData = [...specData];
  //   if (type === "pass") {
  //     updatedSpecData[index].pass =
  //       updatedSpecData[index].pass === "Yes" ? "No" : "Yes";
  //     updatedSpecData[index].reject = "No";
  //     // console.log(`Pass changed: ${updatedSpecData[index].pass}, Reject: ${updatedSpecData[index].reject}`); // Log ตรวจสอบค่าของ pass และ reject
  //     setSpecData(updatedSpecData);
  //   } else if (type === "reject") {
  //     updatedSpecData[index].reject =
  //       updatedSpecData[index].reject === "Yes" ? "No" : "Yes";
  //     updatedSpecData[index].pass = "No";
  //     // console.log(`Reject changed: ${updatedSpecData[index].reject}, Pass: ${updatedSpecData[index].pass}`); // Log ตรวจสอบค่าของ reject และ pass
  //     setSpecData(updatedSpecData);
  //   }
  // };

  const handleCheckboxChangePassReject = (index, type) => {
    const spec = specData?.[index];

    // ✅ QC Equipment Check: เตือนทุกครั้ง + ไม่ให้ติ๊ก
    if (spec && isQcEquipmentCheck(spec.section_check)) {
      Swal.fire({
        title: "แจ้งเตือน",
        text: `รายการนี้เป็น ${spec.section_check} (ไม่อนุญาตให้เลือก Pass/Reject ในหน้านี้)`,
        icon: "warning",
      });
      return; // ❌ ไม่ setState => checkbox จะไม่ติด
    }


    const updatedSpecData = [...specData];
    const updatedPassChecked = [...passChecked];
    const updatedRejectChecked = [...rejectChecked];

    if (type === "pass") {
      const next = updatedPassChecked[index] !== true;
      updatedSpecData[index].pass = next ? "Yes" : "No";
      updatedSpecData[index].reject = "No";

      updatedPassChecked[index] = next;
      updatedRejectChecked[index] = false;
    } else if (type === "reject") {
      const next = updatedRejectChecked[index] !== true;
      updatedSpecData[index].reject = next ? "Yes" : "No";
      updatedSpecData[index].pass = "No";

      updatedRejectChecked[index] = next;
      updatedPassChecked[index] = false;
    }

    setSpecData(updatedSpecData);
    setPassChecked(updatedPassChecked);
    setRejectChecked(updatedRejectChecked);
  };


  const handleStartTimePro_to_EQM = async (e) => {
    e.preventDefault();

    const startTimeEQM = {
      ...product,
      start_time_pro_to_eqm: time_qc_projector_check,
    };

    try {
      let url = config.api_path + '/product/update';

      await axios.post(url, startTimeEQM, config.headers()).then(res => {
        if (res.data.message === 'success') {
          Swal.fire({
            title: 'บันทึกข้อมูล',
            text: 'บันทึก Start Time แล้ว',
            icon: 'success',
            timer: 20000
          });
          window.location.reload();
        }
      });
    } catch (e) {
      Swal.fire({
        title: 'error',
        text: e.message,
        icon: 'error'
      });
    }
  }


  //---- Start Edit chart Request Morita 18/04/25 ---------------------------------------------------

  const handleSaveAfterSetUnified = async (e, type) => {
    e.preventDefault();

    let isChecked = false;
    let name = "";
    let date = "";
    let time = "";
    let nameField = "";
    let dateField = "";
    let timeField = "";

    // กำหนดค่าตามประเภท AF
    switch (type) {
      case "AF1":
        isChecked = af1Checked;
        name = nameafterset;
        date = dateafterset;
        time = timeafterset;
        nameField = "nameafterset";
        dateField = "dateafterset";
        timeField = "timeafterset";
        break;
      case "AF2":
        isChecked = af2Checked;
        name = nameafterset2;
        date = dateafterset2;
        time = timeafterset2;
        nameField = "nameafterset2";
        dateField = "dateafterset2";
        timeField = "timeafterset2";
        break;
      case "AF3":
        isChecked = af3Checked;
        name = nameafterset3;
        date = dateafterset2;
        time = timeafterset2;
        nameField = "nameafterset3";
        dateField = "dateafterset3";
        timeField = "timeafterset3";
        break;
      case "AF4":
        isChecked = af4Checked;
        name = nameafterset4;
        date = dateafterset2;
        time = timeafterset2;
        nameField = "nameafterset4";
        dateField = "dateafterset4";
        timeField = "timeafterset4";
        break;
      case "AF5":
        isChecked = af5Checked;
        name = nameafterset5;
        date = dateafterset2;
        time = timeafterset2;
        nameField = "nameafterset5";
        dateField = "dateafterset5";
        timeField = "timeafterset5";
        break;
      case "AF6":
        isChecked = af6Checked;
        name = nameafterset6;
        date = dateafterset2;
        time = timeafterset2;
        nameField = "nameafterset6";
        dateField = "dateafterset6";
        timeField = "timeafterset6";
        break;
      case "AF7":
        isChecked = af7Checked;
        name = nameafterset7;
        date = dateafterset2;
        time = timeafterset2;
        nameField = "nameafterset7";
        dateField = "dateafterset7";
        timeField = "timeafterset7";
        break;
      default:
        console.error("ไม่รู้จักประเภท AF");
        return;
    }

    // เช็กว่าติ๊ก checkbox แล้วหรือยัง
    if (!isChecked) {
      Swal.fire({
        title: "แจ้งเตือน",
        text: `กรุณาเลือก ${type}`,
        icon: "warning",
      });
      return;
    }

    // เช็กว่ากรอกชื่อหรือยัง
    if (!name || name.trim() === "") {
      Swal.fire({
        title: "แจ้งเตือน",
        text: `กรุณากรอกชื่อในการ ${type}`,
        icon: "warning",
      });
      return;
    }

    try {
      const confirmResult = await Swal.fire({
        title: "คุณต้องการบันทึกข้อมูลใช่ไหม?",
        text: `ยืนยันเพื่อบันทึก After Set ${type}`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "ยืนยัน",
        cancelButtonText: "ยกเลิก",
      });

      if (confirmResult.isConfirmed) {
        let url = config.api_path + "/product/insert";

        if (product.id !== undefined) {
          url = config.api_path + "/product/update";
        }

        // 🔥 เตรียม payload เฉพาะ field ที่เกี่ยวกับ type นั้น ๆ
        let payload = {
          ...product,
          [nameField]: name,
          [dateField]: date,
          [timeField]: time,
        };

        await axios.post(url, payload, config.headers()).then((res) => {
          if (res.data.message === "success") {
            Swal.fire({
              title: "บันทึกข้อมูลสำเร็จ",
              text: `บันทึก After Set ${type} เรียบร้อยแล้ว`,
              icon: "success",
              timer: 1500,
            }).then(() => {
              window.location.reload();
            });
          }
        });
      } else {
        Swal.fire({
          title: "ยกเลิกการบันทึก",
          text: "ข้อมูลยังไม่ถูกบันทึก",
          icon: "info",
        });
      }
    } catch (e) {
      Swal.fire({
        title: "เกิดข้อผิดพลาด",
        text: e.message,
        icon: "error",
      });
    }
  };




  //---- End Edit chart Request Morita 18/04/25 ---------------------------------------------------

  const closeModalCancelRecord = () => {
    const modalElement = document.getElementById("modalCancelRecord");
    if (modalElement) {
      modalElement.classList.remove("show");
      modalElement.setAttribute("aria-hidden", "true");
      modalElement.style.display = "none";
      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) {
        backdrop.parentNode.removeChild(backdrop);
      }
    }
  };

  const closeModalShowAF = () => {
    const modalElement = document.getElementById("modalShowAF");
    if (modalElement) {
      modalElement.classList.remove("show");
      modalElement.setAttribute("aria-hidden", "true");
      modalElement.style.display = "none";
      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) {
        backdrop.parentNode.removeChild(backdrop);
      }
    }
  };


  return (
    <>
      <Link to="/home" class="ml-3">
        <i className="text-dark nav-icon fas fa-home mt-1" id="iconM" />
      </Link>
      <Link to="/toolNumber" className="mt-1">
        <i className="fa fa-list ml-3 text-dark" id="icon-search"></i>
      </Link>
      
      <div className="row">
        <div className="col-12 items-per-page-containerSearch mb-3">
          <label htmlFor="itemsPerPage1" className="form-label1 border-label me-2">
            SELECT M/C TYPE :
          </label>

          <div className="btn-group" role="group" aria-label="MC Types">
            <button
              type="button"
              className={`btn ${selectedMCType === "TCL" ? "btn-primary" : "btn-light"} ml-1`}
              onClick={() => handleMCTypeChange("TCL")}
            >
              TCL
            </button>
            <button
              type="button"
              className={`btn ${selectedMCType === "TCF" ? "btn-primary" : "btn-light"} ml-4`}
              onClick={() => handleMCTypeChange("TCF")}
            >
              TCF
            </button>
            <button
              type="button"
              className={`btn ${selectedMCType === "TD" ? "btn-primary" : "btn-light"} ml-4`}
              onClick={() => handleMCTypeChange("TD")}
            >
              TD
            </button>
            <button
              type="button"
              className={`btn ${selectedMCType === "SB" ? "btn-primary" : "btn-light"} ml-4`}
              onClick={() => handleMCTypeChange("SB")}
            >
              SB
            </button>
          </div>
        </div>
      </div>

      <div className="card-body">
        <button
          data-toggle="modal"
          data-target="#modalProduct"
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
                <b className="ml-3">SEARCH DATA HISTORY ( {Math.floor(timeLeft / 60)}:
                  {timeLeft % 60 < 10 ? "0" : ""}
                  {timeLeft % 60} )

                </b>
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
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              maxHeight: "150px", // จำกัดความสูงของเมนู dropdown
                              overflowY: "auto", // เพิ่มการเลื่อนในแนวตั้ง
                            }),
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
            <th className="text-primary">AF1</th>
            <th className="text-primary">AF2</th>
            <th className="text-primary">AF3</th>
            <th className="text-primary">AF4</th>
            <th className="text-primary">AF5</th>
            <th className="text-primary">AF6</th>
            <th className="text-primary">AF7</th>
            <th className="text-white">Remark</th>
            <th className="text-center text-white">Contour</th>
            <th className="text-center text-white">Surfcom</th>
            <th className="text-center text-white">Rondcom</th>
            <th className="text-center text-white">Iseries</th>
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
                <td>{item.name}
                  <br />
                  {item.start_time_pro_to_eqm}
                </td>
                <td>{item.shift}</td>
                <td>{item.machine}<br />
                  -------
                  <br />
                  {item.origin_barcode}
                </td>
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

                <td
                  className={`${item.afterset_eqm === "OK" || item.afterset_eqm === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm === "NG(Drawing)" ||
                      item.afterset_eqm === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm === "Max" || item.afterset_eqm === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm === "Over target" ||
                          item.afterset_eqm === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset && item.nameafterset ? (
                    <>
                      {item.afterset}
                      <br />
                      By {item.nameafterset}
                    </>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`${item.afterset_eqm2 === "OK" || item.afterset_eqm2 === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm2 === "NG(Drawing)" ||
                      item.afterset_eqm2 === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm2 === "Max" || item.afterset_eqm2 === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm2 === "Over target" ||
                          item.afterset_eqm2 === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm2 === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset2 && item.nameafterset2 ? (
                    <>
                      {item.afterset2}
                      <br />
                      By {item.nameafterset2}
                    </>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`${item.afterset_eqm3 === "OK" || item.afterset_eqm3 === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm3 === "NG(Drawing)" ||
                      item.afterset_eqm3 === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm3 === "Max" || item.afterset_eqm3 === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm3 === "Over target" ||
                          item.afterset_eqm3 === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm3 === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset3 && item.nameafterset3 ? (
                    <>
                      {item.afterset3}
                      <br />
                      By {item.nameafterset3}
                    </>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`${item.afterset_eqm4 === "OK" || item.afterset_eqm4 === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm4 === "NG(Drawing)" ||
                      item.afterset_eqm4 === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm4 === "Max" || item.afterset_eqm4 === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm4 === "Over target" ||
                          item.afterset_eqm4 === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm4 === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset4 && item.nameafterset4 ? (
                    <>
                      {item.afterset4}
                      <br />
                      By {item.nameafterset4}
                    </>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`${item.afterset_eqm5 === "OK" || item.afterset_eqm5 === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm5 === "NG(Drawing)" ||
                      item.afterset_eqm5 === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm5 === "Max" || item.afterset_eqm5 === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm5 === "Over target" ||
                          item.afterset_eqm5 === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm5 === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset5 && item.nameafterset5 ? (
                    <>
                      {item.afterset5}
                      <br />
                      By {item.nameafterset5}
                    </>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`${item.afterset_eqm6 === "OK" || item.afterset_eqm6 === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm6 === "NG(Drawing)" ||
                      item.afterset_eqm6 === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm6 === "Max" || item.afterset_eqm6 === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm6 === "Over target" ||
                          item.afterset_eqm6 === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm6 === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset6 && item.nameafterset6 ? (
                    <>
                      {item.afterset6}
                      <br />
                      By {item.nameafterset6}
                    </>
                  ) : (
                    "-"
                  )}
                </td>
                <td
                  className={`${item.afterset_eqm7 === "OK" || item.afterset_eqm7 === "Ok"
                    ? "bg-success text-center"
                    : item.afterset_eqm7 === "NG(Drawing)" ||
                      item.afterset_eqm7 === "Ng"
                      ? "bg-danger text-center"
                      : item.afterset_eqm7 === "Max" || item.afterset_eqm7 === "Min"
                        ? "bg-warning text-center"
                        : item.afterset_eqm7 === "Over target" ||
                          item.afterset_eqm7 === "Under target"
                          ? "bg-orange text-center"
                          : item.afterset_eqm7 === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {item.afterset7 && item.nameafterset7 ? (
                    <>
                      {item.afterset7}
                      <br />
                      By {item.nameafterset7}
                    </>
                  ) : (
                    "-"
                  )}
                </td>

                <td className="text-danger">{item.remark}</td>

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
                          : item.contour === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {/* {item.contour} <br /> */}
                  {item.contour ? item.contour : 'N/A'} <br />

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
                          : item.sulfcom === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {/* {item.sulfcom} <br /> */}
                  {item.sulfcom ? item.sulfcom : 'N/A'} <br />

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
                          : item.roncom === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {/* {item.roncom} <br /> */}
                  {item.roncom ? item.roncom : 'N/A'} <br />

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
                  className={`${item.i_series === "OK" || item.i_series === "Ok"
                    ? "bg-success text-center"
                    : item.i_series === "NG(Drawing)" || item.i_series === "Ng"
                      ? "bg-danger text-center"
                      : item.i_series === "Max" || item.i_series === "Min"
                        ? "bg-warning text-center"
                        : item.i_series === "Over target" ||
                          item.i_series === "Under target"
                          ? "bg-orange text-center"
                          : item.i_series === 'Request 3pcs'
                            ? 'bg-yellow text-danger text-center'
                            : "text-center"
                    }`}
                >
                  {/* {item.i_series} <br /> */}
                  {item.i_series ? item.i_series : 'N/A'} <br />

                  {/* เงื่อนไขสำหรับ NG(Drawing) */}
                  {item.i_series === "NG(Drawing)" && (
                    <>
                      {item.i_series_ng_target_spec} <br />
                      {item.i_series_ng_drawing_spec}
                    </>
                  )}
                  {/* เงื่อนไขสำหรับ Over target */}
                  {item.i_series === "Over target" && (
                    <>{item.i_series_over_target}</>
                  )}
                  {/* เงื่อนไขสำหรับ Under target */}
                  {item.i_series === "Under target" && (
                    <>{item.i_series_under_target}</>
                  )}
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

      {/*------ Start Add Modal Register ---------------------------------------------------- */}
      <Modal id="modalProduct" title="" modalSize="modal-lg">
        <div className="col-12 mb-1" id="tool-production-list-p">
          <h3 className="h3">
            <b className="ml-3">RECORD TOOL DETAIL</b>
          </h3>
        </div>
        <form onSubmit={handleSaveNewAuto}>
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
                // value={memberName} Cancel Auto Login uer
                // onChange={(e) => setName((e.target.value = { name }))} Cancel Auto Login uer
                onChange={(e) =>
                  setProduct({
                    ...product,
                    name: e.target.value.toUpperCase(),
                  })
                }
                className="form-control"
                id="nameRegister"
                placeholder="Input ......."
              />
            </div>

            <div className=" main1 mt-3 col-3">
              <label>SHIFT</label>
              <input
                onChange={(e) =>
                  setProduct({ ...product, shift: e.target.value })
                }
                list="data101"
                className="form-control"
                id="shiftRegister"
                placeholder="Shift..."
              />
              <datalist id="data101">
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
                onChange={(e) =>
                  setProduct({ ...product, model: e.target.value })
                }
                className="form-control"
                id="modelRegister"
                placeholder="Model..."
              />
            </div>
            <div className="mt-3 col-6">
              <label>PROCESS</label>
              <input
                value={process} // แสดงค่าของ process ที่ได้จากการดึงข้อมูล
                onChange={(e) =>
                  setProduct({ ...product, process: e.target.value })
                }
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
          </div>

          <div className="card mt-3">
            <div className="card-body" id="bodyRoncom">
              <div className="container" id="tool-number">
                <button className=""
                  id="toolNumber-auto"
                  type="button"
                  onClick={handleOkClickToolNumberList}
                >
                  SELECT TOOL NUMBER
                </button>
              </div>
              <form>
                <div classname="card-body bg-info">
                  <div className="tool-numbers">

                    {toolNumbersFetched && ( // ตรวจสอบว่าได้ดึงข้อมูลมาแล้ว
                      <>
                        <div className="d-flex justify-content-between align-items-center mt-3 mb-2">
                          <div className="form-check tool-item mt-3">
                            <input
                              type="checkbox"
                              className="form-check-input custom-checkbox" // เพิ่ม class ที่น
                              id="select-all"
                              checked={selectAllTool}
                              onChange={handleSelectAllChangeAllTool}
                            />
                            <label
                              className="form-check-label fw-bold"
                              htmlFor="select-all"
                              style={{ textDecoration: "underline" }}
                            >
                              SELECT ALL
                            </label>
                          </div>
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={handleReset} // เรียกใช้ฟังก์ชันเมื่อคลิก
                          >
                            Reset
                          </button>
                        </div>
                      </>
                    )}

                    {toolNumbers.map((tool, toolIndex) => (
                      <>
                        <div key={toolIndex} className="form-check tool-item">
                          <div className="tool-checkbox">
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id={`tool-${tool.tool_no}`}
                              checked={tool.selected || false}
                              onChange={() =>
                                handleToolSelectionToolNumber(toolIndex)
                              }
                            />
                            <label
                              className="form-check-label"
                              htmlFor={`tool-${tool.tool_no}`}
                            >
                              {tool.tool_no}
                            </label>
                          </div>
                          <br />

                          {tool.selected && (
                            <div className="status-options" id="status-options1">
                              <div>
                                <input
                                  type="checkbox"
                                  id={`complete-${tool.tool_no}`}
                                  checked={tool.statusOptions.complete || false}
                                  onChange={() =>
                                    handleStatusChangeToolNumber(
                                      toolIndex,
                                      "complete"
                                    )
                                  }
                                  className="form-check-input"
                                />
                                <label
                                  id="tool-complete"
                                  htmlFor={`complete-${tool.tool_no}`}
                                >
                                  Complete
                                </label>
                              </div>
                              <div>
                                <input
                                  type="checkbox"
                                  id={`burr-${tool.tool_no}`}
                                  checked={tool.statusOptions.burr || false}
                                  onChange={() =>
                                    handleStatusChangeToolNumber(
                                      toolIndex,
                                      "burr"
                                    )
                                  }
                                  className="form-check-input"
                                />
                                <label
                                  id="tool-burr"
                                  htmlFor={`burr-${tool.tool_no}`}
                                >
                                  Burr
                                </label>
                              </div>
                              <div>
                                <input
                                  type="checkbox"
                                  id={`broken-${tool.tool_no}`}
                                  checked={tool.statusOptions.broken || false}
                                  onChange={() =>
                                    handleStatusChangeToolNumber(
                                      toolIndex,
                                      "broken"
                                    )
                                  }
                                  className="form-check-input"
                                />
                                <label
                                  id="tool-broken"
                                  htmlFor={`broken-${tool.tool_no}`}
                                >
                                  Broken
                                </label>
                              </div>
                              <div>
                                <input
                                  type="checkbox"
                                  id={`cf-${tool.tool_no}`}
                                  checked={tool.statusOptions.cf || false}
                                  onChange={() =>
                                    handleStatusChangeToolNumber(
                                      toolIndex,
                                      "cf"
                                    )
                                  }
                                  className="form-check-input"
                                />
                                <label
                                  id="tool-cf"
                                  htmlFor={`cf-${tool.tool_no}`}
                                >
                                  C/F
                                </label>
                              </div>
                            </div>
                          )}
                        </div>

                        {tool.selected && (
                          <div className="specs-container mt-3">
                            {tool.specs.map((spec, specIndex) => {
                              const isHighlight =
                                spec.section_check === "QC Equipment" ||
                                spec.section_check === "QC In process" ||
                                spec.section_check === "SPC Check"; // ตรวจสอบเงื่อนไขใหม่
                              return (
                                <div
                                  key={specIndex}
                                  className={`spec-item ${isHighlight ? "highlight" : ""
                                    }`}
                                  style={{
                                    backgroundColor: isHighlight
                                      ? "#fef7b2"
                                      : "",
                                  }} // ตั้งค่า background color
                                >
                                  <p>
                                    <span className="underline">Tool :</span>{" "}
                                    {spec.tool_no}
                                    <span className="spacing"></span>
                                    <span className="underline">
                                      Part no :
                                    </span>{" "}
                                    {spec.part_no}
                                    <span className="spacing"></span>
                                    <span className="underline">
                                      Rev :
                                    </span>{" "}
                                    {spec.rev_control}
                                    <span className="spacing"></span>
                                    <span className="underline">Section :</span>
                                    {spec.section_check}
                                    <span className="spacing"></span>
                                    <br />
                                    <span className="underline">Mesering : </span>
                                    {spec.mesering_type}
                                    <span className="spacing"></span>
                                    <span style={{ color: "blue" }}>{spec.sequence_number_spec}
                                      <span className="underline"> Spec :</span>{" "}
                                      {spec.spec_tool_no}
                                    </span>
                                  </p>
                                  <div className="input-checkbox-container d-flex align-items-center">
                                    {/* Input field */}
                                    <input
                                      type="text"
                                      value={
                                        specInputs[toolIndex]?.[specIndex] || ""
                                      }
                                      onChange={(e) =>
                                        handleSpecInputChange(
                                          toolIndex,
                                          specIndex,
                                          e
                                        )
                                      }
                                      className="form-control text-primary" // Add margin-right for spacing
                                    />

                                    {/* Checkbox for Pass */}
                                    <div className="status-options mt-3">
                                      <div className="ml-5">
                                        <input
                                          type="checkbox"
                                          id={`pass-${spec.spec_tool_no}`}
                                          checked={spec.pass === "Yes"}
                                          onChange={() =>
                                            handleSpecToggle(
                                              toolIndex,
                                              specIndex,
                                              "pass"
                                            )
                                          }
                                          className="form-check-input pass-checkbox"
                                        />
                                        <label
                                          id="label-pass-reject"
                                          htmlFor={`pass-${spec.spec_tool_no}`}
                                        >
                                          Pass
                                        </label>
                                      </div>
                                    </div>

                                    {/* Checkbox for Reject */}
                                    <div className="status-options mt-3">
                                      <input
                                        type="checkbox"
                                        id={`reject-${spec.spec_tool_no}`}
                                        checked={spec.reject === "Yes"}
                                        onChange={() =>
                                          handleSpecToggle(
                                            toolIndex,
                                            specIndex,
                                            "reject"
                                          )
                                        }
                                        className="form-check-input reject-checkbox"
                                      />
                                      <label
                                        id="label-pass-reject"
                                        htmlFor={`reject-${spec.spec_tool_no}`}
                                      >
                                        Reject
                                      </label>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                        <div className="separator"></div>
                      </>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="card mt-3">
            <div className="card-body" id="bodyRoncom">
              <div className="row">
                <div className="h3 col-9 bg-info ml-2" id="condition-machine">
                  MACHINE CONDITION
                </div>
              </div>
              {/* Start Machine condition */}
              <div className="card">
                <div className="row ml-3 mt-2">
                  <div className="col-sm-2 mt-1">
                    <div className="form-group clearfix">
                      <div className="d-inline">
                        <input
                          type="checkbox"
                          className="large-checkbox1"
                          checked={selectAll}
                          onChange={handleSelectAllChange}
                        />
                        <label className="ml-1" htmlFor="checkboxPrimaryAll">
                          All
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="row ml-3 mt-2">
                  <div className="col-sm-2 mt-1">
                    <div className="form-group clearfix">
                      <div className="d-inline">
                        <input
                          type="checkbox"
                          className="large-checkbox"
                          checked={checkboxValues.oil}
                          onChange={() => handleCheckboxChangeAll("oil")}
                          id="checkboxPrimaryOil"
                        />
                        <label className="ml-1" htmlFor="checkboxPrimaryOil">
                          Oil ok
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-2 mt-1">
                    <div className="form-group clearfix">
                      <div className="d-inline">
                        <input
                          type="checkbox"
                          className="large-checkbox"
                          checked={checkboxValues.air}
                          onChange={() => handleCheckboxChangeAll("air")}
                          id="checkboxPrimaryAir"
                        />
                        <label className="ml-1" htmlFor="checkboxPrimaryAir">
                          Air ok
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-2 ml-2 mt-1">
                    <div className="form-group clearfix">
                      <div className="d-inline">
                        <input
                          type="checkbox"
                          className="large-checkbox"
                          checked={checkboxValues.pusher}
                          onChange={() => handleCheckboxChangeAll("pusher")}
                          id="checkboxPrimaryPusher"
                        />
                        <label className="" htmlFor="checkboxPrimaryPusher">
                          Pusher ok
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-3 ml-3 mt-1">
                    <div className="form-group clearfix">
                      <div className="d-inline">
                        <input
                          type="checkbox"
                          className="large-checkbox"
                          checked={checkboxValues.stopper}
                          onChange={() => handleCheckboxChangeAll("stopper")}
                          id="checkboxPrimaryStopper"
                        />
                        <label className="" htmlFor="checkboxPrimaryStopper">
                          Stopper ok
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Machine condition */}
              <div className="card">
                <div className="row mt-3">
                  <label className="ml-4 mt-3">Part set up :</label>
                  <div className="col-3">
                    <input
                      onChange={(e) =>
                        setProduct({
                          ...product,
                          part_set_up: e.target.value,
                        })
                      }
                      className="form-control"
                      id="partSetupRegister"
                    />
                  </div>
                  <div className="col-1 mt-3 fw-bold">PCS.</div>
                </div>
              </div>
              <div className="col-6">
                <label>MO No. :</label>
                <input
                  onChange={(e) =>
                    setProduct({
                      ...product,
                      mo_no: e.target.value,
                    })
                  }
                  className="form-control"
                  id="partSetupRegister"
                />
              </div>
            </div>
          </div>

          <div className="mt-4 mb-4">
            <button onSubmit={handleSaveNewAuto} className="btn btn-success">
              Send record to QC equipment
              <i
                className="fa fa-share-from-square"
                style={{ marginLeft: "10px" }}
              ></i>
            </button>
          </div>

          {/*------------------------------ Start Add Linux ------------------------------*/}
          <div className="row">
            <div className="mt-3 col-3">
              <input
                value={ip_address}
                onChange={(e) =>
                  setProduct({ ...product, ip_address: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
            <div className="mt-3 col-1">
              <input
                value={system_no}
                onChange={(e) =>
                  setProduct({ ...product, system_no: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
            <div className="mt-3 col-1">
              <input
                value={address_type}
                onChange={(e) =>
                  setProduct({ ...product, address_type: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
            <div className="mt-3 col-1">
              <input
                value={address_no}
                onChange={(e) =>
                  setProduct({ ...product, address_no: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
          </div>
          {/*------------------------------ End Add Linux ------------------------------*/}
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
              value={product.barcode}
              className="form-control text-primary"
            />
          </div>
          <div className="col-2">
            <div className="text-bold" id="box-product">
              Name
            </div>
            <input
              value={product.name}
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
          <div className="col-2">
            <div className="text-bold" id="box-product">
              Process
            </div>
            <input
              value={product.process}
              className="form-control text-primary"
            />
          </div>
          <div className="col-6">
            <div className="text-bold mt-2" id="box-product">
              MO No.
            </div>
            <input
              value={product.mo_no}
              className="form-control text-primary pr-1"
            />
          </div>
          <div className="col-12">
            <div className="text-bold mt-2" id="box">
              Change Tool case.
            </div>
            <input
              value={product.tool_change_case}
              className="form-control text-primary pr-1"
            />
          </div>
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

          <hr className="mt-3 mb-2 "></hr>
          {!product.start_time_pro_to_eqm && (
            <div className="col-12">
              <button
                type="button"
                className="btn btn-success"
                data-toggle="modal"
                data-target="#modalProductStartTimeEQM"
              >
                Start time send record to QC EQM
              </button>
            </div>
          )}
          <hr className="mt-3 mb-2 "></hr>

          <div className="col-12 mb-2">
            <button
              className="btn mt-2 col-4 btn-primary"
              // id="confirmQCbyoff"
              type="button"
              onClick={openModalContourOverTarget}
            >
              Open Spec
            </button>
            <button
              className="btn mt-2 col-2 btn-danger ml-2"
              type="button"
              onClick={closeSpec} // เมื่อกดปุ่มให้ซ่อน specData
            >
              Close
            </button>
          </div>

          <div
            style={{
              border: "5px solid rgb(0, 0, 0)",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
              backgroundColor: "rgb(249, 188, 244)",
            }}>
            {showSpec &&
              specData.map((spec, index) => {
                const isDifferentToolNo =
                  index === 0 || spec.tool_no !== specData[index - 1]?.tool_no; // เช็คว่า tool_no เปลี่ยนหรือไม่

                return (
                  <React.Fragment key={index}>
                    {isDifferentToolNo && index !== 0 && ( // เพิ่มเส้นสำหรับ Tool ใหม่
                      <div
                        style={{
                          borderTop: "5px solid black",
                          marginBottom: "10px",
                        }}
                      ></div>
                    )}

                    <div
                      className="col-12"
                      style={{
                        border: "2px solid rgb(86, 86, 86)",
                        padding: "10px",
                        marginBottom: "10px",
                        borderRadius: "5px",
                      }}
                    >
                      <div className="row">
                        <div
                          className="col-5"
                          id="tool-no-array"
                          style={{
                            backgroundColor:
                              spec.mesering_type === "Contour"
                                ? "#fff9cc" // สีเหลืองอ่อน
                                : spec.mesering_type === "Sulfcom"
                                  ? "rgb(150, 235 , 255)" // สีฟ้าอ่อน
                                  : spec.mesering_type === "Rondcom"
                                    ? "#ccffcc" // สีเขียวอ่อน
                                    : spec.mesering_type === "Iseries"
                                      ? "rgb(107, 181, 251)" // สีเขียวอ่อน
                                      : spec.section_check === "QC Equipment" ||
                                        spec.section_check === "QC In process" ||
                                        spec.section_check === "SPC Check"
                                        ? "#fef7b2"
                                        : "",
                            fontWeight: "bold",
                            padding: "10px",
                            borderRadius: "5px",
                          }}
                        >
                          <span className="underline"
                            style={{ color: "blue" }}
                          >
                            {spec.sequence_number_spec} {spec.tool_no} :
                          </span>
                          <span className="underline">
                            {spec.spec_tool_no}
                          </span>
                          <span className="spacing">
                            Rev: {spec.rev_control} , {spec.section_check}
                          </span>
                          <span className="underline">Mesering : </span>
                          {spec.mesering_type}
                          <span className="spacing"></span>
                        </div>
                        <div className="col-3">
                          <input
                            type="text"
                            value={inputValues[index] || spec.spec_tool_no_input || ""}
                            onChange={(e) => handleInputChange(e, index)}
                            className="form-control"
                          />
                        </div>
                        <div className="col-1 ml-4">
                          <input
                            className="form-check-input pass-checkbox-qcline"
                            type="checkbox"
                            checked={passChecked[index]}
                            onChange={() =>
                              handleCheckboxChangePassReject(index, "pass")
                            }
                          />
                          <span className="spacing" id="status-pass-reject">Pass</span>
                        </div>
                        <div className="col-2 ml-4">
                          <input
                            className="form-check-input reject-checkbox-qcline"
                            type="checkbox"
                            checked={rejectChecked[index]}
                            onChange={() =>
                              handleCheckboxChangePassReject(index, "reject")
                            }
                          />
                          <span className="spacing" id="status-pass-reject">Reject</span>
                        </div>
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
          </div>

          <hr className=""></hr>


          {/*---- Start Edit chart Request Morita 18/04/25 ------------------------------------------------------------------- */}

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
          <div className="col-8"></div>

          <div className="col-12 mt-2" id="tool-setter-confirm">
            <h3 className="h3">
              <b className="ml-3">Setter confirm After set

                <button
                  type="button"
                  className="btn btn-primary ml-4"
                  data-toggle="modal"
                  data-target="#modalShowAF"
                >Detail AF
                </button>
                <button
                  type="button"
                  className="btn btn-danger ml-4"
                  data-toggle="modal"
                  data-target="#modalCancelRecord"
                >Cancel Record
                </button>

              </b>
            </h3>
          </div>

          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF1 : <span className="text-danger">{product.nameafterset}</span>
            </div>
            {!product.nameafterset && (
              <input
                onChange={(e) => setNameafterset(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset"
                id="nameafterset" placeholder="Input.."
              />
            )}
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF2 : <span className="text-danger">{product.nameafterset2}</span>
            </div>
            {!product.nameafterset2 && (
              <input
                onChange={(e) => setNameafterset2(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset2"
                id="nameafterset2"
                placeholder="Input.."
              />
            )}
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF3 : <span className="text-danger">{product.nameafterset3}</span>
            </div>
            {!product.nameafterset3 && (
              <input
                onChange={(e) => setNameafterset3(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset3"
                id="nameafterset3" placeholder="Input.."
              />
            )}
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF4 : <span className="text-danger">{product.nameafterset4}</span>
            </div>
            {!product.nameafterset4 && (
              <input
                onChange={(e) => setNameafterset4(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset4"
                id="nameafterset4" placeholder="Input.."
              />
            )}
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF5 : <span className="text-danger">{product.nameafterset5}</span>
            </div>
            {!product.nameafterset5 && (
              <input
                onChange={(e) => setNameafterset5(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset5"
                id="nameafterset5" placeholder="Input.."
              />
            )}
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF6 : <span className="text-danger">{product.nameafterset6}</span>
            </div>
            {!product.nameafterset6 && (
              <input
                onChange={(e) => setNameafterset6(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset6"
                id="nameafterset6" placeholder="Input.."
              />
            )}
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold" id="tool-setter-confirm1">
              AF7 : <span className="text-danger">{product.nameafterset7}</span>
            </div>
            {!product.nameafterset7 && (
              <input
                onChange={(e) => setNameafterset7(e.target.value.toUpperCase())}
                className="form-control text-primary"
                name="nameafterset7"
                id="nameafterset7" placeholder="Input.."
              />
            )}
          </div>
          <div className="col-10"></div>

          <div className="col-sm-12 mt-1 ml-2">
            <div className="form-group clearfix" id="afterset-change-tool">

              <div className="d-inline">
                <input
                  onChange={(e) => {
                    handleAf1Change(e);
                    setProduct({ ...product, afterset: "AF1" });
                  }}
                  checked={af1Checked}
                  type="checkbox"
                  // id="checkboxPrimaryAF1"
                  name="r1"
                  className={`checkbox ${af1Checked ? "checkbox-blue" : ""}`} // เพิ่ม className
                  // disabled={getLockedStatus(1)}
                  disabled={
                    product.afterset === "AF1" ||
                    product.afterset2 === "AF2" ||
                    product.afterset3 === "AF3" ||
                    product.afterset4 === "AF4" ||
                    product.afterset5 === "AF5" ||
                    product.afterset6 === "AF6" ||
                    product.afterset7 === "AF7"
                  } // เพิ่มเงื่อนไขนี้
                />
                <label
                  className={`ml-1 ${af1Checked ? "text-blue" : ""}`}
                  htmlFor="checkboxPrimaryAF1"
                >
                  AF1
                </label>
              </div>

              {product.nameafterset?.trim() && (
                <>
                  <div className="d-inline ml-3">
                    <input
                      onChange={(e) => {
                        handleAf2Change(e);
                        setProduct({ ...product, afterset2: "AF2" });
                      }}
                      checked={af2Checked}
                      type="checkbox"
                      name="r2"
                      className={`checkbox ${af2Checked ? "checkbox-blue" : ""}`}
                      disabled={getLockedStatus(2)}
                    />
                    <label
                      className={`ml-1 ${af2Checked ? "text-blue" : ""}`}
                      htmlFor="checkboxPrimaryAF2"
                    >
                      AF2
                    </label>
                  </div>
                  <div className="d-inline ml-3">
                    <input
                      onChange={(e) => {
                        handleAf3Change(e);
                        setProduct({ ...product, afterset3: "AF3" });
                      }}
                      checked={af3Checked}
                      type="checkbox"
                      // id="checkboxPrimaryAF3"
                      name="r3"
                      className={`checkbox ${af3Checked ? "checkbox-blue" : ""}`}
                      // disabled={product.afterset !== "AF2"}
                      disabled={getLockedStatus(3)}
                    />
                    <label
                      className={`ml-1 ${af3Checked ? "text-blue" : ""}`}
                      htmlFor="checkboxPrimaryAF3"
                    >
                      AF3
                    </label>
                  </div>
                  <div className="d-inline ml-3">
                    <input
                      onChange={(e) => {
                        handleAf4Change(e);
                        setProduct({ ...product, afterset4: "AF4" });
                      }}
                      checked={af4Checked}
                      type="checkbox"
                      // id="checkboxPrimaryAF4"
                      name="r4"
                      className={`checkbox ${af4Checked ? "checkbox-blue" : ""}`}
                      disabled={getLockedStatus(4)}
                    />
                    <label
                      className={`ml-1 ${af4Checked ? "text-blue" : ""}`}
                      htmlFor="checkboxPrimaryAF4"
                    >
                      AF4
                    </label>
                  </div>
                  <div className="d-inline ml-3">
                    <input
                      onChange={(e) => {
                        handleAf5Change(e);
                        setProduct({ ...product, afterset5: "AF5" });
                      }}
                      checked={af5Checked}
                      type="checkbox"
                      // id="checkboxPrimaryAF5"
                      name="r5"
                      className={`checkbox ${af5Checked ? "checkbox-blue" : ""}`}
                      disabled={getLockedStatus(5)}
                    />
                    <label
                      className={`ml-1 ${af5Checked ? "text-blue" : ""}`}
                      htmlFor="checkboxPrimaryAF5"
                    >
                      AF5
                    </label>
                  </div>
                  <div className="d-inline ml-3">
                    <input
                      onChange={(e) => {
                        handleAf6Change(e);
                        setProduct({ ...product, afterset6: "AF6" });
                      }}
                      checked={af6Checked}
                      type="checkbox"
                      // id="checkboxPrimaryAF5"
                      name="r6"
                      className={`checkbox ${af6Checked ? "checkbox-blue" : ""}`}
                      disabled={getLockedStatus(6)}
                    />
                    <label
                      className={`ml-1 ${af6Checked ? "text-blue" : ""}`}
                      htmlFor="checkboxPrimaryAF6"
                    >
                      AF6
                    </label>
                  </div>
                  <div className="d-inline ml-3">
                    <input
                      onChange={(e) => {
                        handleAf7Change(e);
                        setProduct({ ...product, afterset7: "AF7" });
                      }}
                      checked={af7Checked}
                      type="checkbox"
                      // id="checkboxPrimaryAF5"
                      name="r7"
                      className={`checkbox ${af7Checked ? "checkbox-blue" : ""}`}
                      disabled={getLockedStatus(7)}
                    />
                    <label
                      className={`ml-1 ${af7Checked ? "text-blue" : ""}`}
                      htmlFor="checkboxPrimaryAF7"
                    >
                      AF7
                    </label>
                  </div>
                </>
              )}

              <div className="row">
                <div className="col-2">
                  <input
                    value={product.afterset}
                    className="form-control text-primary" disabled
                  />
                </div>
                <div className="col-2">
                  <input
                    value={product.afterset2}
                    className="form-control text-primary" disabled
                  />
                </div>
                <div className="col-2">
                  <input
                    value={product.afterset3}
                    className="form-control text-primary" disabled
                  />
                </div>
                <div className="col-2">
                  <input
                    value={product.afterset4}
                    className="form-control text-primary" disabled
                  />
                </div>
                <div className="col-2">
                  <input
                    value={product.afterset5}
                    className="form-control text-primary" disabled
                  />
                </div>
                <div className="col-2">
                  <input
                    value={product.afterset6}
                    className="form-control text-primary" disabled
                  />
                </div>
                <div className="col-2">
                  <input
                    value={product.afterset7}
                    className="form-control text-primary" disabled
                  />
                </div>
              </div>

              <div className="col-12 mt-3">
                {!product.nameafterset && (
                  <button
                    className="btn btn-primary"
                    type="button"
                    // onClick={handleSaveAfterSet}
                    onClick={(e) => handleSaveAfterSet(e, "AF1")}
                  >
                    AF 1
                  </button>
                )}
                {!product.nameafterset2 && (
                  <button
                    // onClick={handleSaveAfterSet_2}
                    onClick={(e) => handleSaveAfterSet_2(e, "AF2")}
                    className="btn btn-primary ml-1"
                  >
                    AF 2
                  </button>
                )}
                {!product.nameafterset3 && (
                  <button
                    // onClick={handleSaveAfterSet_3}
                    onClick={(e) => handleSaveAfterSet_3(e, "AF3")}
                    className="btn btn-primary ml-1"
                  >
                    AF 3
                  </button>
                )}
                {!product.nameafterset4 && (
                  <button
                    // onClick={handleSaveAfterSet_4}
                    onClick={(e) => handleSaveAfterSet_4(e, "AF4")}
                    className="btn btn-primary ml-1"
                  >
                    AF 4
                  </button>
                )}
                {!product.nameafterset5 && (
                  <button
                    // onClick={handleSaveAfterSet5}
                    onClick={(e) => handleSaveAfterSet_5(e, "AF5")}
                    className="btn btn-primary ml-1"
                  >
                    AF 5
                  </button>
                )}
                {!product.nameafterset6 && (
                  <button
                    // onClick={handleSaveAfterSet5}
                    onClick={(e) => handleSaveAfterSet_6(e, "AF6")}
                    className="btn btn-primary ml-1"
                  >
                    AF 6
                  </button>
                )}
                {!product.nameafterset7 && (
                  <button
                    // onClick={handleSaveAfterSet5}
                    onClick={(e) => handleSaveAfterSet_7(e, "AF7")}
                    className="btn btn-primary ml-1"
                  >
                    AF 7
                  </button>
                )}
              </div>

            </div>
          </div>
          {/*---- End Edit chart Request Morita 18/04/25 ------------------------------------------------------------------- */}

          {/* <div className="col-5 mt-1">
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
          </div> */}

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
        <div className="row border border-secondary">
          {productImages.length > 0
            ? productImages.map((item) => (
              <div className="col-12" key={item.id}>
              
               <div className="d-flex justify-content-end">
                  <button
                    className="btn mt-3 fw-bold"
                    style={{ maxWidth: "200px" }}
                  >
                    Detail Tool : {item.tool_number_reference}
                  </button>
                </div>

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

                  {/* สร้างชื่อไฟล์ใหม่ */}

                  {(() => {

                    return (
                      <>
                        <a
                          href={config.api_path + "/uploads/" + item.imageName}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-success fw-bold mt-2 mb-2 ml-2"
                        >
                          ⬇ Download File
                        </a>
                      </>
                    );
                  })()}
                </div>
                <hr></hr>

              </div>
            ))
            : ""}
        </div>
      </Modal>

      <ModalStartTime id="modalProductStartTimeEQM" title="" modalSize="modal-lg">
        <div className="col-12 mb-3" id="tool-qc-confirmTime">
          <h3 className="h3">
            <b className="ml-3">START TIME DATA TO QC EQM</b>
          </h3>
        </div>
        <div className="col-3 mt-3">
          <div className="text-bold text-center bg-secondary">Time</div>
          <input
            value={time_qc_projector_check}
            onChange={(e) => setProduct({ ...product, start_time_pro_to_eqm: e.target.value })}
            className="form-control text-center text-primary"
            name="qc_eqm_start_time"
          />
        </div>
        <div className="col-8 mt-3"></div>
        <div className="col-12">
          <button
            className="btn btn-success mb-4 mt-3 col-6"
            onClick={handleStartTimePro_to_EQM}
            type="button"
          >
            <AccessAlarmIcon className="p-2 fs-1" id="start-time-qem-modal" />
            Start Time
          </button>
        </div>
      </ModalStartTime>

      <ModalProjector id="modalCancelRecord" title="" modalSize="modal-lg">
        <div className="col-12 mt-3">
          <div className="form-group clearfix">
            <div className="d-flex flex-column">
              <div className="h1 text-center bg-danger pl-2 mb-5">
                Cancel Record
              </div>
              <div className="d-flex mt-3">
                <input
                  onChange={(e) =>
                    setProduct({ ...product, barcode: e.target.value })
                  }
                  className="col-4 form-control mr-2"
                  name="statusForReject"
                  id="statusForReject"
                  list="data155"
                  type="text"
                  placeholder="กรุณาเลือก.........."
                />
                <datalist id="data155">
                  <option>Cancel</option>
                </datalist>
                <input
                  onChange={(e) =>
                    setProduct({ ...product, remark: e.target.value })
                  }
                  name="remarkForCanael"
                  className="form-control"
                  id="remarkForCanael"
                  type="text"
                  placeholder="สาเหตุ..........."
                />
              </div>
            </div>
            <button
              onClick={handleSaveCancelRecord}
              className="col-3 btn btn-success mt-3 fw-bold"
              type="button"
            >
              <span className="h4">SAVE</span>
            </button>
          </div>
        </div>
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-danger mb-3 ml-1"
            onClick={closeModalCancelRecord}
            id="modal-close"
          >
            Close
          </button>
        </div>

      </ModalProjector>

      {/*------ Start Modal show AF ---------------------------------------------------------*/}
      <ModalProjector id="modalShowAF" title="" modalSize="modal-lg">
        <div className="col-12 mt-1">
          <div className="form-group clearfix" id="afterset-change-tool">
            <div className="d-flex flex-column">
              <div className="fw-bold">Name : A/F No. </div>

              <div className="d-flex">
                <input
                  value={product.timeafterset}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm === "Max" || product.afterset_eqm === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm === "Over target" || product.afterset_eqm === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm2 === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm2 === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm2 === "Max" || product.afterset_eqm2 === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm2 === "Over target" || product.afterset_eqm2 === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm2 === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm2 || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm2 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm2 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm3 === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm3 === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm3 === "Max" || product.afterset_eqm3 === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm3 === "Over target" || product.afterset_eqm3 === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm3 === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm3 || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm3 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm3 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm4 === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm4 === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm4 === "Max" || product.afterset_eqm4 === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm4 === "Over target" || product.afterset_eqm4 === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm4 === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm4 || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm4 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm4 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm5 === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm5 === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm5 === "Max" || product.afterset_eqm5 === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm5 === "Over target" || product.afterset_eqm5 === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm5 === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm5 || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm5 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm5 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm6 === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm6 === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm6 === "Max" || product.afterset_eqm6 === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm6 === "Over target" || product.afterset_eqm6 === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm6 === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm6 || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm6 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm6 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "9.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.5rem" }}
                  disabled
                />
                <input
                  className={`form-control text-primary fw-bold ${product.afterset_eqm7 === "OK"
                    ? "bg-success text-white"
                    : product.afterset_eqm7 === "NG(Drawing)"
                      ? "bg-danger text-white"
                      : product.afterset_eqm7 === "Max" || product.afterset_eqm7 === "Min"
                        ? "bg-warning text-dark"
                        : product.afterset_eqm7 === "Over target" || product.afterset_eqm7 === "Under target"
                          ? "bg-orange text-dark"
                          : product.afterset_eqm7 === "Request 3pcs"
                            ? "bg-yellow text-dark"
                            : ""
                    }`}
                  style={{ height: "2.5rem", width: "8.5rem" }}
                  value={product.afterset_eqm7 || ""}
                />
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "4.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm7 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "8.3rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm7 || ""}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
              </div>

            </div>
          </div>
        </div>
        <div className="d-flex justify-content-end">
          <button
            className="btn btn-danger mb-3 ml-1"
            onClick={closeModalShowAF}
            id="modal-close"
          >
            Close
          </button>
        </div>

      </ModalProjector>

      {/*------ End Modal show AF ---------------------------------------------------------*/}

    </>
  );
}

export default ToolNumberSearchTCF;