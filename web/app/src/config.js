// const config = {
//   api_path: 'http://192.168.96.199:3002',
//   token_name: "pos_token",
//   headers: () => {
//     return {
//       headers: {
//         Authorization: "Bearer " + localStorage.getItem("pos_token"),
//       },
//     };
//   },
// };

// export default config; //Old

const config = {
  api_path: 'http://localhost:3002',
  token_name: "pos_token",
  headers: () => {
    return {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("pos_token"),
      },
    };
  },
};

export default config;


