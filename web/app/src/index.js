import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import Package from './pages/Packege';

import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import Login from './pages/Login';
import Product from './pages/Product';
import Setting from './pages/settings/Setting';
import Addmachine from './pages/settings/Addmachine';
import Addpartname from './pages/settings/Addpartname';
import LoginSetting from './pages/LoginSetting';
import ToolNumber from './pages/ToolNumber';
import HomeQC from './pages/HomeQC';
import ToolNumberQC from './pages/qctoollist/ToolNumberQC';
import Addprocess from './pages/settings/Addprocess';
import Register from './pages/settings/Register';
import ToolQCSearch from './pages/qctoollist/ToolQCSearch';
import ToolNumberSearch from './pages/ToolNumberSearch';
import Home from './pages/Home';
import History from './pages/settings/History';

import SleeveRWD1Finals from "./pages/masterpdf/chmachine/SleeveRWD1Finals";
import SelectMachine from "./pages/selectmachines/SelectMachine";
import ShowMasterRecordRWD1 from "./pages/masterpdf/chmachine/ShowMasterRecordRWD1";


import HistoryImages from './pages/settings/HistoryImages';

import AddmachineType from './pages/settings/AddmachineType';
import SettingForQc from './pages/settings/SettingForQc';
import LoginSettingQc from './pages/LoginSettingQc';
import RegisterForQc from './pages/settings/RegisterForQc';
import HistoryImagesForQc from './pages/settings/HistoryImagesForQc';
import AddMasterSpecQcLine from './pages/settings/AddMasterSpecQcLine';
import ProductShaft from './pages/ProductShaft';
import ToolNumberSearchShaft from './pages/ToolNumberSearchShaft';
import ProductSelect from './pages/ProductSelect';
import ToolNumberQCShaft from './pages/qctoollist/ToolNumberQCShaft';
import QCSelectCheck from './pages/qctoollist/QCSelectCheck';
import MachineTCL from './pages/selectmachines/MachineTCL';
import AddPdfMachineTCLAllModelInput from './pages/masterpdf/chmachine/AddPdfMachineTCLAllModelInput';
import TestPateliet from './pages/settings/TestPateliet';
import AddMasterToolNumberTCL from './pages/settings/AddMasterToolNumberTCL';
import AddMasterToolNumberSpecTCL from './pages/settings/AddMasterToolNumberSpecTCL';
import ToolingFormAuditTCL from './pages/settings/ToolingFormAuditTCL';
import RecordProduction from './pages/settings/RecordProduction';
import RecordProductionPageQC from './pages/settings/RecordProductionPageQC';


import AdminDashboard from './pages/admin/adminDashboard';


import ToolNumberSearchTD from './pages/ToolNumberSearchTD';
import AddMasterToolNumberTD from './pages/settings/AddMasterToolNumberTD';
import AddMasterToolNumberSpecTD from './pages/settings/AddMasterToolNumberSpecTD';
import ToolingFormAuditTD from './pages/settings/ToolingFormAuditTD';
import AddPdfMachineTDAllModelInput from './pages/masterpdf/chmachine/AddPdfMachineTDAllModelInput';
import MachineTD from './pages/selectmachines/MachineTD';
import AddMasterToolNumberSpecTCF from './pages/settings/AddMasterToolNumberSpecTCF';
import AddMasterToolNumberTCF from './pages/settings/AddMasterToolNumberTCF';
import AddPdfMachineTCFAllModelInput from './pages/masterpdf/chmachine/AddPdfMachineTCFAllModelInput';
import MachineTCF from './pages/selectmachines/MachineTCF';
import ToolNumberSearchTCF from './pages/ToolNumberSearchTCF';
import AddMasterToolNumberSB from './pages/settings/AddMasterToolNumberSB';
import AddMasterToolNumberSpecSB from './pages/settings/AddMasterToolNumberSpecSB';
import AddPdfMachineSBAllModelInput from './pages/masterpdf/chmachine/AddPdfMachineSBAllModelInput';
import MachineSB from './pages/selectmachines/MachineSB';
import ToolNumberSearchSB from './pages/ToolNumberSearchSB';



