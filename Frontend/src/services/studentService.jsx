import axios from "axios";
import { BACKEND_URL } from "../utils/constant";

export const getStudents = async () => {
  const response = await axios.get(`${BACKEND_URL}/students`);
  return response.data;
};

export const updateStudent = async (studentId, updatedData) => {
  const response = await axios.put(`${BACKEND_URL}/students/${studentId}`, updatedData);
  return response.data;
};

export const deleteStudent = async (studentId) => {
  const response = await axios.delete(`${BACKEND_URL}/students/${studentId}`);
  return response.data;
};
