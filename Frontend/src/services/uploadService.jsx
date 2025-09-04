import axios from "axios";
import {BACKEND_URL} from "../utils/constant";

export const getUploadHistory = async () => {
  const response = await axios.get(`${BACKEND_URL}/uploads`);
  return response.data;
};

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await axios.post(`${BACKEND_URL}/uploads`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};
