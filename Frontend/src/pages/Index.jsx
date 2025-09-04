import React,{ useState, useEffect } from "react";
import Header from "../components/Header/Header";
import MessageDisplay from "../components/MessageDisplay/MessageDisplay";
import TabNavigation from "../components/TabNavigation/TabNavigation";
import UploadTab from "../components/UploadTab/UploadTab";
import StudentsTab from "../components/StudentsTab/StudentsTab";
import HistoryTab from "../components/HistoryTab/HistoryTab";
import EditStudentModal from "../components/EditStudentModal/EditStudentModal";

import{ getStudents, updateStudent, deleteStudent } from "../services/studentService";
import{ getUploadHistory, uploadFile } from "../services/uploadService";

const Index =() =>{
  const [students, setStudents] = useState([]);
  const [uploadHistory, setUploadHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [editingStudent, setEditingStudent] = useState(null);
  const [activeTab, setActiveTab] = useState("upload");

  useEffect(() =>{
    fetchStudents();
    fetchUploadHistory();
  }, []);

  const fetchStudents = async() =>{
    try{
      const data = await getStudents();
      setStudents(data);
    } catch(error){
      console.error("Error fetching students:", error);
    }
  };

  const fetchUploadHistory = async() =>{
    try{
      const data = await getUploadHistory();
      setUploadHistory(data);
    } 
    catch(error){
      console.error("Error fetching upload history:", error);
    }
  };


  const handleFileUpload = async(event) =>{
    const file = event.target.files[0];
    if(!file) return;

    setLoading(true);
    setMessage({ text: "", type: "" });

    try{
      const data = await uploadFile(file);
      if(data.newFile){
        setMessage({ text: data.message || "File uploaded successfully", type: "success" });
        fetchStudents();
        fetchUploadHistory();
        event.target.value = "";
      } 
      else{
        setMessage({ text: data.message || "Upload failed", type: "error" });
      }
    } 
    catch(error){
      setMessage({ text: "Error uploading file: " + error.message, type: "error" });
    } 
    finally{
      setLoading(false);
    }
};

  const handleUpdateStudent = async(studentId, updatedData) =>{
    try{
      const data = await updateStudent(studentId, updatedData);

      if(data.updatedStudent){
        setMessage({ text: data.message || "Student updated successfully", type: "success" });
        fetchStudents();
        setEditingStudent(null);
      } 
      else{
        setMessage({ text: data.message || "Update failed", type: "error" });
      }
    } 
    catch(error){
      setMessage({ text: "Error updating student: " + error.message, type: "error" });
    }
  };

  const handleDeleteStudent = async(studentId) =>{
    if(!window.confirm("Are you sure you want to delete this student?")) return;

    try{
      const data = await deleteStudent(studentId);

      if(data.success){
        setMessage({ text: "Student deleted successfully", type: "success" });
        fetchStudents();
      } 
      else{
        setMessage({ text: data.message, type: "error" });
      }
    } 
    catch(error){
      setMessage({ text: "Error deleting student: " + error.message, type: "error" });
    }
  };

  const clearMessage =() =>{
    setMessage({ text: "", type: "" });
  };

  return(
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MessageDisplay message={message} onClose={clearMessage} />

        <TabNavigation
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          studentsCount={students.length}
        />

      {activeTab === "upload" &&(
          <UploadTab onFileUpload={handleFileUpload} loading={loading} />
        )}

      {activeTab === "students" &&(
          <StudentsTab
            students={students}
            onEditStudent={setEditingStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        )}

      {activeTab === "history" && <HistoryTab uploadHistory={uploadHistory} />}

      {editingStudent &&(
          <EditStudentModal
            student={editingStudent}
            onClose={() => setEditingStudent(null)}
            onSave={handleUpdateStudent}
          />
        )}
      </main>
    </div>
  );
};

export default Index;
