import API from "./api";

export const register = (username, email ,  password ) => {
  return API.post("/api/auth/register", { username, email , password});
};

export const login = async (username, password) => {
  const response = await API.post("/api/auth/login", { username, password });

  return response.data;

};


export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getRole = () => {
  return localStorage.getItem("role");
};
