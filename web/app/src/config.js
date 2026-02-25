// const config = {
//   api_path: 'http://localhost:5001',
//   token_name: "pos_token",
//   headers: () => {
//     return {
//       headers: {
//         Authorization: "Bearer " + localStorage.getItem("pos_token"),
//       },
//     };
//   },
// };

// export default config;

import { io } from "socket.io-client";

const socket = io("http://localhost:5001"); // หรือเปลี่ยนเป็น IP จริงเมื่อ deploy เช่น: io("http://192.168.1.10:3000")

const config = {
  api_path: "http://localhost:5001",
  token_name: "pos_token",
  socket, // ✅ เพิ่ม socket เข้าไปใน config
  headers: () => {
    return {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("pos_token"),
      },
    };
  },
};

export default config;




//----- Start Server linux  ---------------------------------------------------------------------

// const config = {
//   api_path: `${window.location.protocol}//${window.location.hostname}:${window.location.port}`,
//   token_name: "pos_token",
//   headers: () => {
//     return {
//       headers: {
//         Authorization: "Bearer " + localStorage.getItem("pos_token"),
//       },
//     };
//   },
// };

// export default config;

//----- Start Server linux  ---------------------------------------------------------------------






