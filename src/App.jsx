

import { BrowserRouter, Routes, Route } from "react-router-dom";
// Components
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import MyProfile from "./components/MyProfile";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";


function App() {
  const studentData = [
    {
      name: "John Doe",
      email: "johndoe@gmail.com",
      course: "B.Tech",
      year: "2023",
      department: "Computer Science",
      reason: "Bonafide Certificate for Internship",
      address: "123 Main St, City, Country",
      phone: "123-456-7890",
    },
    {
      name: "Jane Smith",
      email: "janesmith@gmail.com",
      course: "B.Sc",
      year: "2023",
      department: "Science",
      reason: "Bonafide Certificate for Scholarship",
      address: "456 Elm St, City, Country",
      phone: "987-654-3210",
    },
    {
      name: "Kingdom",
      email: "kingdom@gmail.com",
      course: "B.Sc",
      year: "2023",
      department: "Arts",
      reason: "Bonafide Certificate for Scholarship",
      address: "789 Oak St, City, Country",
      phone: "987-654-3211",
    },
    {
      name: "Emily Smith",
      email: "emily.smith@gmail.com",
      course: "B.Sc",
      year: "2023",
      department: "Biology",
      reason: "Bonafide Certificate for Internship",
      address: "12 Oak Street, City, Country",
      phone: "987-654-3210",
    },
    {
      name: "Sophia Johnson",
      email: "sophia.johnson@gmail.com",
      course: "B.A",
      year: "2024",
      department: "English Literature",
      reason: "Bonafide Certificate for Internship",
      address: "34 Maple Avenue, City, Country",
      phone: "876-543-2109",
    },
    {
      name: "Isabella Brown",
      email: "isabella.brown@gmail.com",
      course: "B.Com",
      year: "2023",
      department: "Commerce",
      reason: "Bonafide Certificate for Internship",
      address: "56 Pine Road, City, Country",
      phone: "765-432-1098",
    },
    {
      name: "Olivia Davis",
      email: "olivia.davis@gmail.com",
      course: "MBA",
      year: "2025",
      department: "Business Administration",
      reason: "Bonafide Certificate for Internship",
      address: "78 Cedar Lane, City, Country",
      phone: "654-321-0987",
    },
  ];

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/profiles" element={<MyProfile students={studentData} />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
