import Modal from "../components/Modal";
import ModalSelectTool from "../components/ModalSelectTool";
import React from "react";
import Swal from "sweetalert2";
import config from "../../config";
import axios from "axios";
import { format } from "date-fns";
import { useState, useEffect, useRef } from "react";
import { Link } from 'react-router-dom';
import ScreenSearchDesktopIcon from '@mui/icons-material/ScreenSearchDesktop';
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import Select from "react-select";
import "./ToolQC.css";
import ModalQCEqmAfter from "../components/ModalQCEqmAfter";
import ModalProjector from "../components/ModalProjector";
import { useNavigate } from 'react-router-dom';


function ToolNumberQCSB() {
  const [product, setProduct] = useState({});
  const [products, setProducts] = useState([]);
  // const [productImage, setProductImage] = useState({});
  // const [productImage, setProductImage] = useState(null);
  const [productImage, setProductImage] = useState([]);

  const [productImages, setProductImages] = useState([]);
  const [status, setStatus] = useState(); // Remove this line if unused, but user code might reference it. Actually, I should remove it to avoid confusion, but if other parts use it... checked, only upload use it.
  const [mesering, setMesering] = useState();
  const [afterset, setAfterset] = useState();

  const [memberName, setMemberName] = useState('');
  const [nameeqm, setNameeqm] = useState('');
  const [dateeqm, setDateeqm] = useState('');
  const [timeeqm, setTimeeqm] = useState('');

  const [name_qc_by_off, setName_qc_by_off] = useState('');
  const [date_qc_by_off, setDate_qc_by_off] = useState('');
  const [time_qc_by_off, setTime_qc_by_off] = useState('');
  const [qc_eqm_start_time, setQc_eqm_start_time] = useState();
  const [qc_eqm_afterset_end_time, setQc_eqm_afterset_end_time] = useState();

  const [contour, setContour] = useState("");
  const [sulfcom, setSulfcom] = useState("");
  const [roncom, setRoncom] = useState("");
  const [talysurf, setTalysurf] = useState("");

  const [contour_ng_target_spec, setContour_ng_target_spec] = useState("")
  const [contour_ng_drawing_spec, setContour_ng_drawing_spec] = useState("")
  const [sulfcom_ng_tool_no, setSulfcom_ng_tool_no] = useState("")
  const [sulfcom_ng_detail, setSulf_ng_detail] = useState("")
  const [roncom_ng_tool_no, setRoncom_ng_tool_no] = useState("")
  const [roncom_ng_detail, setRon_ng_detail] = useState("")
  const [talysurf_ng_tool_no, setTalysurf_ng_tool_no] = useState("")
  const [talysurf_ng_detail, setTalysurf_ng_detail] = useState("")

  // const [selectedMCType, setSelectedMCType] = useState(''); // เก็บค่าเครื่องที่เลือก


  const [barcode, setBarcode] = useState('');
  const [name, setName] = useState();
  const [shift, setShift] = useState();
  const [machine, setMachine] = useState();
  const [model, setModel] = useState();
  const [process, setProcess] = useState();
  const [nameafterset, setNameafterset] = useState();
  const [nameafterset2, setNameafterset2] = useState();
  const [nameafterset3, setNameafterset3] = useState();
  const [nameafterset4, setNameafterset4] = useState();
  const [nameafterset5, setNameafterset5] = useState();

  const [checkboxState, setCheckboxState] = useState({});

  const [currentPage, setCurrentPage] = useState(1); // State for current page
  const [itemsPerPage, setItemsPerPage] = useState(() => {
    return parseInt(localStorage.getItem('itemsPerPage')) || 20;
  });
  const [totalItems, setTotalItems] = useState(0); // State for total items
  const [totalPages, setTotalPages] = useState(1); // State for total pages

  const [passChecked, setPassChecked] = useState([]);
  const [rejectChecked, setRejectChecked] = useState([]);
  const [specData, setSpecData] = useState([]);

  const [showSpec, setShowSpec] = useState(false); // กำหนดค่าเริ่มต้นให้เป็น false
  const [isSpecOpened, setIsSpecOpened] = useState(false); // ค่าเริ่มต้นคือ false

  const [tool_number_reference, setTool_number_reference] = useState("");

  const [timeLeft, setTimeLeft] = useState(1800); // Time in seconds for countdown (30 minutes)

  const [showAftersetList, setShowAftersetList] = useState(false);

  const hiddenPasteRefs = useRef([]);

  const navigate = useNavigate(); // สร้างตัวแปร navigate

  const addImageRow = () => {
    setProductImage((prev) => [...prev, { image: null, tool_no: "", status: "" }]);
  };

  const handleStatusChange = (e, index) => {
    const newProductImage = [...productImage];
    newProductImage[index].status = e.target.value;
    setProductImage(newProductImage);
  };

  const handleOpenModalAF = (item) => {
    setProduct(item);            // ใส่ข้อมูลที่จะโชว์ใน modal
    // setIsModalOpen(true);        // เปิด modal
  };


  //* ----  Start  เพิ่ม Checkbox Spec --------------------------- */ 

  const [showSpecForToolNo, setShowSpecForToolNo] = useState({});
  const toggleSpecForToolNo = (toolNo) => {
    setShowSpecForToolNo((prev) => ({
      ...prev,
      [toolNo]: !prev[toolNo],
    }));
  };

  //* ----  End  เพิ่ม Checkbox Spec --------------------------- 

  useEffect(() => {
    fetchDataUser();
    const now = new Date();
    const formattedDate = now.toISOString().split('T')[0];
    const formattedTime = now.toTimeString().slice(0, 8);
    setDateeqm(formattedDate);
    setTimeeqm(formattedTime);

    const nowOC = new Date();
    const formattedDateQC = nowOC.toISOString().split('T')[0];
    const formattedTimeQC = nowOC.toTimeString().slice(0, 8);
    setDate_qc_by_off(formattedDateQC);
    setTime_qc_by_off(formattedTimeQC);

  }, []);

  useEffect(() => {
    const nowQCEQMTime = new Date();
    // const formattedTimeQCEQMStart = nowQCEQMTime.toTimeString().slice(0, 8);
    const formattedTimeQCEQMEnd = nowQCEQMTime.toTimeString().slice(0, 8);
    // setQc_eqm_start_time(formattedTimeQCEQMStart);
    setQc_eqm_afterset_end_time(formattedTimeQCEQMEnd);
  }, []);

  useEffect(() => {
    const nowQCEQMTime = new Date();
    // ดึงเวลาโดยใช้เวลาประจำท้องถิ่น
    const formattedTimeQCEQMStart = nowQCEQMTime.toLocaleTimeString('th-TH', {
      hour12: false, // ใช้รูปแบบเวลา 24 ชั่วโมง
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    setQc_eqm_start_time(formattedTimeQCEQMStart);
  }, []);

  useEffect(() => {
    fetchData();
  }, [currentPage, itemsPerPage]);

  useEffect(() => {
    fetchData();
  }, []);


  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formattedTime = now.toTimeString().slice(0, 8);
      setQc_eqm_afterset_end_time(formattedTime);
    };

    // อัปเดตเวลาทุก 1 วินาที
    const intervalId = setInterval(updateTime, 1000);

    // เรียกฟังก์ชันครั้งแรกเมื่อคอมโพเนนต์เรนเดอร์
    updateTime();

    // ล้าง interval เมื่อคอมโพเนนต์ถูกทำลาย
    return () => clearInterval(intervalId);
  }, []);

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


  //---- Start Contour condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  const [userSelectedContour, setUserSelectedContour] = useState(''); // สร้าง state สำหรับการเลือกของผู้ใช้

  // เมื่อผู้ใช้งานเลือกค่าใหม่ใน <select>
  const handleContourChange = (e) => {
    setProduct({ ...product, contour: e.target.value });
    setUserSelectedContour(e.target.value); // เก็บค่าที่ผู้ใช้เลือก
  };

  const [selectedTargetSpec, setSelectedTargetSpec] = useState([]);
  const [selectedDrawingSpec, setSelectedDrawingSpec] = useState([]);
  const handleCheckboxChange = (key, type) => {
    if (type === "target") {
      setSelectedTargetSpec((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    } else if (type === "drawing") {
      setSelectedDrawingSpec((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedOverTarget, setSelectedOverTarget] = useState([]);
  const handleCheckboxChangeContourOver = (key, type) => {
    if (type === "Over") {
      setSelectedOverTarget((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedUnderTarget, setSelectedUnderTarget] = useState([]);
  const handleCheckboxChangeContourUnder = (key, type) => {
    if (type === "Under") {
      setSelectedUnderTarget((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const handleOkClick = () => {
    setProduct({
      ...product,
      // ตรวจสอบ contour_ng_target_spec
      contour_ng_target_spec:
        selectedTargetSpec.length > 0
          ? selectedTargetSpec.map((key) => key.toUpperCase()).join(", ")
          : product.contour_ng_target_spec &&
            product.contour_ng_target_spec !== ""
            ? product.contour_ng_target_spec // ถ้ามีค่าเดิมในฐานข้อมูล ให้คงค่าเดิม
            : "-", // ถ้าไม่มีค่าเดิมในฐานข้อมูลและไม่มีการเลือก ให้ใส่ "-"

      // ตรวจสอบ contour_ng_drawing_spec
      contour_ng_drawing_spec:
        selectedDrawingSpec.length > 0
          ? selectedDrawingSpec.map((key) => key.toUpperCase()).join(", ")
          : product.contour_ng_drawing_spec &&
            product.contour_ng_drawing_spec !== ""
            ? product.contour_ng_drawing_spec // ถ้ามีค่าเดิมในฐานข้อมูล ให้คงค่าเดิม
            : "-", // ถ้าไม่มีค่าเดิมในฐานข้อมูลและไม่มีการเลือก ให้ใส่ "-"
    });
    closeModal2(); // ปิด Modal
  };


  const openModal2 = () => {
    const modalElement = document.getElementById("modalSelectToolNg");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };

  const closeModal2 = () => {
    const modalElement = document.getElementById("modalSelectToolNg");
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

  const handleOkClickContourOverTarget = () => {
    setProduct({
      ...product,
      contour_over_target: selectedOverTarget.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalContourOverTarget(); // ปิด Modal
  };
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


  const handleOkClickContourUnderTarget = () => {
    setProduct({
      ...product,
      contour_under_target: selectedUnderTarget.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalContourUnderTarget(); // ปิด Modal
  };
  const openModalContourUnderTarget = () => {
    const modalElement = document.getElementById("modalContourUnderTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalContourUnderTarget = () => {
    const modalElement = document.getElementById("modalContourUnderTarget");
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

  //---- End Contour condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  //---- Start Sulfcom condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  const [userSelectedSulfcom, setUserSelectedSulfcom] = useState(''); // สร้าง state สำหรับการเลือกของผู้ใช้

  // เมื่อผู้ใช้งานเลือกค่าใหม่ใน <select>
  const handleSulfcomChange = (e) => {
    setProduct({ ...product, sulfcom: e.target.value });
    setUserSelectedSulfcom(e.target.value); // เก็บค่าที่ผู้ใช้เลือก
  };

  const [selectedTargetSpecSulfcom, setSelectedTargetSpecSulfcom] = useState([]);
  const [selectedDrawingSpecSulfcom, setSelectedDrawingSpecSulfcom] = useState([]);
  const handleCheckboxChangeSulfcom = (key, type) => {
    if (type === "target") {
      setSelectedTargetSpecSulfcom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    } else if (type === "drawing") {
      setSelectedDrawingSpecSulfcom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedOverTargetSulfcom, setSelectedOverTargetSulfcom] = useState([]);
  const handleCheckboxChangeSulfcomOver = (key, type) => {
    if (type === "Over") {
      setSelectedOverTargetSulfcom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedUnderTargetSulfcom, setSelectedUnderTargetSulfcom] = useState([]);
  const handleCheckboxChangeSulfcomUnder = (key, type) => {
    if (type === "Under") {
      setSelectedUnderTargetSulfcom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const handleOkClickSulfcom = () => {
    setProduct({
      ...product,
      sulfcom_ng_target_spec:
        selectedTargetSpecSulfcom.length > 0
          ? selectedTargetSpecSulfcom.map((key) => key.toUpperCase()).join(", ")
          : product.sulfcom_ng_target_spec &&
            product.sulfcom_ng_target_spec !== ""
            ? product.sulfcom_ng_target_spec
            : "-",

      sulfcom_ng_drawing_spec:
        selectedDrawingSpecSulfcom.length > 0
          ? selectedDrawingSpecSulfcom.map((key) => key.toUpperCase()).join(", ")
          : product.sulfcom_ng_drawing_spec &&
            product.sulfcom_ng_drawing_spec !== ""
            ? product.sulfcom_ng_drawing_spec
            : "-",
    });
    closeModalSulfcom();
  };


  const openModalSulfcom = () => {
    const modalElement = document.getElementById("modalSelectToolNgSulfcom");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };

  const closeModalSulfcom = () => {
    const modalElement = document.getElementById("modalSelectToolNgSulfcom");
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

  const handleOkClickSulfcomOverTarget = () => {
    setProduct({
      ...product,
      sulfcom_over_target: selectedOverTargetSulfcom.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalSulfcomOverTarget(); // ปิด Modal
  };
  const openModalSulfcomOverTarget = () => {
    const modalElement = document.getElementById("modalSulfcomOverTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalSulfcomOverTarget = () => {
    const modalElement = document.getElementById("modalSulfcomOverTarget");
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

  const handleOkClickSulfcomUnderTarget = () => {
    setProduct({
      ...product,
      sulfcom_under_target: selectedUnderTargetSulfcom.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalSulfcomUnderTarget(); // ปิด Modal
  };
  const openModalSulfcomUnderTarget = () => {
    const modalElement = document.getElementById("modalSulfcomUnderTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalSulfcomUnderTarget = () => {
    const modalElement = document.getElementById("modalSulfcomUnderTarget");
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

  //---- End Sulfcom condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  //---- Start Rondcom condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  const [userSelectedRoncom, setUserSelectedRoncom] = useState(''); // สร้าง state สำหรับการเลือกของผู้ใช้

  // เมื่อผู้ใช้งานเลือกค่าใหม่ใน <select>
  const handleRoncomChange = (e) => {
    setProduct({ ...product, roncom: e.target.value });
    setUserSelectedRoncom(e.target.value); // เก็บค่าที่ผู้ใช้เลือก
  };

  const [selectedTargetSpecRoncom, setSelectedTargetSpecRoncom] = useState([]);
  const [selectedDrawingSpecRoncom, setSelectedDrawingSpecRoncom] = useState([]);
  const handleCheckboxChangeRoncom = (key, type) => {
    if (type === "target") {
      setSelectedTargetSpecRoncom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    } else if (type === "drawing") {
      setSelectedDrawingSpecRoncom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedOverTargetRoncom, setSelectedOverTargetRoncom] = useState([]);
  const handleCheckboxChangeRoncomOver = (key, type) => {
    if (type === "Over") {
      setSelectedOverTargetRoncom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedUnderTargetRoncom, setSelectedUnderTargetRoncom] = useState([]);
  const handleCheckboxChangeRoncomUnder = (key, type) => {
    if (type === "Under") {
      setSelectedUnderTargetRoncom((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const handleOkClickRoncom = () => {
    setProduct({
      ...product,
      roncom_ng_target_spec:
        selectedTargetSpecRoncom.length > 0
          ? selectedTargetSpecRoncom.map((key) => key.toUpperCase()).join(", ")
          : product.roncom_ng_target_spec &&
            product.roncom_ng_target_spec !== ""
            ? product.roncom_ng_target_spec // ถ้ามีค่าเดิมในฐานข้อมูล ให้คงค่าเดิม
            : "-", // ถ้าไม่มีค่าเดิมในฐานข้อมูลและไม่มีการเลือก ให้ใส่ "-"

      roncom_ng_drawing_spec:
        selectedDrawingSpecRoncom.length > 0
          ? selectedDrawingSpecRoncom.map((key) => key.toUpperCase()).join(", ")
          : product.roncom_ng_drawing_spec &&
            product.roncom_ng_drawing_spec !== ""
            ? product.roncom_ng_drawing_spec // ถ้ามีค่าเดิมในฐานข้อมูล ให้คงค่าเดิม
            : "-", // ถ้าไม่มีค่าเดิมในฐานข้อมูลและไม่มีการเลือก ให้ใส่ "-"
    });
    closeModalRoncom(); // ปิด Modal
  };


  const openModalRoncom = () => {
    const modalElement = document.getElementById("modalSelectToolNgRoncom");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };

  const closeModalRoncom = () => {
    const modalElement = document.getElementById("modalSelectToolNgRoncom");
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

  const handleOkClickRoncomOverTarget = () => {
    setProduct({
      ...product,
      roncom_over_target: selectedOverTargetRoncom.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalRoncomOverTarget(); // ปิด Modal
  };
  const openModalRoncomOverTarget = () => {
    const modalElement = document.getElementById("modalRoncomOverTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalRoncomOverTarget = () => {
    const modalElement = document.getElementById("modalRoncomOverTarget");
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

  const handleOkClickRoncomUnderTarget = () => {
    setProduct({
      ...product,
      roncom_under_target: selectedUnderTargetRoncom.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalRoncomUnderTarget(); // ปิด Modal
  };
  const openModalRoncomUnderTarget = () => {
    const modalElement = document.getElementById("modalRoncomUnderTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalRoncomUnderTarget = () => {
    const modalElement = document.getElementById("modalRoncomUnderTarget");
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

  //---- End Rondcom condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  //---- Start Sulfcom condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  const [userSelectedI_series, setUserSelectedI_series] = useState(''); // สร้าง state สำหรับการเลือกของผู้ใช้

  // เมื่อผู้ใช้งานเลือกค่าใหม่ใน <select>
  const handleI_seriesChange = (e) => {
    setProduct({ ...product, i_series: e.target.value });
    setUserSelectedI_series(e.target.value); // เก็บค่าที่ผู้ใช้เลือก
  };

  const [selectedTargetSpecI_series, setSelectedTargetSpecI_series] = useState([]);
  const [selectedDrawingSpecI_series, setSelectedDrawingSpecI_series] = useState([]);
  const handleCheckboxChangeI_series = (key, type) => {
    if (type === "target") {
      setSelectedTargetSpecI_series((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    } else if (type === "drawing") {
      setSelectedDrawingSpecI_series((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedOverTargetI_series, setSelectedOverTargetI_series] = useState([]);
  const handleCheckboxChangeI_seriesOver = (key, type) => {
    if (type === "Over") {
      setSelectedOverTargetI_series((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const [selectedUnderTargetI_series, setSelectedUnderTargetI_series] = useState([]);
  const handleCheckboxChangeI_seriesUnder = (key, type) => {
    if (type === "Under") {
      setSelectedUnderTargetI_series((prev) => {
        if (prev.includes(key)) {
          return prev.filter((item) => item !== key);
        } else {
          return [...prev, key];
        }
      });
    }
  };

  const handleOkClickI_series = () => {
    setProduct({
      ...product,
      i_series_ng_target_spec:
        selectedTargetSpecI_series.length > 0
          ? selectedTargetSpecI_series.map((key) => key.toUpperCase()).join(", ")
          : product.i_series_ng_target_spec &&
            product.i_series_ng_target_spec !== ""
            ? product.i_series_ng_target_spec // ถ้ามีค่าเดิมในฐานข้อมูล ให้คงค่าเดิม
            : "-", // ถ้าไม่มีค่าเดิมในฐานข้อมูลและไม่มีการเลือก ให้ใส่ "-"

      i_series_ng_drawing_spec:
        selectedDrawingSpecI_series.length > 0
          ? selectedDrawingSpecI_series
            .map((key) => key.toUpperCase())
            .join(", ")
          : product.i_series_ng_drawing_spec &&
            product.i_series_ng_drawing_spec !== ""
            ? product.i_series_ng_drawing_spec // ถ้ามีค่าเดิมในฐานข้อมูล ให้คงค่าเดิม
            : "-", // ถ้าไม่มีค่าเดิมในฐานข้อมูลและไม่มีการเลือก ให้ใส่ "-"
    });
    closeModalI_series(); // ปิด Modal
  };


  const openModalI_series = () => {
    const modalElement = document.getElementById("ToolNgI_series");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };

  const closeModalI_series = () => {
    const modalElement = document.getElementById("ToolNgI_series");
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

  const handleOkClickI_seriesOverTarget = () => {
    setProduct({
      ...product,
      i_series_over_target: selectedOverTargetI_series.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalI_seriesOverTarget(); // ปิด Modal
  };
  const openModalI_seriesOverTarget = () => {
    const modalElement = document.getElementById("modalI_seriesOverTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalI_seriesOverTarget = () => {
    const modalElement = document.getElementById("modalI_seriesOverTarget");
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

  const handleOkClickI_seriesUnderTarget = () => {
    setProduct({
      ...product,
      i_series_under_target: selectedUnderTargetI_series.map((key) => key.toUpperCase()).join(", "),
    });
    closeModalI_seriesUnderTarget(); // ปิด Modal
  };
  const openModalI_seriesUnderTarget = () => {
    const modalElement = document.getElementById("modalI_seriesUnderTarget");
    const modalInstance = new window.bootstrap.Modal(modalElement); // ใช้ window.bootstrap แทน
    modalInstance.show(); // เปิด Modal
  };
  const closeModalI_seriesUnderTarget = () => {
    const modalElement = document.getElementById("modalI_seriesUnderTarget");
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

  //---- End Talysurf condition OK , NG(Drawing) , Max , Min , Over target , Under target -----------

  useEffect(() => {
    // เมื่อเปิด Modal รีเซ็ต checkboxState ทั้งหมดให้เป็น false
    const initialCheckboxState = {};
    Object.keys(product).forEach((key) => {
      if (key.startsWith("t")) {
        initialCheckboxState[key] = false; // กำหนดค่าเริ่มต้นเป็น false
      }
    });
    setCheckboxState(initialCheckboxState); // ตั้งค่า state ของ checkbox ใหม่
  }, [product]);


  const fetchDataUser = async () => {
    try {
      await axios
        .get(config.api_path + "/member/info", config.headers())
        .then((res) => {
          if (res.data.message === "success") {
            setMemberName(res.data.result.name);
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

  const fetchDataSearch = async (e) => {
    try {
      if (!barcode || !barcode.trim()) {
        Swal.fire({
          title: "CONFIRM",
          text: "กรุณาใส่ Barcode เพื่อ Check",
          icon: "warning",
        });
        return;
      }

      const response = await axios.post(
        config.api_path + "/product/barcode",
        { barcode: barcode },
        config.headers()
      );

      if (response.data.results.length === 0) {
        Swal.fire({
          title: "ไม่พบข้อมูล barcode",
          text: "กรุณาตรวจสอบ Barcode อีกครั้ง",
          icon: "error",
        });
        return;
      }

      setProducts(response.data.results);
      Swal.fire({
        title: "Success",
        text: "ค้นหา Barcode ที่ต้องการสำเร็จ",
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




  const handlePaste = (e, index) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.type.startsWith("image/")) {
        const blob = item.getAsFile();

        setProductImage((prev) => {
          const copy = [...prev];
          copy[index].image = blob;
          return copy;
        });

        Swal.fire({
          title: "วางรูปภาพสำเร็จ!",
          timer: 1000,
          showConfirmButton: false,
          icon: "success",
        });

        e.preventDefault();
        break;
      }
    }
  };



  const handleToolChangeMulti = (selectedOptions, index) => {
    const values = selectedOptions.map((op) => op.value).join(", ");

    setProductImage((prev) => {
      const copy = [...prev];
      copy[index].tool_no = values;
      return copy;
    });
  };

  // เมื่อคลิกขวา ให้ focus input ซ่อน เพื่อเปิด context menu "วาง"
  const handleRightClick = (e, index) => {
    // e.preventDefault(); // ปิดเมนูบราวเซอร์
    hiddenPasteRefs.current[index]?.focus();
  };

  const removeImageRow = (index) => {
    Swal.fire({
      title: "ลบรูปนี้?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ลบ",
      cancelButtonText: "ยกเลิก",
    }).then((answer) => {
      if (answer.isConfirmed) {
        setProductImage((prev) => prev.filter((_, i) => i !== index));
        Swal.fire({
          title: "ลบรูปนี้แล้ว",
          icon: "success",
          timer: 1000
        });
      }
    });
  };

  const handleUploadAll = async () => {
    // 🔎 ตรวจสอบความครบก่อน
    if (!mesering) {
      Swal.fire({
        icon: "warning",
        title: "กรุณากรอกข้อมูลให้ครบ",
        text: "กรุณาเลือก Mesering Img ก่อนอัปโหลด",
      });
      return;
    }

    // 🔎 ตรวจสอบว่ามีรูปหรือไม่
    if (productImage.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "ยังไม่มีรูปภาพ",
        text: "กรุณาเพิ่มและวางรูปภาพก่อนอัปโหลด",
      });
      return;
    }

    // 🔎 ตรวจสอบว่ามีรูปใดไม่มีภาพหรือ tool number หรือ status
    for (let i = 0; i < productImage.length; i++) {
      const row = productImage[i];
      if (!row.image) {
        Swal.fire({
          icon: "warning",
          title: `รูปที่ ${i + 1} ยังไม่มีรูปภาพ`,
          text: "กรุณาวางรูปภาพให้ครบทุกบรรทัด",
        });
        return;
      }
      if (!row.tool_no || row.tool_no.length === 0) {
        Swal.fire({
          icon: "warning",
          title: `รูปที่ ${i + 1} ยังไม่ได้เลือก Tool Number`,
          text: "กรุณาเลือก Tool Number ให้ครบทุกบรรทัด",
        });
        return;
      }
      if (!row.status || row.status.trim() === "") {
        Swal.fire({
          icon: "warning",
          title: `รูปที่ ${i + 1} ยังไม่ได้เลือก Status Img`,
          text: "กรุณาเลือก Status Img ให้ครบทุกบรรทัด",
        });
        return;
      }
    }

    // ✅ ถ้าผ่านทุกเงื่อนไข ให้ถามยืนยัน
    Swal.fire({
      title: "Upload",
      text: "ยืนยันอัปโหลดทุกรูปหรือไม่?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "อัปโหลดเลย",
      cancelButtonText: "ยกเลิก",
    }).then(async (confirm) => {
      if (!confirm.isConfirmed) return;

      try {
        for (const row of productImage) {
          const formData = new FormData();
          formData.append("productImage", row.image);
          formData.append("tool_number_reference", row.tool_no);

          // ค่าต่าง ๆ ที่คุณส่งอยู่เดิม
          formData.append("productId", product.id);
          formData.append("status", row.status); // ✅ ใช้ status ของแต่ละแถว
          formData.append("mesering", mesering);
          formData.append("nameeqm", memberName);
          formData.append("dateeqm", dateeqm);
          formData.append("timeeqm", timeeqm);
          formData.append("barcode", product.barcode);
          formData.append("name", product.name);
          formData.append("shift", product.shift);
          formData.append("machine", product.machine);
          formData.append("model", product.model);
          formData.append("process", product.process);
          formData.append("afterset", aftersetFinal);
          formData.append("nameafterset", nameaftersetFinal);

          await axios.post(
            config.api_path + "/productImage/insert",
            formData,
            {
              headers: {
                Authorization: "Bearer " + localStorage.getItem(config.token_name),
                "Content-Type": "multipart/form-data",
              },
            }
          );
        }

        Swal.fire({
          icon: "success",
          title: "Upload ทั้งหมดสำเร็จ",
          timer: 1500,
        }).then(() => window.location.reload());
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Upload Error",
          text: err.message,
        });
      }
    });
  };



  const handleChooseProduct = (item) => {
    setProduct(item);  // กำหนดค่า product ที่เลือก
    const modalElement = document.getElementById("modalProductImage");
    const modal = new window.bootstrap.Modal(modalElement);
    modal.show(); // เปิด Modal

    fetchDataProductImage(item);
  };

  const handleChooseProductStatusPass = (item) => {
    setProduct(item);  // กำหนดค่า product ที่เลือก
    const modalElement = document.getElementById("modalStatus");
    const modal = new window.bootstrap.Modal(modalElement);
    modal.show(); // เปิด Modal

    // fetchDataProductImage(item);
  };

  const handleChooseProductStart = (item) => {
    setProduct(item);
    fetchDataProductImage(item);
  };

  const fetchDataProductImage = async (item) => {
    try {
      await axios
        .get(config.api_path + "/productImage/mesering/" + item.id, config.headers())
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

  const handleDelete = (item) => {
    Swal.fire({
      title: 'ลบข้อมูล',
      text: 'ยืนยันการลบข้อมูลออกจากระบบ',
      icon: 'question',
      showCancelButton: true,
      showConfirmButton: true
    }).then(async res => {
      if (res.isConfirmed) {
        try {
          await axios.delete(config.api_path + '/productImage/delete/' + item.id, config.headers()).then(res => {
            if (res.data.message === 'success') {
              fetchData()
              Swal.fire({
                title: 'ลบข้อมูล',
                text: 'ลบข้อมูลแล้ว',
                icon: 'success',
                timer: 2000
              })
              window.location.reload()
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
    })
  }


  const handleSaveStatus = async (e) => {
    e.preventDefault();

    // ตรวจสอบว่าผู้ใช้กดปุ่ม Open Spec หรือยัง
    if (!isSpecOpened) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากดปุ่ม Open Spec ก่อนทำการบันทึกข้อมูล",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าใน specData ไม่มี mesering_type = "Contour" อยู่เลย
    const hasContourSpec = specData.some((spec) => spec.mesering_type === "Contour");
    if (!hasContourSpec) {
      Swal.fire({
        title: "Warning",
        text: "ไม่พบ Mesering type: Contour ใน Spec ทั้งหมด กรุณาตรวจสอบก่อนบันทึก",
        icon: "warning",
      });
      return; // ❗ หยุดการทำงาน ไม่ให้บันทึกต่อ
    }


    const contourValueElement = document.getElementById("contourValue");
    const contourNgTargetElement = document.getElementById("contourNgTarget");
    const contourNgDrawingElement = document.getElementById("contourNgDrawing");
    const contourOverTargetElement = document.getElementById("contourOvertarget");
    const contourUnderTargetElement = document.getElementById("contourUndertarget");

    // ตรวจสอบว่าองค์ประกอบมีอยู่ใน DOM ก่อน
    const contourValue = contourValueElement ? contourValueElement.value : '';
    const contourNgTarget = contourNgTargetElement ? contourNgTargetElement.value : '';
    const contourNgDrawing = contourNgDrawingElement ? contourNgDrawingElement.value : '';
    const contourOverTarget = contourOverTargetElement ? contourOverTargetElement.value : '';
    const contourUnderTarget = contourUnderTargetElement ? contourUnderTargetElement.value : '';

    // Validation
    if (contourValue === 'NG(Drawing)' && (contourNgTarget === "" || contourNgDrawing === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Tool และ Detail ก่อนบันทึกเมื่อเลือก NG',
        icon: 'warning',
      });
      return;
    }
    if (contourValue === 'Over target' && (contourOverTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Over target',
        icon: 'warning',
      });
      return;
    }
    if (contourValue === 'Under target' && (contourUnderTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Under target',
        icon: 'warning',
      });
      return;
    }
    if (document.getElementById("contourValue").value === "") {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Contour',
        icon: 'warning',
      });
      return;
    }

    // ✅ ตรวจสอบว่ามี product.id หรือไม่
    if (!product.id) {
      Swal.fire({
        title: "Error",
        text: "ไม่พบ ID ของรายการ กรุณารีเฟรชหน้าก่อนบันทึก",
        icon: "error",
      });
      return;
    }

    // 🔍 ตรวจสอบว่า contourValue เป็น "OK" และมี checkbox Reject ถูกติ๊กอยู่
    if (contourValue === "OK") {
      const isRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Contour" && rejectChecked[index] === true;
      });

      if (isRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: "คุณเลือก Contour เป็น 'OK' แต่ยังมีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง",
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // 🔍 ตรวจสอบว่า contourValue เป็น "NG(Drawing)", "Max", "Min", "Over target", "Under target" แต่เลือก Pass (ไม่มี Reject)
    if (["NG(Drawing)", "Max", "Min", "Over target", "Under target"].includes(contourValue)) {
      const hasRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Contour" && rejectChecked[index] === true;
      });

      if (!hasRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: `คุณเลือก Contour เป็น '${contourValue}' แต่ยังไม่มีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง`,
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // ตรวจสอบและรีเซ็ตค่า input สำหรับ Mesering: Contour
    let hasEmptyInputForContour = false;
    // let hasInvalidMeseringType = false; // เพิ่มตัวแปรเพื่อตรวจสอบ Mesering Type

    specData.forEach((spec, index) => {
      if (
        spec.mesering_type === "Contour" &&
        (!inputValues[index] || inputValues[index].toString().trim() === "")
      ) {
        hasEmptyInputForContour = true; // เจอ input ว่าง
      }

    });
    // แสดงแจ้งเตือนถ้าพบ input ว่างสำหรับ Mesering: Contour
    if (hasEmptyInputForContour) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากรอกข้อมูลในช่อง Input สำหรับ Mesering: Contour ก่อนบันทึก",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่า Pass/Reject ยังไม่ได้เลือกครบหรือไม่
    const hasUncheckedPassOrReject = specData.some((spec, index) => {
      return spec.mesering_type === "Contour" && spec.pass !== "Yes" && spec.reject !== "Yes";
    });

    if (hasUncheckedPassOrReject) {
      Swal.fire({
        title: "Warning",
        text: "กรุณาเลือก Pass หรือ Reject ให้ครบสำหรับทุกรายการที่เป็น Contour",
        icon: "warning",
      });
      return;
    }

    try {

      const productInputSpecs = [];
      specData.forEach((spec, index) => {
        productInputSpecs.push({
          id: spec.id, // ใช้ ID เดิมของ spec สำหรับการอัปเดต
          productId: product.id,
          spec_tool_no_input: inputValues[index] || spec.spec_tool_no_input || "",
          pass: spec.pass || "",
          reject: spec.reject || "",
          mesering_type: spec.mesering_type,
        });
      });


      // ส่งข้อมูลไปยัง Backend สำหรับการอัปเดต
      await axios
        .put(
          config.api_path + "/product/updateProductInputSpecQcContour",
          productInputSpecs,
          config.headers()
        )
        .then((response) => {
          console.log("ProductInputSpecModel Updated:", response);
        })
        .catch((error) => {
          console.error("Error updating ProductInputSpecModel:", error);
          Swal.fire({
            title: 'Error',
            text: 'ไม่สามารถอัปเดตข้อมูล ProductInputSpecModel ได้',
            icon: 'error',
          });
        });


      // ✅ เตรียมข้อมูลส่งไป backend
      let updateData = {
        id: product.id,
        contour: contourValue,  // ✅ เพิ่มฟิลด์ contour ไปด้วย
        contour_ng_target_spec: contourNgTarget || null,
        contour_ng_drawing_spec: contourNgDrawing || null,
        contour_over_target: contourOverTarget || null,
        contour_under_target: contourUnderTarget || null,
      };

      console.log("🟢 Data ส่งไป backend:", updateData);

      // ✅ เรียก PUT API (ตามหลัก REST)
      const url = `${config.api_path}/product/updateDetailNg/${product.id}`;
      const res = await axios.put(url, updateData, config.headers());

      if (res.data.message === "success") {
        Swal.fire({
          title: "สำเร็จ",
          text: "บันทึกข้อมูล Contour แล้ว",
          icon: "success",
          timer: 1800,
        });
      } else {
        Swal.fire({
          title: "Error",
          text: "ไม่สามารถบันทึกข้อมูลได้",
          icon: "error",
        });
      }
    } catch (e) {
      console.error("❌ Error:", e);
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }


  };

  const handleSaveStatusSulfcom = async (e) => {
    e.preventDefault();

    // ตรวจสอบว่าผู้ใช้กดปุ่ม Open Spec หรือยัง
    if (!isSpecOpened) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากดปุ่ม Open Spec ก่อนทำการบันทึกข้อมูล",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าใน specData ไม่มี mesering_type = "Sulfcom" อยู่เลย
    const hasSulfcomSpec = specData.some((spec) => spec.mesering_type === "Sulfcom");
    if (!hasSulfcomSpec) {
      Swal.fire({
        title: "Warning",
        text: "ไม่พบ Mesering type: Sulfcom ใน Spec ทั้งหมด กรุณาตรวจสอบก่อนบันทึก",
        icon: "warning",
      });
      return; // ❗ หยุดการทำงาน ไม่ให้บันทึกต่อ
    }

    const sulfcomValueElement = document.getElementById("sulfcomValue");
    const sulfcomNgTargetElement = document.getElementById("sulfcomNgTarget");
    const sulfcomNgDrawingElement = document.getElementById("sulfcomNgDrawing");
    const sulfcomOverTargetElement = document.getElementById("sulfcomOvertarget");
    const sulfcomUnderTargetElement = document.getElementById("sulfcomUndertarget");

    // ตรวจสอบว่าองค์ประกอบมีอยู่ใน DOM ก่อน
    const sulfcomValue = sulfcomValueElement ? sulfcomValueElement.value : '';
    const sulfcomNgTarget = sulfcomNgTargetElement ? sulfcomNgTargetElement.value : '';
    const sulfcomNgDrawing = sulfcomNgDrawingElement ? sulfcomNgDrawingElement.value : '';
    const sulfcomOverTarget = sulfcomOverTargetElement ? sulfcomOverTargetElement.value : '';
    const sulfcomUnderTarget = sulfcomUnderTargetElement ? sulfcomUnderTargetElement.value : '';

    if (sulfcomValue === 'NG(Drawing)' && (sulfcomNgTarget === "" || sulfcomNgDrawing === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Tool และ Detail ก่อนบันทึกเมื่อเลือก NG',
        icon: 'warning',
      });
      return;
    }
    if (sulfcomValue === 'Over target' && (sulfcomOverTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Over target',
        icon: 'warning',
      });
      return;
    }
    if (sulfcomValue === 'Under target' && (sulfcomUnderTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Under target',
        icon: 'warning',
      });
      return;
    }
    if (document.getElementById("sulfcomValue").value === "") {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Sulfcom',
        icon: 'warning',
      });
      return;
    }

    // ✅ ตรวจสอบว่ามี product.id หรือไม่
    if (!product.id) {
      Swal.fire({
        title: "Error",
        text: "ไม่พบ ID ของรายการ กรุณารีเฟรชหน้าก่อนบันทึก",
        icon: "error",
      });
      return;
    }

    // 🔍 ตรวจสอบว่า sulfcomValue เป็น "OK" และมี checkbox Reject ถูกติ๊กอยู่
    if (sulfcomValue === "OK") {
      const isRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Sulfcom" && rejectChecked[index] === true;
      });

      if (isRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: "คุณเลือก Sulfcom เป็น 'OK' แต่ยังมีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง",
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // 🔍 ตรวจสอบว่า sulfcomValue เป็น "NG(Drawing)", "Max", "Min", "Over target", "Under target" แต่เลือก Pass (ไม่มี Reject)
    if (["NG(Drawing)", "Max", "Min", "Over target", "Under target"].includes(sulfcomValue)) {
      const hasRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Sulfcom" && rejectChecked[index] === true;
      });

      if (!hasRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: `คุณเลือก Sulfcom เป็น '${sulfcomValue}' แต่ยังไม่มีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง`,
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    let hasEmptyInputForSulfcom = false;

    specData.forEach((spec, index) => {
      if (
        spec.mesering_type === "Sulfcom" &&
        (!inputValues[index] || inputValues[index].toString().trim() === "")
      ) {
        hasEmptyInputForSulfcom = true; // เจอ input ว่าง
      }

    });

    if (hasEmptyInputForSulfcom) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากรอกข้อมูลในช่อง Input สำหรับ Mesering: Sulfcom ก่อนบันทึก",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่า Pass/Reject ยังไม่ได้เลือกครบหรือไม่
    const hasUncheckedPassOrReject = specData.some((spec, index) => {
      return spec.mesering_type === "Sulfcom" && spec.pass !== "Yes" && spec.reject !== "Yes";
    });

    if (hasUncheckedPassOrReject) {
      Swal.fire({
        title: "Warning",
        text: "กรุณาเลือก Pass หรือ Reject ให้ครบสำหรับทุกรายการที่เป็น Sulfcom",
        icon: "warning",
      });
      return;
    }

    try {
      // อัปเดต ProductInputSpecModel
      const productInputSpecs = [];
      specData.forEach((spec, index) => {
        productInputSpecs.push({
          id: spec.id, // ใช้ ID เดิมของ spec สำหรับการอัปเดต
          productId: product.id,
          spec_tool_no_input: inputValues[index] || spec.spec_tool_no_input || "",
          pass: spec.pass || "",
          reject: spec.reject || "",
          mesering_type: spec.mesering_type,
        });
      });

      // ส่งข้อมูลไปยัง Backend สำหรับการอัปเดต
      await axios
        .put(
          config.api_path + "/product/updateProductInputSpecQcSulfcom",
          productInputSpecs,
          config.headers()
        )
        .then((response) => {
          console.log("ProductInputSpecModel Updated:", response);
        })
        .catch((error) => {
          console.error("Error updating ProductInputSpecModel:", error);
          Swal.fire({
            title: 'Error',
            text: 'ไม่สามารถอัปเดตข้อมูล ProductInputSpecModel ได้',
            icon: 'error',
          });
        });

      // ✅ เตรียมข้อมูลส่งไป backend
      let updateDataSulfcom = {
        id: product.id,
        sulfcom: sulfcomValue,  // ✅ เพิ่มฟิลด์ contour ไปด้วย
        sulfcom_ng_target_spec: sulfcomNgTarget || null,
        sulfcom_ng_drawing_spec: sulfcomNgDrawing || null,
        sulfcom_over_target: sulfcomOverTarget || null,
        sulfcom_under_target: sulfcomUnderTarget || null,
      };


      console.log("🟢 Data ส่งไป backend:", updateDataSulfcom);

      // ✅ เรียก PUT API (ตามหลัก REST)
      const url = `${config.api_path}/product/updateDetailNgSulfcom/${product.id}`;
      const res = await axios.put(url, updateDataSulfcom, config.headers());

      if (res.data.message === "success") {
        Swal.fire({
          title: "สำเร็จ",
          text: "บันทึกข้อมูล Sulfcom แล้ว",
          icon: "success",
          timer: 1800,
        });
      } else {
        Swal.fire({
          title: "Error",
          text: "ไม่สามารถบันทึกข้อมูลได้",
          icon: "error",
        });
      }
    } catch (e) {
      console.error("❌ Error:", e);
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }

  };

  const handleSaveStatusRoncom = async (e) => {
    e.preventDefault();

    // ตรวจสอบว่าผู้ใช้กดปุ่ม Open Spec หรือยัง
    if (!isSpecOpened) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากดปุ่ม Open Spec ก่อนทำการบันทึกข้อมูล",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าใน specData ไม่มี mesering_type = "Rondcom" อยู่เลย
    const hasRondcomSpec = specData.some((spec) => spec.mesering_type === "Rondcom");
    if (!hasRondcomSpec) {
      Swal.fire({
        title: "Warning",
        text: "ไม่พบ Mesering type: Rondcom ใน Spec ทั้งหมด กรุณาตรวจสอบก่อนบันทึก",
        icon: "warning",
      });
      return; // ❗ หยุดการทำงาน ไม่ให้บันทึกต่อ
    }

    const roncomValueElement = document.getElementById("roncomValue");
    const roncomNgTargetElement = document.getElementById("roncomNgTarget");
    const roncomNgDrawingElement = document.getElementById("roncomNgDrawing");
    const roncomOverTargetElement = document.getElementById("roncomOvertarget");
    const roncomUnderTargetElement = document.getElementById("roncomUndertarget");

    // ตรวจสอบว่าองค์ประกอบมีอยู่ใน DOM ก่อน
    const roncomValue = roncomValueElement ? roncomValueElement.value : '';
    const roncomNgTarget = roncomNgTargetElement ? roncomNgTargetElement.value : '';
    const roncomNgDrawing = roncomNgDrawingElement ? roncomNgDrawingElement.value : '';
    const roncomOverTarget = roncomOverTargetElement ? roncomOverTargetElement.value : '';
    const roncomUnderTarget = roncomUnderTargetElement ? roncomUnderTargetElement.value : '';

    if (roncomValue === 'NG(Drawing)' && (roncomNgTarget === "" || roncomNgDrawing === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Tool และ Detail ก่อนบันทึกเมื่อเลือก NG',
        icon: 'warning',
      });
      return;
    }
    if (roncomValue === 'Over target' && (roncomOverTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Over target',
        icon: 'warning',
      });
      return;
    }
    if (roncomValue === 'Under target' && (roncomUnderTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Under target',
        icon: 'warning',
      });
      return;
    }
    if (document.getElementById("roncomValue").value === "") {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Rondcom',
        icon: 'warning',
      });
      return;
    }

    // ✅ ตรวจสอบว่ามี product.id หรือไม่
    if (!product.id) {
      Swal.fire({
        title: "Error",
        text: "ไม่พบ ID ของรายการ กรุณารีเฟรชหน้าก่อนบันทึก",
        icon: "error",
      });
      return;
    }

    // 🔍 ตรวจสอบว่า roncomValue เป็น "OK" และมี checkbox Reject ถูกติ๊กอยู่
    if (roncomValue === "OK") {
      const isRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Rondcom" && rejectChecked[index] === true;
      });

      if (isRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: "คุณเลือก Rondcom เป็น 'OK' แต่ยังมีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง",
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // 🔍 ตรวจสอบว่า roncomValue เป็น "NG(Drawing)", "Max", "Min", "Over target", "Under target" แต่เลือก Pass (ไม่มี Reject)
    if (["NG(Drawing)", "Max", "Min", "Over target", "Under target"].includes(roncomValue)) {
      const hasRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Rondcom" && rejectChecked[index] === true;
      });

      if (!hasRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: `คุณเลือก Rondcom เป็น '${roncomValue}' แต่ยังไม่มีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง`,
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // ตรวจสอบและรีเซ็ตค่า input สำหรับ Mesering: Rondcom
    let hasEmptyInputForRondcom = false;
    // let hasInvalidMeseringType = false; // เพิ่มตัวแปรเพื่อตรวจสอบ Mesering Type

    specData.forEach((spec, index) => {
      if (
        spec.mesering_type === "Rondcom" &&
        (!inputValues[index] || inputValues[index].toString().trim() === "")
      ) {
        hasEmptyInputForRondcom = true; // เจอ input ว่าง
      }
    });

    // แสดงแจ้งเตือนถ้าพบ input ว่างสำหรับ Mesering: Rondcom
    if (hasEmptyInputForRondcom) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากรอกข้อมูลในช่อง Input สำหรับ Mesering: Rondcom ก่อนบันทึก",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่า Pass/Reject ยังไม่ได้เลือกครบหรือไม่
    const hasUncheckedPassOrReject = specData.some((spec, index) => {
      return spec.mesering_type === "Rondcom" && spec.pass !== "Yes" && spec.reject !== "Yes";
    });

    if (hasUncheckedPassOrReject) {
      Swal.fire({
        title: "Warning",
        text: "กรุณาเลือก Pass หรือ Reject ให้ครบสำหรับทุกรายการที่เป็น Rondcom",
        icon: "warning",
      });
      return;
    }

    try {
      // อัปเดต ProductInputSpecModel
      const productInputSpecs = [];
      specData.forEach((spec, index) => {
        productInputSpecs.push({
          id: spec.id, // ใช้ ID เดิมของ spec สำหรับการอัปเดต
          productId: product.id,
          spec_tool_no_input: inputValues[index] || spec.spec_tool_no_input || "",
          pass: spec.pass || "",
          reject: spec.reject || "",
          mesering_type: spec.mesering_type,
        });
      });

      // ส่งข้อมูลไปยัง Backend สำหรับการอัปเดต
      await axios
        .put(
          config.api_path + "/product/updateProductInputSpecQcRoncom",
          productInputSpecs,
          config.headers()
        )
        .then((response) => {
          console.log("ProductInputSpecModel Updated:", response);
        })
        .catch((error) => {
          console.error("Error updating ProductInputSpecModel:", error);
          Swal.fire({
            title: 'Error',
            text: 'ไม่สามารถอัปเดตข้อมูล ProductInputSpecModel ได้',
            icon: 'error',
          });
        });


      // ✅ เตรียมข้อมูลส่งไป backend
      let updateDataRoncom = {
        id: product.id,
        roncom: roncomValue,  // ✅ เพิ่มฟิลด์ contour ไปด้วย
        roncom_ng_target_spec: roncomNgTarget || null,
        roncom_ng_drawing_spec: roncomNgDrawing || null,
        roncom_over_target: roncomOverTarget || null,
        roncom_under_target: roncomUnderTarget || null,
      };


      console.log("🟢 Data ส่งไป backend:", updateDataRoncom);

      // ✅ เรียก PUT API (ตามหลัก REST)
      const url = `${config.api_path}/product/updateDetailNgRoncom/${product.id}`;
      const res = await axios.put(url, updateDataRoncom, config.headers());

      if (res.data.message === "success") {
        Swal.fire({
          title: "สำเร็จ",
          text: "บันทึกข้อมูล Roncom แล้ว",
          icon: "success",
          timer: 1800,
        });
      } else {
        Swal.fire({
          title: "Error",
          text: "ไม่สามารถบันทึกข้อมูลได้",
          icon: "error",
        });
      }
    } catch (e) {
      console.error("❌ Error:", e);
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }

  };

  const handleSaveStatusI_series = async (e) => {
    e.preventDefault();

    // ตรวจสอบว่าผู้ใช้กดปุ่ม Open Spec หรือยัง
    if (!isSpecOpened) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากดปุ่ม Open Spec ก่อนทำการบันทึกข้อมูล",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าใน specData ไม่มี mesering_type = "Iseries" อยู่เลย
    const hasIseriesSpec = specData.some((spec) => spec.mesering_type === "Iseries");
    if (!hasIseriesSpec) {
      Swal.fire({
        title: "Warning",
        text: "ไม่พบ Mesering type: Iseries ใน Spec ทั้งหมด กรุณาตรวจสอบก่อนบันทึก",
        icon: "warning",
      });
      return; // ❗ หยุดการทำงาน ไม่ให้บันทึกต่อ
    }

    const i_seriesValueElement = document.getElementById("i_seriesValue");
    const i_seriesNgTargetElement = document.getElementById("i_seriesNgTarget");
    const i_seriesNgDrawingElement = document.getElementById("i_seriesNgDrawing");
    const i_seriesOverTargetElement = document.getElementById("i_seriesOvertarget");
    const i_seriesUnderTargetElement = document.getElementById("i_seriesUndertarget");

    // ตรวจสอบว่าองค์ประกอบมีอยู่ใน DOM ก่อน
    const i_seriesValue = i_seriesValueElement ? i_seriesValueElement.value : '';
    const i_seriesNgTarget = i_seriesNgTargetElement ? i_seriesNgTargetElement.value : '';
    const i_seriesNgDrawing = i_seriesNgDrawingElement ? i_seriesNgDrawingElement.value : '';
    const i_seriesOverTarget = i_seriesOverTargetElement ? i_seriesOverTargetElement.value : '';
    const i_seriesUnderTarget = i_seriesUnderTargetElement ? i_seriesUnderTargetElement.value : '';

    if (i_seriesValue === 'NG(Drawing)' && (i_seriesNgTarget === "" || i_seriesNgDrawing === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Tool และ Detail ก่อนบันทึกเมื่อเลือก NG',
        icon: 'warning',
      });
      return;
    }
    if (i_seriesValue === 'Over target' && (i_seriesOverTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Over target',
        icon: 'warning',
      });
      return;
    }
    if (i_seriesValue === 'Under target' && (i_seriesUnderTarget === "")) {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Under target',
        icon: 'warning',
      });
      return;
    }
    if (document.getElementById("i_seriesValue").value === "") {
      Swal.fire({
        title: 'Warning',
        text: 'กรุณากรอกข้อมูลในช่อง Iseries',
        icon: 'warning',
      });
      return;
    }

    // ✅ ตรวจสอบว่ามี product.id หรือไม่
    if (!product.id) {
      Swal.fire({
        title: "Error",
        text: "ไม่พบ ID ของรายการ กรุณารีเฟรชหน้าก่อนบันทึก",
        icon: "error",
      });
      return;
    }

    // 🔍 ตรวจสอบว่า i_seriesValue เป็น "OK" และมี checkbox Reject ถูกติ๊กอยู่
    if (i_seriesValue === "OK") {
      const isRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Iseries" && rejectChecked[index] === true;
      });

      if (isRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: "คุณเลือก Iseries เป็น 'OK' แต่ยังมีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง",
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // 🔍 ตรวจสอบว่า roncomValue เป็น "NG(Drawing)", "Max", "Min", "Over target", "Under target" แต่เลือก Pass (ไม่มี Reject)
    if (["NG(Drawing)", "Max", "Min", "Over target", "Under target"].includes(i_seriesValue)) {
      const hasRejectChecked = specData.some((spec, index) => {
        return spec.mesering_type === "Iseries" && rejectChecked[index] === true;
      });

      if (!hasRejectChecked) {
        Swal.fire({
          title: "แจ้งเตือน",
          text: `คุณเลือก Iseries เป็น '${i_seriesValue}' แต่ยังไม่มีช่องที่ติ๊ก Reject อยู่ กรุณาตรวจสอบอีกครั้ง`,
          icon: "warning",
        });
        return; // ❗ หยุดไม่ให้บันทึกต่อ
      }
    }

    // ตรวจสอบและรีเซ็ตค่า input สำหรับ Mesering: Contour
    let hasEmptyInputForI_series = false;
    // let hasInvalidMeseringType = false; // เพิ่มตัวแปรเพื่อตรวจสอบ Mesering Type

    specData.forEach((spec, index) => {
      if (
        spec.mesering_type === "Iseries" &&
        (!inputValues[index] || inputValues[index].toString().trim() === "")
      ) {
        hasEmptyInputForI_series = true; // เจอ input ว่าง
      }
    });

    // แสดงแจ้งเตือนถ้าพบ input ว่างสำหรับ Mesering: Iseries
    if (hasEmptyInputForI_series) {
      Swal.fire({
        title: "Warning",
        text: "กรุณากรอกข้อมูลในช่อง Input สำหรับ Mesering: Iseries ก่อนบันทึก",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่า Pass/Reject ยังไม่ได้เลือกครบหรือไม่
    const hasUncheckedPassOrReject = specData.some((spec, index) => {
      return spec.mesering_type === "Iseries" && spec.pass !== "Yes" && spec.reject !== "Yes";
    });

    if (hasUncheckedPassOrReject) {
      Swal.fire({
        title: "Warning",
        text: "กรุณาเลือก Pass หรือ Reject ให้ครบสำหรับทุกรายการที่เป็น Iseries",
        icon: "warning",
      });
      return;
    }

    try {
      // อัปเดต ProductInputSpecModel
      const productInputSpecs = [];
      specData.forEach((spec, index) => {
        productInputSpecs.push({
          id: spec.id, // ใช้ ID เดิมของ spec สำหรับการอัปเดต
          productId: product.id,
          spec_tool_no_input: inputValues[index] || spec.spec_tool_no_input || "",
          pass: spec.pass || "",
          reject: spec.reject || "",
          mesering_type: spec.mesering_type,
        });
      });


      // ส่งข้อมูลไปยัง Backend สำหรับการอัปเดต
      await axios
        .put(
          config.api_path + "/product/updateProductInputSpecI_series",
          productInputSpecs,
          config.headers()
        )
        .then((response) => {
          console.log("ProductInputSpecModel Updated:", response);
        })
        .catch((error) => {
          console.error("Error updating ProductInputSpecModel:", error);
          Swal.fire({
            title: 'Error',
            text: 'ไม่สามารถอัปเดตข้อมูล ProductInputSpecModel ได้',
            icon: 'error',
          });
        });


      // ✅ เตรียมข้อมูลส่งไป backend
      let updateDataI_series = {
        id: product.id,
        i_series: i_seriesValue,  // ✅ เพิ่มฟิลด์ contour ไปด้วย
        i_series_ng_target_spec: i_seriesNgTarget || null,
        i_seriesNgDrawing: i_seriesNgDrawing || null,
        i_series_over_target: i_seriesOverTarget || null,
        i_series_under_target: i_seriesUnderTarget || null,
      };


      console.log("🟢 Data ส่งไป backend:", updateDataI_series);

      // ✅ เรียก PUT API (ตามหลัก REST)
      const url = `${config.api_path}/product/updateDetailNgI_series/${product.id}`;
      const res = await axios.put(url, updateDataI_series, config.headers());

      if (res.data.message === "success") {
        Swal.fire({
          title: "สำเร็จ",
          text: "บันทึกข้อมูล I series แล้ว",
          icon: "success",
          timer: 1800,
        });
      } else {
        Swal.fire({
          title: "Error",
          text: "ไม่สามารถบันทึกข้อมูลได้",
          icon: "error",
        });
      }
    } catch (e) {
      console.error("❌ Error:", e);
      Swal.fire({
        title: "Error",
        text: e.message,
        icon: "error",
      });
    }


  };

  const handleSaveStatusToProduct = async (e) => {
    e.preventDefault();

    if (document.getElementById("statusForProduct").value === "") {
      Swal.fire({
        title: 'กรุณาเลือก',
        text: 'Status เพื่อแจ้ง Production',
        icon: 'warning',
      });
      return;
    }

    const startEndEQM = {
      qc_eqm_afterset_end_time: qc_eqm_afterset_end_time
    };

    // Log payload before sending
    console.log('Payload to be sent:', { ...product, ...startEndEQM });

    try {
      // Save product status to backend
      let url = config.api_path + '/product/insert';
      if (product.id !== undefined) {
        url = config.api_path + '/product/update';
      }

      const response = await axios.post(url, { ...product, ...startEndEQM }, config.headers());

      // Log response from backend
      console.log('Response from backend:', response);

      if (response.data.message === 'success') {
        Swal.fire({
          title: 'บันทึกข้อมูล',
          text: 'บันทึก Status แล้ว',
          icon: 'success',
          timer: 10000
        });

        // Send data to machine using /machine/machineRegisterIP
        const machinePayload = {
          ip_address: product.ip_address, // ใส่ค่าที่เกี่ยวข้อง
          system_no: product.system_no, // ใส่ค่าที่เกี่ยวข้อง
          address_type: product.address_type, // ใส่ค่าที่เกี่ยวข้อง
          address_no: product.address_no // ใส่ค่าที่เกี่ยวข้อง
        };

        console.log('Payload to machine:', machinePayload);

        try {
          const machineResponse = await axios.post(
            config.api_path + '/machine/machineRegisterIP',
            machinePayload,
            config.headers()
          );
          console.log('Response from machine:', machineResponse);

          if (machineResponse.status === 200) {
            Swal.fire({
              title: 'แจ้งสถานะสำเร็จ',
              text: machineResponse.data.message || 'ส่งสถานะไฟสำเร็จแล้ว',
              icon: 'success',
              timer: 10000
            });
          } else {
            Swal.fire({
              title: 'แจ้งสถานะไม่สำเร็จ',
              text: machineResponse.data.message || 'เกิดข้อผิดพลาดในการส่งสถานะไฟ',
              icon: 'warning',
              timer: 5000
            });

            // ออกจากฟังก์ชันโดยไม่กระทบ API เส้นแรก
            return;
          }
        } catch (machineError) {
          console.error('Error while sending data to machine:', machineError);

          Swal.fire({
            title: 'แจ้งสถานะไม่สำเร็จ',
            text: machineError.response?.data?.message || 'ไม่สามารถส่งสถานะไปยังเครื่องจักรได้',
            icon: 'error',
            timer: 5000
          });

          // ออกจากฟังก์ชันโดยไม่กระทบ API เส้นแรก
          return;
        }
        // Reload and fetch data if machine status is successful
        window.location.reload();
        fetchData();
      }
    } catch (e) {
      Swal.fire({
        title: 'Error',
        text: e.response?.data?.message || e.message,
        icon: 'error'
      });

      // Log any errors
      console.error('Error:', e);
    }
  };



  const handleStartTimeEQM = async (e) => {
    e.preventDefault();

    const startTimeEQM = {
      ...product,
      qc_eqm_start_time: qc_eqm_start_time,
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

  const handleItemsPerPageChange = (e) => {
    const newItemsPerPage = parseInt(e.target.value);
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
    localStorage.setItem('itemsPerPage', newItemsPerPage);
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(`${config.api_path}/product2/listMachineQCSB?page=${currentPage}&limit=${itemsPerPage}`, config.headers());
      if (response.data.message === "success") {
        setProducts(response.data.results);
        setTotalItems(response.data.totalItems);
        // setTotalPages(Math.ceil(response.data.totalItems / itemsPerPage));

        // คำนวณจำนวนหน้าทั้งหมด โดยใช้ Math.min เพื่อให้มั่นใจว่ามีหน้าทั้งหมดไม่เกินจำนวน maxRows
        setTotalPages(Math.ceil(Math.min(response.data.totalItems, 200) / itemsPerPage));
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
      });
    }
  };

  const handleSaveCancelReject = async (e) => {
    e.preventDefault();

    if (document.getElementById("statusForReject").value === "" ||
      document.getElementById("remarkForReject").value === "") {
      Swal.fire({
        title: 'กรุณากรอกข้อมูล',
        text: 'กรุณากรอกข้อมูล Reject และ Remark',
        icon: 'warning',
      });

      return;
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
            text: 'บันทึก Reject & Remark แล้ว',
            icon: 'success',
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
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const renderPageButtons = () => {
    if (totalPages <= 15) {
      return Array.from({ length: totalPages }, (_, index) => (
        <button
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          className={`btn ${currentPage === index + 1 ? 'btn-primary' : 'btn-secondary'} mx-1`}
        >
          {index + 1}
        </button>
      ));
    } else {
      return (
        <>
          <div className="Previous-Next">
            <button
              onClick={handlePreviousPage}
              className={`btn ${currentPage === 1 ? 'btn-secondary' : 'btn-primary'} mx-1`}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="mx-2">Page {currentPage} of {totalPages}</span>
            <button
              onClick={handleNextPage}
              className={`btn ${currentPage === totalPages ? 'btn-secondary' : 'btn-primary'} mx-1`}
              disabled={currentPage === totalPages}
            >
              Next ...
            </button>
          </div>
        </>
      );
    }
  };

  const [selectedMCType, setSelectedMCType] = useState(() => {
    // ดึงค่าที่บันทึกใน LocalStorage (ถ้ามี) เพื่อแสดงผลเมื่อผู้ใช้รีเฟรช
    return localStorage.getItem('selectedMCType') || '';
  });

  const [filteredProducts, setFilteredProducts] = useState([]);


  const handleMCTypeChange = (value) => {
    setSelectedMCType(value);
    localStorage.setItem("selectedMCType", value); // บันทึกค่าลงใน LocalStorage

    // เมื่อกดปุ่มแต่ละปุ่ม ให้ไปที่หน้าเฉพาะ
    if (value === "TCL") {
      navigate("/toolNumberQC");
      window.location.reload();
    } else if (value === "TCF") {
      navigate("/toolNumberQCTCF");
      window.location.reload();
    } else if (value === "TD") {
      navigate("/toolNumberQCTD");
      window.location.reload();
    } else if (value === "SB") {
      navigate("/toolNumberQCSB");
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
      setTotalItems((prev) => prev + 1);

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



  const openSpecInput = async () => {
    try {

      const response = await axios.get(
        `${config.api_path}/api/qc-line-input-latestNew/${product.id}`
      );
      const latestQcData = response.data;

      // handleOkClickContourOverTarget();
      handleUpdateClick();
      setShowSpec(true); // แสดง specData
      setIsSpecOpened(true); // ผู้ใช้กดปุ่มแล้ว
    } catch (error) {
    }
  };

  const closeSpec = () => {
    setShowSpec(false); // ซ่อน specData
  };
  const handleUpdateClick = async () => {
    try {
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

  const [inputValues, setInputValues] = useState([]);
  const handleInputChange = (e, index) => {
    const { value } = e.target;
    setInputValues((prevValues) => {
      const updatedValues = [...prevValues];
      updatedValues[index] = value || "";
      return updatedValues;
    });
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
  //     setSpecData(updatedSpecData);
  //   } else if (type === "reject") {
  //     updatedSpecData[index].reject =
  //       updatedSpecData[index].reject === "Yes" ? "No" : "Yes";
  //     updatedSpecData[index].pass = "No";
  //     setSpecData(updatedSpecData);
  //   }
  //   console.log("✅ Updated SpecData:", updatedSpecData[index]);
  // };


  const handleCheckboxChangePassReject = (index, type) => {
    let updatedSpecData = [...specData];
    let updatedPassChecked = [...passChecked];
    let updatedRejectChecked = [...rejectChecked];

    if (type === "pass") {
      const isChecked = updatedSpecData[index].pass !== "Yes";
      updatedSpecData[index].pass = isChecked ? "Yes" : "No";
      updatedSpecData[index].reject = "No";
      updatedPassChecked[index] = isChecked;
      updatedRejectChecked[index] = false;
    } else if (type === "reject") {
      const isChecked = updatedSpecData[index].reject !== "Yes";
      updatedSpecData[index].reject = isChecked ? "Yes" : "No";
      updatedSpecData[index].pass = "No";
      updatedRejectChecked[index] = isChecked;
      updatedPassChecked[index] = false;
    }

    setSpecData(updatedSpecData);
    setPassChecked(updatedPassChecked);
    setRejectChecked(updatedRejectChecked);
  };


  const sectionOptionsTool = [
    { value: "T01", label: "T01" },
    { value: "T02", label: "T02" },
    { value: "T03", label: "T03" },
    { value: "T04", label: "T04" },
    { value: "T05", label: "T05" },
    { value: "T06", label: "T06" },
    { value: "T07", label: "T07" },
    { value: "T08", label: "T08" },
    { value: "T09", label: "T09" },
    { value: "T10", label: "T10" },
    { value: "T11", label: "T11" },
    { value: "T12", label: "T12" },
    { value: "T13", label: "T13" },
    { value: "T14", label: "T14" },
    { value: "T15", label: "T15" },
    { value: "T16", label: "T16" },
    { value: "T17", label: "T17" },
    { value: "T18", label: "T18" },
    { value: "T19", label: "T19" },
    { value: "T20", label: "T20" },
    { value: "T21", label: "T21" },
    { value: "T22", label: "T22" },
    { value: "T23", label: "T23" },
    { value: "T24", label: "T24" },
    { value: "T25", label: "T25" },
    { value: "T26", label: "T26" },
    { value: "T27", label: "T27" },
    { value: "T28", label: "T28" },
    { value: "T29", label: "T29" },
    { value: "T30", label: "T30" },
    { value: "T31", label: "T31" },
    { value: "T32", label: "T32" },
    { value: "T33", label: "T33" },
    { value: "T34", label: "T34" },
    { value: "T35", label: "T35" },
    { value: "T36", label: "T36" },
    { value: "T37", label: "T37" },
    { value: "T38", label: "T38" },
    { value: "T39", label: "T39" },
    { value: "T40", label: "T40" },
    { value: "T41", label: "T41" },
    { value: "T42", label: "T42" },
  ];

  // ฟังก์ชันสำหรับการเลือกค่าใน dropdown
  // const handleSectionChangeTool = (sectionOptionsTool) => {
  //   setTool_number_reference(sectionOptionsTool ? sectionOptionsTool.value : ""); // กำหนดค่าที่เลือกใน state
  // };

  // เลือกค่าหลังสุดที่ไม่ว่างของ nameafterset
  const nameaftersetFinal =
    product.nameafterset7?.trim() ||
    product.nameafterset6?.trim() ||
    product.nameafterset5?.trim() ||
    product.nameafterset4?.trim() ||
    product.nameafterset3?.trim() ||
    product.nameafterset2?.trim() ||
    product.nameafterset?.trim() ||
    "";

  // เลือกค่าหลังสุดที่ไม่ว่างของ afterset
  const aftersetFinal =
    product.afterset7?.trim() ||
    product.afterset6?.trim() ||
    product.afterset5?.trim() ||
    product.afterset4?.trim() ||
    product.afterset3?.trim() ||
    product.afterset2?.trim() ||
    product.afterset?.trim() ||
    "";

  const handleSaveAfterSet_1_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset || !product.afterset) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 1",
        icon: "warning",
      });
      return;
    }

    if (document.getElementById("AfterSet_1").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF1",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF1 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm: memberName,
      afterset_eqm: product.afterset_eqm,
      dateafterset_eqm: dateNow,
      timeafterset_eqm: timeNow,
    };

    try {
      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM1";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF1 แล้ว",
            icon: "success",
            timer: 1000,
          });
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

  const handleSaveAfterSet_2_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset2 || !product.afterset2) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 2",
        icon: "warning",
      });
      return;
    }

    if (document.getElementById("AfterSet_2").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF2",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF2 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm2: memberName,
      afterset_eqm2: product.afterset_eqm2,
      dateafterset_eqm2: dateNow,
      timeafterset_eqm2: timeNow,
    };

    try {
      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM2";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF2 แล้ว",
            icon: "success",
            timer: 1000,
          });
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
  const handleSaveAfterSet_3_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset3 || !product.afterset3) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 3",
        icon: "warning",
      });
      return;
    }

    if (document.getElementById("AfterSet_3").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF3",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF3 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm3: memberName,
      afterset_eqm3: product.afterset_eqm3,
      dateafterset_eqm3: dateNow,
      timeafterset_eqm3: timeNow,
    };

    try {

      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM3";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF3 แล้ว",
            icon: "success",
            timer: 1000,
          });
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
  const handleSaveAfterSet_4_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset4 || !product.afterset4) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 4",
        icon: "warning",
      });
      return;
    }


    if (document.getElementById("AfterSet_4").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF4",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF4 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm4: memberName,
      afterset_eqm4: product.afterset_eqm4,
      dateafterset_eqm4: dateNow,
      timeafterset_eqm4: timeNow,
    };

    try {
      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM4";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF4 แล้ว",
            timer: 1000,
          });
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
  const handleSaveAfterSet_5_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset5 || !product.afterset5) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 5",
        icon: "warning",
      });
      return;
    }

    if (document.getElementById("AfterSet_5").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF5",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF5 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm5: memberName,
      afterset_eqm5: product.afterset_eqm5,
      dateafterset_eqm5: dateNow,
      timeafterset_eqm5: timeNow,
    };

    try {
      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM5";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF5 แล้ว",
            icon: "success",
            timer: 1000,
          });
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
  const handleSaveAfterSet_6_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset6 || !product.afterset6) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 6",
        icon: "warning",
      });
      return;
    }

    if (document.getElementById("AfterSet_6").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF6",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF6 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm6: memberName,
      afterset_eqm6: product.afterset_eqm6,
      dateafterset_eqm6: dateNow,
      timeafterset_eqm6: timeNow,
    };

    try {
      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM6";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF6 แล้ว",
            icon: "success",
            timer: 1000,
          });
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
  const handleSaveAfterSet_7_Production = async (e) => {
    e.preventDefault();

    if (!memberName) {
      Swal.fire({
        title: "ยังไม่ได้โหลดชื่อผู้ใช้",
        text: "ระบบกำลังโหลดชื่อผู้ใช้ กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
        icon: "warning",
      });
      return;
    }

    // ✅ ตรวจสอบว่าไม่มี nameafterset หรือ afterset จากฐานข้อมูล
    if (!product.nameafterset7 || !product.afterset7) {
      Swal.fire({
        title: "ไม่สามารถบันทึกได้",
        text: "ยังไม่มีข้อมูล After Set 7",
        icon: "warning",
      });
      return;
    }

    if (document.getElementById("AfterSet_7").value === "") {
      Swal.fire({
        title: "กรุณากรอกข้อมูล",
        text: "กรุณาเลือก Status AF7",
        icon: "warning",
      });
      return;
    }

    const result = await Swal.fire({
      title: "ยืนยันการบันทึก?",
      text: "คุณต้องการบันทึกสถานะ AF7 ใช่หรือไม่",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      confirmButtonColor: "#28a745", // เขียว
      cancelButtonColor: "#dc3545",  // แดง
    });

    if (!result.isConfirmed) return;

    const now = new Date();
    const dateNow = now.toISOString().split("T")[0];      // YYYY-MM-DD
    const timeNow = now.toTimeString().split(" ")[0];      // HH:mm:ss

    const updatedProduct = {
      ...product,
      nameafterset_eqm7: memberName,
      afterset_eqm7: product.afterset_eqm7,
      dateafterset_eqm7: dateNow,
      timeafterset_eqm7: timeNow,
    };

    try {
      // ✅ ต้องมี id เท่านั้นถึง update ได้
      if (!product?.id) {
        Swal.fire({
          title: "Error",
          text: "ไม่พบ product.id ไม่สามารถ Update ได้",
          icon: "error",
        });
        return;
      }

      const url = config.api_path + "/product/updateAfterEQM7";

      await axios.put(url, updatedProduct, config.headers()).then((res) => {
        if (res.data.message === "success") {
          Swal.fire({
            title: "บันทึกข้อมูล",
            text: "บันทึก Status AF7 แล้ว",
            icon: "success",
            timer: 1000,
          });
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




  return (
    <>
      <Link to="/homeQC" class="ml-3">
        <i className="text-dark nav-icon fas fa-home mt-1" id="iconM" />
      </Link>
      {/* <Link to="/qcSelectCheck">
        <DomainVerificationIcon
          className="text-dark fw-bold ml-4 mb-1"
          id="icon-mesering"
        />
      </Link> */}
      <Link to="/toolQCSearch">
        <ScreenSearchDesktopIcon
          className="text-dark fw-bold ml-4 mb-1"
          id="icon-mesering"
        />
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

      <div className="signup_container d-flex justify-content-center">
        <div className="signup_form w-50">
          <div className="card card-outline card-dark">
            <div className="card-header text-center" id="product-tool-list">
              <h3 className="h3">
                <b className="ml-3">
                  SEARCH BARCODE PRODUCTION CHANGE TOOL ( {Math.floor(timeLeft / 60)}:
                  {timeLeft % 60 < 10 ? "0" : ""}
                  {timeLeft % 60} )
                </b>
                <span className="ml-3"></span>
              </h3>
            </div>
            <div className="card-body" id="bodySurfcom">
              <form>
                <div className="row">
                  <div className="col-6">
                    <span
                      className="btn bg-secondary border border-secondary-subtle fw-bold mr-2"
                      id="spanUser"
                    >
                      Barcode
                    </span>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control mr-5"
                        placeholder="กรุณาใส่ Barcode เพื่อ Check"
                        onChange={(e) => setBarcode(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="card-footer border border-secondary-subtle mt-1">
                  <div className="col-6">
                    <button
                      type="button"
                      className="btn btn-success mr-3"
                      onClick={fetchDataSearch}
                    >
                      SEARCH BARCODE
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-2 items-per-page-container mb-3 bg-primary">
          <label htmlFor="itemsPerPage" className="form-label border-label me-2">ITEMS PER PAGE:</label>
          <select
            id="itemsPerPage"
            className="form-select w-auto"
            value={itemsPerPage}
            onChange={handleItemsPerPageChange}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
            <option value={150}>150</option>
            <option value={200}>200</option>
          </select>
        </div>
        <div className="col-3 mt-3">
          {renderPageButtons()}
        </div>
      </div>
      <table
        className="mt-3 table table-bordered table-striped"
        id="table-qc-search"
      >
        <thead className="bg-dark" id="table-qc">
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
            <th className="text-center text-white">Start</th>
            <th className="text-center text-white">Check</th>
            <th className="text-center text-white">Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.length > 0
            ? filteredProducts.map((item) => (
              <tr key={item.id}>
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
                  {item.barcode}<br />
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
                  {item.t1}-{item.t2}-{item.t3}-{item.t4}-{item.t5}-{item.t6}-
                  {item.t7}-{item.t8}-{item.t9}-{item.t10}-{item.t11}-
                  {item.t12}-{item.t13}-{item.t14}-{item.t15}-{item.t16}-
                  {item.t17}-{item.t18}-{item.t19}-{item.t20}-{item.t21}-
                  {item.t22}-{item.t23}-{item.t24}-{item.t25}-{item.t26}-
                  {item.t27}-{item.t28}-{item.t29}-{item.t30}-{item.t31}-
                  {item.t32}-{item.t33}-{item.t34}-{item.t35}-{item.t36}-
                  {item.t37}-{item.t38}-{item.t39}-{item.t40}-{item.t41}-
                  {item.t42}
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
                  {...(
                    item.afterset &&
                      item.nameafterset &&
                      !item.afterset2 &&
                      !item.nameafterset2 &&
                      !item.afterset3 &&
                      !item.nameafterset3 &&
                      !item.afterset4 &&
                      !item.nameafterset4 &&
                      !item.afterset5 &&
                      !item.nameafterset5 &&
                      !item.afterset6 &&
                      !item.nameafterset6 &&
                      !item.afterset7 &&
                      !item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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
                  {...(
                    item.afterset2 &&
                      item.nameafterset2 &&
                      !item.afterset3 &&
                      !item.nameafterset3 &&
                      !item.afterset4 &&
                      !item.nameafterset4 &&
                      !item.afterset5 &&
                      !item.nameafterset5 &&
                      !item.afterset6 &&
                      !item.nameafterset6 &&
                      !item.afterset7 &&
                      !item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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
                  {...(
                    item.afterset3 &&
                      item.nameafterset3 &&
                      !item.afterset4 &&
                      !item.nameafterset4 &&
                      !item.afterset5 &&
                      !item.nameafterset5 &&
                      !item.afterset6 &&
                      !item.nameafterset6 &&
                      !item.afterset7 &&
                      !item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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
                  {...(
                    item.afterset4 &&
                      item.nameafterset4 &&
                      !item.afterset5 &&
                      !item.nameafterset5 &&
                      !item.afterset6 &&
                      !item.nameafterset6 &&
                      !item.afterset7 &&
                      !item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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
                  {...(
                    item.afterset5 &&
                      item.nameafterset5 &&
                      !item.afterset6 &&
                      !item.nameafterset6 &&
                      !item.afterset7 &&
                      !item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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
                  {...(
                    item.afterset6 &&
                      item.nameafterset6 &&
                      !item.afterset7 &&
                      !item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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
                  {...(
                    item.afterset7 &&
                      item.nameafterset7
                      ? {
                        "data-toggle": "modal",
                        "data-target": "#modalShowAF",
                        onClick: () => handleOpenModalAF(item),
                      }
                      : {}
                  )}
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

                <td className={`${item.contour === 'OK' || item.contour === 'Ok'
                  ? 'bg-success text-center'
                  : item.contour === 'NG(Drawing)' || item.contour === 'Ng'
                    ? 'bg-danger text-center'
                    : item.contour === 'Max' || item.contour === 'Min'
                      ? 'bg-warning text-center'
                      : item.contour === 'Over target' || item.contour === 'Under target'
                        ? 'bg-orange text-center'
                        : item.contour === 'Request 3pcs'
                          ? 'bg-yellow text-danger text-center'
                          : 'text-center'
                  }`}>
                  {/* {item.contour} <br /> */}

                  {/* ✅ แสดงค่า ถ้าไม่มีข้อมูลให้แสดง N/A */}
                  {item.contour ? item.contour : 'N/A'} <br />

                  {/* เงื่อนไขสำหรับ NG(Drawing) */}
                  {item.contour === 'NG(Drawing)' && (
                    <>
                      {item.contour_ng_target_spec} <br />
                      {item.contour_ng_drawing_spec}
                    </>
                  )}

                  {/* เงื่อนไขสำหรับ Over target */}
                  {item.contour === 'Over target' && (
                    <>
                      {item.contour_over_target}
                    </>
                  )}

                  {/* เงื่อนไขสำหรับ Under target */}
                  {item.contour === 'Under target' && (
                    <>
                      {item.contour_under_target}
                    </>
                  )}
                </td>

                <td className={`${item.sulfcom === 'OK' || item.sulfcom === 'Ok'
                  ? 'bg-success text-center'
                  : item.sulfcom === 'NG(Drawing)' || item.sulfcom === 'Ng'
                    ? 'bg-danger text-center'
                    : item.sulfcom === 'Max' || item.sulfcom === 'Min'
                      ? 'bg-warning text-center'
                      : item.sulfcom === 'Over target' || item.sulfcom === 'Under target'
                        ? 'bg-orange text-center'
                        : item.sulfcom === 'Request 3pcs'
                          ? 'bg-yellow text-danger text-center'
                          : 'text-center'
                  }`}>
                  {/* {item.sulfcom} <br /> */}

                  {/* ✅ แสดงค่า ถ้าไม่มีข้อมูลให้แสดง N/A */}
                  {item.sulfcom ? item.sulfcom : 'N/A'} <br />

                  {/* เงื่อนไขสำหรับ NG(Drawing) */}
                  {item.sulfcom === 'NG(Drawing)' && (
                    <>
                      {item.sulfcom_ng_target_spec} <br />
                      {item.sulfcom_ng_drawing_spec}
                    </>
                  )}

                  {/* เงื่อนไขสำหรับ Over target */}
                  {item.sulfcom === 'Over target' && (
                    <>
                      {item.sulfcom_over_target}
                    </>
                  )}

                  {/* เงื่อนไขสำหรับ Under target */}
                  {item.sulfcom === 'Under target' && (
                    <>
                      {item.sulfcom_under_target}
                    </>
                  )}
                </td>

                <td className={`${item.roncom === 'OK' || item.roncom === 'Ok'
                  ? 'bg-success text-center'
                  : item.roncom === 'NG(Drawing)' || item.roncom === 'Ng'
                    ? 'bg-danger text-center'
                    : item.roncom === 'Max' || item.roncom === 'Min'
                      ? 'bg-warning text-center'
                      : item.roncom === 'Over target' || item.roncom === 'Under target'
                        ? 'bg-orange text-center'
                        : item.roncom === 'Request 3pcs'
                          ? 'bg-yellow text-danger text-center'
                          : 'text-center'
                  }`}>
                  {/* {item.roncom} <br /> */}

                  {/* ✅ แสดงค่า ถ้าไม่มีข้อมูลให้แสดง N/A */}
                  {item.roncom ? item.roncom : 'N/A'} <br />

                  {/* เงื่อนไขสำหรับ NG(Drawing) */}
                  {item.roncom === 'NG(Drawing)' && (
                    <>
                      {item.roncom_ng_target_spec} <br />
                      {item.roncom_ng_drawing_spec}
                    </>
                  )}

                  {/* เงื่อนไขสำหรับ Over target */}
                  {item.roncom === 'Over target' && (
                    <>
                      {item.roncom_over_target}
                    </>
                  )}

                  {/* เงื่อนไขสำหรับ Under target */}
                  {item.roncom === 'Under target' && (
                    <>
                      {item.roncom_under_target}
                    </>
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

                  {/* ✅ แสดงค่า ถ้าไม่มีข้อมูลให้แสดง N/A */}
                  {item.i_series ? item.i_series : 'N/A'} <br />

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

                <td className="text-center">
                  {item.qc_eqm_start_time ? (
                    item.qc_eqm_start_time
                  ) : (
                    <button
                      onClick={(e) => {
                        if (item.area_qc_check !== "QC Line") {
                          // เปิด Modal เฉพาะเมื่อไม่ใช่ QC Line
                          handleChooseProductStart(item);
                          // ใช้ JavaScript เพื่อเปิด Modal แทนการใช้ data-toggle
                          const modalElement = document.getElementById("modalStartTimeEQM");
                          const modalInstance = new window.bootstrap.Modal(modalElement);
                          modalInstance.show(); // เปิด Modal
                        } else {
                          e.preventDefault(); // ป้องกันการทำงานถ้าเป็น QC Line
                          console.log("QC Line selected, cannot open modal.");
                        }
                      }}
                      className="btn mr-2 mb-2"
                    >
                      <AccessAlarmIcon className="start-time-qem" />
                      Start
                    </button>
                  )}
                </td>

                <td className="text-center">
                  {item.qc_eqm_start_time ? (
                    <button
                      onClick={(e) => handleChooseProduct(item)}
                      data-toggle="modal"
                      data-target="#modalProductImage"
                      className="btn mr-2"
                      id="add-profile-qc"
                    >
                      <i className="fa fa-image mr-1"></i>
                      Check
                    </button>
                  ) : null}
                </td>
                <td className="text-center">
                  {item.qc_eqm_afterset_end_time}
                  {item.qc_eqm_start_time ? (
                    <button
                      onClick={(e) => handleChooseProductStatusPass(item)}
                      data-toggle="modal"
                      data-target="#modalStatus"
                      className="btn ml-2 bg-primary"
                    >
                      <i className="fa fa-volume-high mr-1"></i>
                      Phone
                    </button>
                  ) : null}
                </td>
              </tr>
            ))
            : ""}
        </tbody>
      </table>

      <Modal id="modalStartTimeEQM" title="" modalSize="modal-lg">
        <div className="col-12 mb-3" id="tool-qc-confirm">
          <h3 className="h3">
            <b className="ml-3">START TIME CHECK</b>
          </h3>
        </div>
        <div className="col-3 mt-3">
          <div className="text-bold text-center bg-secondary">Time</div>
          <input
            value={qc_eqm_start_time}
            onChange={(e) => setProduct({ ...product, qc_eqm_start_time: e.target.value })}
            className="form-control text-center text-primary"
            name="qc_eqm_start_time"
          />
        </div>
        <div className="col-8 mt-3"></div>
        <div className="col-12">
          <button
            className="btn btn-success mb-4 mt-3 col-6"
            onClick={handleStartTimeEQM}
            type="button"
          >
            <AccessAlarmIcon className="p-2 fs-1" id="start-time-qem-modal" />
            Start Time
          </button>
        </div>
      </Modal>

      <Modal id="modalProductImage" title="" modalSize="modal-dialog-custom-xlll">
        <div className="col-12 mb-3" id="tool-production-list">
          <h3 className="h3">
            <b className="ml-3">Change tool production list</b>
          </h3>
        </div>
        <div className="row">
          <div className="col-2">
            <div className="text-bold pl-2" id="box-product">
              Barcode
            </div>
            <input
              onChange={(e) => setBarcode(e.target.value)}
              value={product.barcode}
              className="form-control text-primary"
            />
          </div>
          <div className="col-2">
            <div className="text-bold pl-2" id="box-product">
              Name
            </div>
            <input
              onChange={(e) => setName(e.target.value)}
              value={product.name}
              className="form-control text-primary"
            />
          </div>
          <div className="col-2">
            <div className="text-bold pl-2" id="box-product">
              Machine
            </div>

            <input
              onChange={(e) => setMachine(e.target.value)}
              value={product.machine}
              className="form-control text-primary"
            />
          </div>
          <div className="col-4">
            <div className="text-bold pl-2" id="box-product">
              Model
            </div>
            <input
              onChange={(e) => setModel(e.target.value)}
              value={product.model}
              className="form-control text-primary"
            />
          </div>
          <div className="col-2">
            <div className="text-bold pl-2" id="box-product">
              Process
            </div>
            <input
              onChange={(e) => setProcess(e.target.value)}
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
          <hr className="mt-3 mb-1">
          </hr>
          {/* Start Machine condition*/}
          <div className="row">
            <div className="h4 fw-bold col-12 ml-1 mt-2" id="tool-production-Afterset-qc">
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
              <div className="text-bold text-white mt-4">
                ---------
              </div>
              <div className="text-bold mt-1">
                PCS.
              </div>
            </div>
          </div>
          <hr></hr>
          <div className="col-12 mb-1" id="tool-production-Afterset-qc">
            <h3 className="h3">
              <b className="ml-3">Production After set
                <button
                  type="button"
                  className="col-5 btn btn-danger ml-5 fw-bold"
                  data-toggle="modal"
                  data-target="#modalCancelRecord"
                >
                  Cancel Record
                </button>
              </b>
            </h3>
          </div>

          <div className="col-12">
            <div className="form-group clearfix" id="afterset-change-tool">
              <div className="d-flex flex-column">
                <div
                  className="fw-bold mb-2"
                  style={{ cursor: "pointer", color: "rgb(13, 0, 250)", fontSize: "1.3rem" }}
                  onClick={() => setShowAftersetList(prev => !prev)}
                >
                  Status : AF
                </div>
                {showAftersetList && (
                  <>

                    <div className="d-flex">
                      <input
                        value={product.timeafterset}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>

                    <div className="d-flex mt-1">
                      <input
                        value={product.timeafterset2}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset2}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset2}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm2 || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm2 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm2 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>

                    <div className="d-flex mt-1">
                      <input
                        value={product.timeafterset3}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset3}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset3}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm3 || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm3 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm3 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>

                    <div className="d-flex mt-1">
                      <input
                        value={product.timeafterset4}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset4}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset4}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm4 || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm4 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm4 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>

                    <div className="d-flex mt-1">
                      <input
                        value={product.timeafterset5}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset5}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset5}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm5 || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm5 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm5 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>
                    <div className="d-flex mt-1">
                      <input
                        value={product.timeafterset6}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset6}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset6}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm6 || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm6 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm6 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>
                    <div className="d-flex mt-1">
                      <input
                        value={product.timeafterset7}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset7}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "9.0rem" }}
                        disabled
                      />
                      <input
                        value={product.afterset7}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.5rem" }}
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
                        style={{ height: "2.0rem", width: "8.5rem" }}
                        value={product.afterset_eqm7 || ""}
                      />
                      <input
                        value="QC"
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "4.0rem" }}
                        disabled
                      />
                      <input
                        value={product.nameafterset_eqm7 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "8.3rem" }}
                        disabled
                      />
                      <input
                        value={product.timeafterset_eqm7 || ""}
                        className="form-control text-primary fw-bold"
                        style={{ height: "2.0rem", width: "5.5rem" }}
                        disabled
                      />
                    </div>

                  </>
                )}
              </div>
            </div>
          </div>


          <hr className="mt-1 mb-1">
          </hr>
          <div className="col-12 mb-2">
            <button
              className="btn mt-2 col-4 btn-primary"
              type="button"
              onClick={openSpecInput}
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

          {/* ----  Start  เพิ่ม Checkbox Spec --------------------------- */}
          <div
            style={{
              border: "5px solid rgb(0, 0, 0)",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
              backgroundColor: "rgb(249, 188, 244)",
            }}
          >
            {showSpec &&
              specData.map((spec, index) => {
                // เช็คว่าเป็น Tool No ใหม่หรือไม่ (เทียบกับแถวก่อนหน้า)
                const isDifferentToolNo =
                  index === 0 || spec.tool_no !== specData[index - 1]?.tool_no;
                // อ่านสถานะการแสดงของ Tool No ปัจจุบันจาก state
                const showThisTool = showSpecForToolNo[spec.tool_no] || false;

                return (
                  <React.Fragment key={index}>
                    {/* ถ้าเจอ Tool No ใหม่ ให้แสดง checkbox toggle */}
                    {isDifferentToolNo && (
                      <div
                        style={{
                          marginBottom: "10px",
                          backgroundColor: "#eee",
                          padding: "5px",
                          borderRadius: "5px",
                        }}
                      >
                        <label>
                          <input
                            type="checkbox"
                            checked={showThisTool}
                            onChange={() => toggleSpecForToolNo(spec.tool_no)}
                          />{" "}
                          แสดงข้อมูลของ Tool No: {spec.tool_no}
                        </label>
                      </div>
                    )}

                    {/* ถ้าเป็น Tool No ใหม่ (และไม่ใช่แถวแรก) ให้เพิ่มเส้นแบ่ง */}
                    {isDifferentToolNo && index !== 0 && (
                      <div
                        style={{
                          borderTop: "1px solid rgb(221, 221, 221)",
                          // marginBottom: "10px",
                        }}
                      >
                      </div>
                    )}

                    {/* แสดงรายละเอียดเฉพาะเมื่อ Tool No นี้ถูกเปิด (true) */}
                    {showThisTool && (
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
                            <span className="underline" style={{ color: "blue" }}>
                              {spec.sequence_number_spec} {spec.tool_no} :
                            </span>{" "}
                            <span className="underline">{spec.spec_tool_no}</span>{" "}
                            <span className="spacing">
                              Rev: {spec.rev_control} , {spec.section_check}
                            </span>{" "}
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
                              // checked={spec.pass === "Yes"}
                              onChange={() => handleCheckboxChangePassReject(index, "pass")}
                            />
                            <span className="spacing" id="status-pass-reject">Pass</span>
                          </div>
                          <div className="col-2 ml-4">
                            <input
                              className="form-check-input reject-checkbox-qcline"
                              type="checkbox"
                              checked={rejectChecked[index]}
                              // checked={spec.reject === "Yes"}
                              onChange={() => handleCheckboxChangePassReject(index, "reject")}
                            />
                            <span className="spacing" id="status-pass-reject">Reject</span>
                          </div>
                        </div>
                      </div>
                    )}

                  </React.Fragment>
                );
              })}

          </div>

          {/* ----  End  เพิ่ม Checkbox Spec --------------------------- */}



          <hr className="mt-1 mb-1"></hr>
          <hr></hr>
          <div className="col-2 mt-2">
            <div className="text-bold text-center bg-secondary">User EQM</div>
            <input
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              className="form-control text-center text-primary"
              name="nameeqm"
            />
          </div>

          <div className="col-2 mt-2">
            <div className="text-bold text-center bg-secondary">Date</div>
            <input
              value={dateeqm}
              onChange={(e) => setDateeqm(e.target.value)}
              className="form-control text-center text-primary"
              name="dateeqm"
            />
          </div>

          <div className="col-2 mt-2">
            <div className="text-bold text-center bg-secondary">Time</div>
            <input
              value={timeeqm}
              onChange={(e) => setTimeeqm(e.target.value)}
              className="form-control text-center text-primary"
              name="timeeqm"
            />
          </div>

          <div className="col-12 mt-2 mb-3" id="tool-qc-confirm">
            <h3 className="h3">
              <b className="ml-3">QC Equipment confirm</b>
            </h3>
          </div>

          <div className="col-2">
            <input
              value={product.contour}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-2 ">
            <input
              value={product.sulfcom}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-2 ">
            <input
              value={product.roncom}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-2">
            <input
              value={product.i_series}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-4"></div>

          {/*---------- Start Contour condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}

          <div className="col-2">
            <div className="text-bold text-center" id="box-1">
              Contour
            </div>

            {/* Select สำหรับให้ผู้ใช้งานเลือกค่า */}
            <select
              onChange={handleContourChange} // เรียกใช้ฟังก์ชันเมื่อมีการเลือกค่า
              value={userSelectedContour || product.contour} // แสดงค่าที่เลือกใหม่หรือค่าเดิมจากฐานข้อมูล
              id="contourValue"
              className="form-control"
            >
              <option value="">Select...</option>
              <option value="OK">OK</option>
              <option value="NG(Drawing)">NG(Drawing)</option>
              <option value="Max">Max</option>
              <option value="Min">Min</option>
              <option value="Over target">Over target</option>
              <option value="Under target">Under target</option>
              <option value="Request 3pcs">Request 3pcs</option>
            </select>

            {/* ถ้ามีค่า contour จากการเลือกใหม่หรือฐานข้อมูล, ให้แสดงผล */}
            {userSelectedContour || product.contour ? (
              <>
                {userSelectedContour === "NG(Drawing)" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModal2}>
                      Select tool
                    </button>
                    <input
                      id="contourNgTarget"
                      value={product.contour_ng_target_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, contour_ng_target_spec: e.target.value.toUpperCase() })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                    <input
                      id="contourNgDrawing"
                      value={product.contour_ng_drawing_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, contour_ng_drawing_spec: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Detail......."
                    />
                  </>
                )}

                {userSelectedContour === "Over target" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalContourOverTarget}>
                      Over target
                    </button>
                    <input
                      id="contourOvertarget"
                      value={product.contour_over_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, contour_over_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {userSelectedContour === "Under target" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalContourUnderTarget}>
                      Under target
                    </button>
                    <input
                      id="contourUndertarget"
                      value={product.contour_under_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, contour_under_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {/* ปุ่ม Save จะแสดงเฉพาะเมื่อผู้ใช้งานเลือกค่าใหม่จาก <select> */}
                {userSelectedContour && (
                  <button className="btn btn-success mt-4"
                    onClick={handleSaveStatus}
                    type="button">
                    Save Contour
                  </button>
                )}
              </>
            ) : null} {/* ถ้าไม่มีการเลือกค่า ให้ซ่อนปุ่ม */}

          </div>

          {/*---------- End Contour condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}

          {/*---------- Start Sulfcom condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}

          <div className="col-2">
            <div className="text-bold text-center" id="box-1">
              Sulfcom
            </div>

            {/* Select สำหรับให้ผู้ใช้งานเลือกค่า */}
            <select
              onChange={handleSulfcomChange} // เรียกใช้ฟังก์ชันเมื่อมีการเลือกค่า
              value={userSelectedSulfcom || product.sulfcom} // แสดงค่าที่เลือกใหม่หรือค่าเดิมจากฐานข้อมูล
              id="sulfcomValue"
              className="form-control"
            >
              <option value="">Select...</option>
              <option value="OK">OK</option>
              <option value="NG(Drawing)">NG(Drawing)</option>
              <option value="Max">Max</option>
              <option value="Min">Min</option>
              <option value="Over target">Over target</option>
              <option value="Under target">Under target</option>
              <option value="Request 3pcs">Request 3pcs</option>

            </select>

            {/* ถ้ามีค่า sulfcom จากการเลือกใหม่หรือฐานข้อมูล, ให้แสดงผล */}
            {userSelectedSulfcom || product.sulfcom ? (
              <>
                {userSelectedSulfcom === "NG(Drawing)" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalSulfcom}>
                      Select tool
                    </button>
                    <input
                      id="sulfcomNgTarget"
                      value={product.sulfcom_ng_target_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, sulfcom_ng_target_spec: e.target.value.toUpperCase() })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                    <input
                      id="sulfcomNgDrawing"
                      value={product.sulfcom_ng_drawing_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, sulfcom_ng_drawing_spec: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Detail......."
                    />
                  </>
                )}

                {userSelectedSulfcom === "Over target" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalSulfcomOverTarget}>
                      Over target
                    </button>
                    <input
                      id="sulfcomOvertarget"
                      value={product.sulfcom_over_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, sulfcom_over_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {userSelectedSulfcom === "Under target" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalSulfcomUnderTarget}>
                      Under target
                    </button>
                    <input
                      id="sulfcomUndertarget"
                      value={product.sulfcom_under_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, sulfcom_under_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {/* ปุ่ม Save จะแสดงเฉพาะเมื่อผู้ใช้งานเลือกค่าใหม่จาก <select> */}
                {userSelectedSulfcom && (
                  <button className="btn btn-success mt-4"
                    onClick={handleSaveStatusSulfcom}
                    type="button">
                    Save Sulfcom
                  </button>
                )}
              </>
            ) : null} {/* ถ้าไม่มีการเลือกค่า ให้ซ่อนปุ่ม */}

          </div>

          {/*---------- End Sulfcom condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}


          {/*---------- Start Roncom condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}

          <div className="col-2">
            <div className="text-bold text-center" id="box-1">
              Rondcom
            </div>

            {/* Select สำหรับให้ผู้ใช้งานเลือกค่า */}
            <select
              onChange={handleRoncomChange} // เรียกใช้ฟังก์ชันเมื่อมีการเลือกค่า
              value={userSelectedRoncom || product.roncom} // แสดงค่าที่เลือกใหม่หรือค่าเดิมจากฐานข้อมูล
              id="roncomValue"
              className="form-control"
            >
              <option value="">Select...</option>
              <option value="OK">OK</option>
              <option value="NG(Drawing)">NG(Drawing)</option>
              <option value="Max">Max</option>
              <option value="Min">Min</option>
              <option value="Over target">Over target</option>
              <option value="Under target">Under target</option>
              <option value="Request 3pcs">Request 3pcs</option>
            </select>

            {/* ถ้ามีค่า roncom จากการเลือกใหม่หรือฐานข้อมูล, ให้แสดงผล */}
            {userSelectedRoncom || product.roncom ? (
              <>
                {userSelectedRoncom === "NG(Drawing)" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalRoncom}>
                      Select tool
                    </button>
                    <input
                      id="roncomNgTarget"
                      value={product.roncom_ng_target_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, roncom_ng_target_spec: e.target.value.toUpperCase() })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                    <input
                      id="roncomNgDrawing"
                      value={product.roncom_ng_drawing_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, roncom_ng_drawing_spec: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Detail......."
                    />
                  </>
                )}

                {userSelectedRoncom === "Over target" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalRoncomOverTarget}>
                      Over target
                    </button>
                    <input
                      id="roncomOvertarget"
                      value={product.roncom_over_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, roncom_over_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {userSelectedRoncom === "Under target" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalRoncomUnderTarget}>
                      Under target
                    </button>
                    <input
                      id="roncomUndertarget"
                      value={product.roncom_under_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, roncom_under_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {/* ปุ่ม Save จะแสดงเฉพาะเมื่อผู้ใช้งานเลือกค่าใหม่จาก <select> */}
                {userSelectedRoncom && (
                  <button className="btn btn-success mt-4"
                    onClick={handleSaveStatusRoncom}
                    type="button">
                    Save Rondcom
                  </button>
                )}
              </>
            ) : null} {/* ถ้าไม่มีการเลือกค่า ให้ซ่อนปุ่ม */}

          </div>

          {/*---------- End Rondcom condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}


          {/*---------- Start Talysurf condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}

          <div className="col-2">
            <div className="text-bold text-center" id="box-1">
              Iseries
            </div>

            {/* Select สำหรับให้ผู้ใช้งานเลือกค่า */}
            <select
              onChange={handleI_seriesChange} // เรียกใช้ฟังก์ชันเมื่อมีการเลือกค่า
              value={userSelectedI_series || product.i_series} // แสดงค่าที่เลือกใหม่หรือค่าเดิมจากฐานข้อมูล
              id="i_seriesValue"
              className="form-control"
            >
              <option value="">Select...</option>
              <option value="OK">OK</option>
              <option value="NG(Drawing)">NG(Drawing)</option>
              <option value="Max">Max</option>
              <option value="Min">Min</option>
              <option value="Over target">Over target</option>
              <option value="Under target">Under target</option>
              <option value="Request 3pcs">Request 3pcs</option>
            </select>

            {/* ถ้ามีค่า roncom จากการเลือกใหม่หรือฐานข้อมูล, ให้แสดงผล */}
            {userSelectedI_series || product.i_series ? (
              <>
                {userSelectedI_series === "NG(Drawing)" && (
                  <>
                    <button className="btn btn-primary mt-2" onClick={openModalI_series}>
                      Select tool
                    </button>
                    <input
                      id="i_seriesNgTarget"
                      value={product.i_series_ng_target_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, i_series_ng_target_spec: e.target.value.toUpperCase() })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                    <input
                      id="i_seriesNgDrawing"
                      value={product.i_series_ng_drawing_spec || ''}
                      onChange={(e) =>
                        setProduct({ ...product, i_series_ng_drawing_spec: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Detail......."
                    />
                  </>
                )}

                {userSelectedI_series === "Over target" && (
                  <>
                    <button className="btn btn-primary mt-2"
                      onClick={openModalI_seriesOverTarget}
                    >
                      Over target
                    </button>
                    <input
                      id="i_seriesOvertarget"
                      value={product.i_series_over_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, i_series_over_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {userSelectedI_series === "Under target" && (
                  <>
                    <button className="btn btn-primary mt-2"
                      onClick={openModalI_seriesUnderTarget}
                    >
                      Under target
                    </button>
                    <input
                      id="i_seriesUndertarget"
                      value={product.i_series_under_target || ''}
                      onChange={(e) =>
                        setProduct({ ...product, i_series_under_target: e.target.value })
                      }
                      type="text"
                      className="form-control mt-2"
                      placeholder="Tool......."
                    />
                  </>
                )}

                {/* ปุ่ม Save จะแสดงเฉพาะเมื่อผู้ใช้งานเลือกค่าใหม่จาก <select> */}
                {userSelectedI_series && (
                  <button className="btn btn-success mt-4"
                    onClick={handleSaveStatusI_series}
                    type="button">
                    Save Iseries
                  </button>
                )}
              </>
            ) : null} {/* ถ้าไม่มีการเลือกค่า ให้ซ่อนปุ่ม */}

          </div>

          {/*---------- End Talysurf condition OK , NG(Drawing) , Max , Min , Over target , Under target--------------*/}


          <div className="col-4"></div>
          <hr className="mt-2 mb-1"></hr>

          <div className="row">
            <div className="col-4 mt-3">
              <div className="text-bold pl-2" id="box-1">
                Mesering Img
              </div>
              <input
                onChange={(e) => setMesering(e.target.value)}
                list="data4"
                type="text"
                className="form-control"
                placeholder="select..."
              />
              <datalist id="data4">
                <option>Contour</option>
                <option>Sulfcom</option>
                <option>Rondcom</option>
                <option>Iseries</option>
              </datalist>
            </div>



            {productImage.map((row, index) => (
              <div key={index} className="border border-secondary p-3 mt-3 rounded"
                style={{
                  border: "2px dashed #828282ff",
                }}
              >

                {/* ปุ่มลบบรรทัด */}
                <div style={{ textAlign: "right" }}>
                  <button
                    className="btn btn-danger"
                    onClick={() => removeImageRow(index)}
                  >
                    ลบรูปนี้
                  </button>
                </div>

                <div className="fw-bold text-primary">รูปที่ {index + 1}</div>
                {/* เลือก Tool Number */}
                <Select
                  className="col-8 mt-2"
                  options={sectionOptionsTool}
                  isMulti
                  value={
                    row.tool_no
                      ? row.tool_no.split(",").map((val) => ({
                        value: val.trim(),
                        label: val.trim(),
                      }))
                      : []
                  }
                  onChange={(selectedOptions) =>
                    handleToolChangeMulti(selectedOptions, index)
                  }
                  placeholder="Tool no..."
                />

                <div className="text-bold text-primary mt-2" id="box-1">
                  Status Img
                </div>

                 <select
                  onChange={(e) => handleStatusChange(e, index)}
                  value={row.status || ""}
                  className="form-control"
                >
                  <option value="">Select...</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>

                {/* พื้นที่วางรูป */}
                <div
                  className="mt-2 p-3"
                  onPaste={(e) => handlePaste(e, index)}
                  onContextMenu={(e) => handleRightClick(e, index)}
                  style={{
                    border: "2px dashed #828282ff",
                    background: "#fffef3",
                    textAlign: "center",
                    borderRadius: "8px",
                    cursor: "pointer",
                    position: "relative",
                  }}
                >
                  {!row.image && (
                    <p style={{ color: "#777" }}>
                      กด <b>Ctrl+V</b> เพื่อวางรูป หรือ คลิกขวา → วาง
                    </p>
                  )}

                  {row.image && (
                    <img
                      src={URL.createObjectURL(row.image)}
                      alt="preview"
                      width="100"
                      className="mt-2 border"
                    />
                  )}

                  <input
                    ref={(el) => (hiddenPasteRefs.current[index] = el)}
                    type="text"
                    onPaste={(e) => handlePaste(e, index)}
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      opacity: 0,
                      width: "100%",
                      height: "100%",
                      //zIndex: 0,
                      pointerEvents: "auto",    // ⭐ อันนี้คือตัวทำให้คลิกขวาวางได้
                    }}
                  />

                </div>
                
              </div>
            ))}

            <div className="mt-2">
              <button className="btn btn-primary" onClick={addImageRow}>
                + เพิ่มรูปภาพ
              </button>
            </div>
          </div>

        </div>

        <div className="mt-5">
          <button onClick={handleUploadAll} className="btn btn-success">
            Upload / Image
            <i className="fa fa-cloud-arrow-up ml-3"></i>
          </button>
        </div>

        <hr className="mt-3"></hr>

        <div className="btn fw-bold" id="result-mesering">
          Result Image
        </div>
        
        <div className="row border">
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
                <button className="btn" id="mesering">
                  Mesering : {item.mesering}
                </button>
                <button className="btn" id="mesering">
                  After Set : {item.afterset}
                </button>
                <button className="btn" id="mesering">
                  Time :{" "}
                  {format(new Date(item.updatedAt), "yyyy-MM-dd HH:mm")}
                </button>
                <button
                  className="btn text-dark"
                  id="mesering-1"
                  style={{ backgroundColor: getStatusColor(item.status) }}
                >
                  {item.status}
                </button>
                <button
                  onClick={(e) => handleDelete(item)}
                  className="col-2 btn ms-5"
                  id="delete-img"
                >
                  Delete PDF
                  {/* <i className="fa fa-times ml-3"></i> */}
                </button>

                <div className="border border-dark">
                  <iframe
                    style={{ width: "45.75rem", height: "50rem" }}
                    src={config.api_path + "/uploads/" + item.imageName}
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
                <div>{/* {" "} */}</div>
              </div>
            ))
            : ""}
        </div>


      </Modal>

      <Modal id="modalStatus" title="" modalSize="modal-lg">

        <div className="row">
          <div className="col-2">
            <div className="text-bold text-center bg-secondary">User EQM</div>
            <input
              value={memberName}
              // onChange={(e) => setNameeqm((e.target.value={nameeqm}))}
              onChange={(e) => setMemberName(e.target.value)}
              className="form-control text-center text-primary"
              name="nameeqm"
            />
          </div>

          <div className="col-2">
            <div className="text-bold text-center bg-secondary">Date</div>
            <input
              value={dateeqm}
              // onChange={(e) => setNameeqm((e.target.value={nameeqm}))}
              onChange={(e) => setDateeqm(e.target.value)}
              className="form-control text-center text-primary"
              name="dateeqm"
            />
          </div>
          <div className="col-2">
            <div className="text-bold text-center bg-secondary">Time</div>
            <input
              value={qc_eqm_afterset_end_time}
              onChange={(e) => setProduct({ ...product, qc_eqm_afterset_end_time: e.target.value })}
              className="form-control text-center text-primary"
              name="qc_eqm_afterset_end_time"
            />
          </div>

          <div className="col-12 mt-2 mb-3" id="tool-qc-confirm">
            <h3 className="h3">
              <b className="ml-3">QC Equipment confirm</b>
            </h3>
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold text-center " id="box-1">
              Contour
            </div>
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold text-center" id="box-1">
              Sulfcom
            </div>
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold text-center" id="box-1">
              Roncom
            </div>
          </div>
          <div className="col-2 mt-2">
            <div className="text-bold text-center" id="box-1">
              Talysurf
            </div>
          </div>
          <div className="col-4"></div>
          <div className="col-2">
            <input
              value={product.contour}
              disabled
              className="form-control text-center"
            />
          </div>

          <div className="col-2 ">
            <input
              value={product.sulfcom}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-2 ">
            <input
              value={product.roncom}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-2">
            <input
              value={product.talysurf}
              disabled
              className="form-control text-center"
            />
          </div>
          <div className="col-4 mt-3"></div>

          <div className="col-3 mt-5">
            <div className="text-center bg-success pl-2">Confirm Status</div>
            <input
              onChange={(e) =>
                setProduct({ ...product, barcode: e.target.value })
              }
              className="form-control"
              id="statusForProduct"
              list="data5"
              type="text"
              placeholder="Select....."
            />
            <datalist id="data5">
              <option>Pass</option>
            </datalist>
          </div>
          <div className="col-9"></div>

          <div className="col-6">
            <button
              className="btn btn-success mb-4 mt-3"
              onClick={handleSaveStatusToProduct}
              type="button"
            >
              Choot Status
            </button>
          </div>

          {/*----------- Start Pateliet ------------------------------------------*/}
          <div className="row">
            <div className="mt-3 col-3">
              <input
                value={product.ip_address}
                onChange={(e) =>
                  setProduct({ ...product, ip_address: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
            <div className="mt-3 col-1">
              <input
                value={product.system_no}
                onChange={(e) =>
                  setProduct({ ...product, system_no: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
            <div className="mt-3 col-1">
              <input
                value={product.address_type}
                onChange={(e) =>
                  setProduct({ ...product, address_type: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
            <div className="mt-3 col-1">
              <input
                value={product.address_no}
                onChange={(e) =>
                  setProduct({ ...product, address_no: e.target.value })
                }
                className="form-control input-white"
                id="barcodeRegister"
              />
            </div>
          </div>

          {/*----------- End Pateliet ------------------------------------------------------*/}

          <hr className="mt-2 mb-3"></hr>
        </div>
      </Modal>


      {/*----------- Start Modal Contour condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      <ModalSelectTool id="modalSelectToolNg" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Target Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-target-${key}`}
                        value={key}
                        checked={selectedTargetSpec.includes(key)}
                        onChange={() => handleCheckboxChange(key, "target")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-target-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <h3 className="h3 drawingspec">
          <b className="ml-3">Drawing Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตัดวงเล็บออกจาก value ก่อนแสดงผล
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-drawing-${key}`}
                        value={key}
                        checked={selectedDrawingSpec.includes(key)}
                        onChange={() => handleCheckboxChange(key, "drawing")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-drawing-${key}`}>
                        {key.toUpperCase()} {/* ตัดวงเล็บออกจากค่า */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClick}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModal2}>Close</button>
      </ModalSelectTool>

      <ModalSelectTool id="modalContourOverTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Over Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Over-${key}`}
                        value={key}
                        checked={selectedOverTarget.includes(key)}
                        onChange={() => handleCheckboxChangeContourOver(key, "Over")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Over-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickContourOverTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalContourOverTarget}>Close</button>
      </ModalSelectTool>
      <ModalSelectTool id="modalContourUnderTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Under Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Under-${key}`}
                        value={key}
                        checked={selectedUnderTarget.includes(key)}
                        onChange={() => handleCheckboxChangeContourUnder(key, "Under")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Under-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickContourUnderTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalContourUnderTarget}>Close</button>
      </ModalSelectTool>

      {/*----------- End Modal Contour condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      {/*----------- Start Modal Sulfcom condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      <ModalSelectTool id="modalSelectToolNgSulfcom" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Target Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-target-${key}`}
                        value={key}
                        checked={selectedTargetSpecSulfcom.includes(key)}
                        onChange={() => handleCheckboxChangeSulfcom(key, "target")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-target-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <h3 className="h3 drawingspec">
          <b className="ml-3">Drawing Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตัดวงเล็บออกจาก value ก่อนแสดงผล
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-drawing-${key}`}
                        value={key}
                        checked={selectedDrawingSpecSulfcom.includes(key)}
                        onChange={() => handleCheckboxChangeSulfcom(key, "drawing")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-drawing-${key}`}>
                        {key.toUpperCase()} {/* ตัดวงเล็บออกจากค่า */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickSulfcom}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalSulfcom}>Close</button>
      </ModalSelectTool>

      <ModalSelectTool id="modalSulfcomOverTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Over Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Over-${key}`}
                        value={key}
                        checked={selectedOverTargetSulfcom.includes(key)}
                        onChange={() => handleCheckboxChangeSulfcomOver(key, "Over")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Over-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickSulfcomOverTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalSulfcomOverTarget}>Close</button>
      </ModalSelectTool>
      <ModalSelectTool id="modalSulfcomUnderTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Under Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Under-${key}`}
                        value={key}
                        checked={selectedUnderTargetSulfcom.includes(key)}
                        onChange={() => handleCheckboxChangeSulfcomUnder(key, "Under")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Under-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickSulfcomUnderTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalSulfcomUnderTarget}>Close</button>
      </ModalSelectTool>

      {/*----------- End Modal Sulfcom condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      {/*----------- Start Modal Rondcom condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      <ModalSelectTool id="modalSelectToolNgRoncom" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Target Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-target-${key}`}
                        value={key}
                        checked={selectedTargetSpecRoncom.includes(key)}
                        onChange={() => handleCheckboxChangeRoncom(key, "target")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-target-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <h3 className="h3 drawingspec">
          <b className="ml-3">Drawing Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตัดวงเล็บออกจาก value ก่อนแสดงผล
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-drawing-${key}`}
                        value={key}
                        checked={selectedDrawingSpecRoncom.includes(key)}
                        onChange={() => handleCheckboxChangeRoncom(key, "drawing")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-drawing-${key}`}>
                        {key.toUpperCase()} {/* ตัดวงเล็บออกจากค่า */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickRoncom}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalRoncom}>Close</button>
      </ModalSelectTool>

      <ModalSelectTool id="modalRoncomOverTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Over Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Over-${key}`}
                        value={key}
                        checked={selectedOverTargetRoncom.includes(key)}
                        onChange={() => handleCheckboxChangeRoncomOver(key, "Over")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Over-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickRoncomOverTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalRoncomOverTarget}>Close</button>
      </ModalSelectTool>
      <ModalSelectTool id="modalRoncomUnderTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Under Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Under-${key}`}
                        value={key}
                        checked={selectedUnderTargetRoncom.includes(key)}
                        onChange={() => handleCheckboxChangeRoncomUnder(key, "Under")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Under-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickRoncomUnderTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalRoncomUnderTarget}>Close</button>
      </ModalSelectTool>

      {/*----------- End Modal Rondcom condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      {/*----------- Start Modal Rondcom condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      <ModalSelectTool id="ToolNgI_series" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Target Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-target-${key}`}
                        value={key}
                        checked={selectedTargetSpecI_series.includes(key)}
                        onChange={() => handleCheckboxChangeI_series(key, "target")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-target-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <h3 className="h3 drawingspec">
          <b className="ml-3">Drawing Spec</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตัดวงเล็บออกจาก value ก่อนแสดงผล
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-drawing-${key}`}
                        value={key}
                        checked={selectedDrawingSpecI_series.includes(key)}
                        onChange={() => handleCheckboxChangeI_series(key, "drawing")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-drawing-${key}`}>
                        {key.toUpperCase()} {/* ตัดวงเล็บออกจากค่า */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>

        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickI_series}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalI_series}>Close</button>
      </ModalSelectTool>

      <ModalSelectTool id="modalI_seriesOverTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Over Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Over-${key}`}
                        value={key}
                        checked={selectedOverTargetI_series.includes(key)}
                        onChange={() => handleCheckboxChangeI_seriesOver(key, "Over")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Over-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickI_seriesOverTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalI_seriesOverTarget}>Close</button>
      </ModalSelectTool>
      <ModalSelectTool id="modalI_seriesUnderTarget" modalSize="modal-lg">
        <h3 className="h3 targetspec">
          <b className="ml-3">Under Target</b>
        </h3>
        <div className="row">
          {Object.entries(product).map(([key, value], index) => {
            // ตรวจสอบเฉพาะคีย์ที่ขึ้นต้นด้วย "t" และตัดวงเล็บออกจาก value
            if (/^t\d+$/.test(key) && value) {
              return (
                <div className="col-2" key={index}>
                  <div className="form-group clearfix">
                    <div className="d-inline">
                      <input
                        type="checkbox"
                        id={`checkbox-Under-${key}`}
                        value={key}
                        checked={selectedUnderTargetI_series.includes(key)}
                        onChange={() => handleCheckboxChangeI_seriesUnder(key, "Under")}
                      />
                      <label className="ml-2" htmlFor={`checkbox-Under-${key}`}>
                        {key.toUpperCase()} {/* แสดงค่า key เช่น T7 */}
                      </label>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
        <div className="col-10">
          <button className="btn btn-primary mb-3" onClick={handleOkClickI_seriesUnderTarget}>Ok</button>
        </div>
        <hr />

        <button className="btn btn-danger" onClick={closeModalI_seriesUnderTarget}>Close</button>
      </ModalSelectTool>

      {/*----------- End Modal Talysurf condition OK , NG(Drawing) Max , Min , Over target , Under target --------------  */}

      {/*------ Start Modal show AF ---------------------------------------------------------*/}
      <ModalQCEqmAfter id="modalShowAF" title="" modalSize="modal-dialog-custom-xlAF">
        <div className="col-12 mb-1" id="tool-qc-confirm">
          <h3 className="h3">
            <b className="ml-3">QC Equipment confirm After set</b>
          </h3>
        </div>
        <div className="col-12 mt-1">
          <div className="form-group clearfix" id="afterset-change-tool">
            <div className="d-flex flex-column">
              <div style={{ fontSize: "1.3rem" }} className="fw-bold">{product.machine} , Name : A/F No. </div>
              <div className="d-flex">
                <input
                  value={product.timeafterset}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_1"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm && product.timeafterset_eqm) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_1_Production}
                  >
                    Save AF1
                  </button>
                )}
              </div>

              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_2"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm2 || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm2: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm2}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm2 && product.timeafterset_eqm2) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_2_Production}
                  > Save AF2
                  </button>
                )}
              </div>
              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_3"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm3 || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm3: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm3}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm3 && product.timeafterset_eqm3) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_3_Production}
                  > Save AF3
                  </button>
                )}
              </div>
              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_4"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm4 || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm4: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm4}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm4 && product.timeafterset_eqm4) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_4_Production}
                  > Save AF4
                  </button>
                )}
              </div>
              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_5"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm5 || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm5: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm5}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm5 && product.timeafterset_eqm5) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_5_Production}
                  > Save AF5
                  </button>
                )}
              </div>
              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_6"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm6 || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm6: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm6}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm6 && product.timeafterset_eqm6) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_6_Production}
                  > Save AF6
                  </button>
                )}
              </div>
              <div className="d-flex mt-1">
                <input
                  value={product.timeafterset7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "6.0rem" }}
                  disabled
                />
                <input
                  value={product.nameafterse7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.afterset7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <select
                  id="AfterSet_7"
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
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  value={product.afterset_eqm7 || ""}
                  onChange={(e) =>
                    setProduct({ ...product, afterset_eqm7: e.target.value })
                  }
                >
                  <option value="">-- Status --</option>
                  <option value="OK">OK</option>
                  <option value="NG(Drawing)">NG(Drawing)</option>
                  <option value="Max">Max</option>
                  <option value="Min">Min</option>
                  <option value="Over target">Over target</option>
                  <option value="Under target">Under target</option>
                  <option value="Request 3pcs">Request 3pcs</option>
                </select>
                <input
                  value="QC"
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5rem" }}
                  disabled
                />
                <input
                  value={product.nameafterset_eqm7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "10.0rem" }}
                  disabled
                />
                <input
                  value={product.timeafterset_eqm7}
                  className="form-control text-primary fw-bold"
                  style={{ height: "2.5rem", width: "5.5rem" }}
                  disabled
                />
                {!(product.afterset_eqm7 && product.timeafterset_eqm7) && (
                  <button
                    type="button"
                    className="btn btn-success ml-2"
                    style={{ height: "2.5rem", width: "8.0rem" }}
                    onClick={handleSaveAfterSet_7_Production}
                  > Save AF7
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </ModalQCEqmAfter>
      {/*------ End Modal show AF ---------------------------------------------------------*/}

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
                  <option>Reject</option>
                </datalist>
                <input
                  onChange={(e) =>
                    setProduct({ ...product, remark: e.target.value })
                  }
                  name="remarkForReject"
                  className="form-control"
                  id="remarkForReject"
                  type="text"
                  placeholder="สาเหตุ..........."
                />
              </div>
            </div>
            <button
              onClick={handleSaveCancelReject}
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
    </>
  );
}

export default ToolNumberQCSB;