import RecordSetter from './pages/settings/RecordSetter';
import ToolNumberQCTCF from './pages/qctoollist/ToolNumberQCTCF';
import ToolNumberQCTD from './pages/qctoollist/ToolNumberQCTD';
import ToolNumberQCSB from './pages/qctoollist/ToolNumberQCSB';
import SelectMachinePro from './pages/selectmachines/SelectMachinePro';
import MachineSBPro from './pages/selectmachines/MachineSBPro';
import MachineTCFPro from './pages/selectmachines/MachineTCFPro';
import MachineTCLPro from './pages/selectmachines/MachineTCLPro';
import MachineTDPro from './pages/selectmachines/MachineTDPro';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Package />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "/product",
    element: <Product />,
  },
  {
    path: "/productSelect",
    element: <ProductSelect />,
  },
  {
    path: "/qcSelectCheck",
    element: <QCSelectCheck />,
  },
  {
    path: "/homeqc",
    element: <HomeQC />,
  },
  {
    path: "/toolnumber",
    element: <ToolNumber />,
  },
  {path: "/toolNumberSearch",element: <ToolNumberSearch />},
  {path: "/toolNumberSearchTDlist",element: <ToolNumberSearchTD />},
  {path: "/toolNumberSearchTCFlist",element: <ToolNumberSearchTCF />},
  {path: "/toolNumberSearchSBlist",element: <ToolNumberSearchSB />},

  {path: "/toolNumberSearchShaft",element: <ToolNumberSearchShaft />},
  {path: "/toolNumberQC",element: <ToolNumberQC /> },
  {path: "/toolNumberQCTCF",element: <ToolNumberQCTCF /> },
  {path: "/toolNumberQCTD",element: <ToolNumberQCTD /> },
  {path: "/toolNumberQCSB",element: <ToolNumberQCSB /> },
  {path: "/toolQCSearch",element: <ToolQCSearch /> },

  {path: "/toolNumberQCShaft",element: <ToolNumberQCShaft /> },

  { path: "/productShaft", element: <ProductShaft /> },
  { path: "/testPateliet", element: <TestPateliet /> },
 

  // { path: "/surfcom", element: <Surfcom /> },
  { path: "/settings", element: <Setting /> },
  { path: "/settingsForQc", element: <SettingForQc /> },

  { path: "/loginsetting", element: <LoginSetting /> },
  { path: "/loginsettingForQc", element: <LoginSettingQc /> },

  { path: "/addmachine", element: <Addmachine /> },
  { path: "/addmachineType", element: <AddmachineType /> },
  { path: "/addpartname", element: <Addpartname /> },
  { path: "/addprocess", element: <Addprocess /> },
  { path: "/addMasterSpecQcLine", element: <AddMasterSpecQcLine /> },

  { path: "/register", element: <Register /> },
  { path: "/registerForQc", element: <RegisterForQc /> },
 

  { path: "/history", element: <History /> },
  { path: "/historyImages", element: <HistoryImages /> },
  { path: "/historyImagesForQc", element: <HistoryImagesForQc /> },

  { path: "/SelectMachine", element: <SelectMachine /> },
  { path: "/SelectMachinePro", element: <SelectMachinePro /> },
  { path: "/SleeveRWD1Finals", element: <SleeveRWD1Finals /> },
  
  { path: "/MachineTCL", element: <MachineTCL /> },
  { path: "/MachineTCLPro", element: <MachineTCLPro /> },
  { path: "/MachineTD", element: <MachineTD /> },
  { path: "/MachineTDPro", element: <MachineTDPro /> },
  { path: "/MachineTCF", element: <MachineTCF /> },
  { path: "/MachineTCFPro", element: <MachineTCFPro /> },
  { path: "/MachineSB", element: <MachineSB /> },
  { path: "/MachineSBPro", element: <MachineSBPro /> },

  { path: "/AddPdfMachineTCLAllModelInput", element: <AddPdfMachineTCLAllModelInput /> },
  { path: "/AddPdfMachineTDAllModelInput", element: <AddPdfMachineTDAllModelInput /> },
  { path: "/AddPdfMachineTCFAllModelInput", element: <AddPdfMachineTCFAllModelInput /> },
  { path: "/AddPdfMachineSBAllModelInput", element: <AddPdfMachineSBAllModelInput /> },

  { path: "/AddMasterToolNumberTCL", element: <AddMasterToolNumberTCL /> },
  { path: "/AddMasterToolNumberSpecTCL", element: <AddMasterToolNumberSpecTCL /> },

  { path: "/AddMasterToolNumberTCF", element: <AddMasterToolNumberTCF /> },
  { path: "/AddMasterToolNumberSpecTCF", element: <AddMasterToolNumberSpecTCF /> },

  { path: "/AddMasterToolNumberSB", element: <AddMasterToolNumberSB /> },
  { path: "/AddMasterToolNumberSpecSB", element: <AddMasterToolNumberSpecSB /> },
 

  { path: "/AddMasterToolNumberTD", element: <AddMasterToolNumberTD /> },
  { path: "/AddMasterToolNumberSpecTD", element: <AddMasterToolNumberSpecTD /> },


  { path: "/toolingFormAuditTCL", element: <ToolingFormAuditTCL /> },
  { path: "/toolingFormAuditTD", element: <ToolingFormAuditTD /> },

  { path: "/recordProduction", element: <RecordProduction /> },
  { path: "/recordSetter", element: <RecordSetter /> },
  { path: "/recordProductionPageQC", element: <RecordProductionPageQC /> },



  { path: "/adminDashboard", element: <AdminDashboard /> },


  { path: "/ShowMasterRecordRWD1", element: <ShowMasterRecordRWD1 /> },


]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <RouterProvider router={router} />
);

reportWebVitals();
