import http from "../../shared/http";

export const loginApi = async (email, password) => {
  const response = await http.post("/auth/login", { email, password });
  console.log("loginApi response:", response.data);
  return response.data;
};

export const registerApi = async (name, email, password) => {
  const response = await http.post("/auth/register", { name, email, password });
  console.log("registerApi response:", response.data);
  return response.data;
};

export const checkAuthApi = async () => {
  const response = await http.get("/auth/get-me");
  console.log("checkAuthApi response:", response.data);
  return response.data;
};
