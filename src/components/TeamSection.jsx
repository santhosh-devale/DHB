/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from "react";
import "font-awesome/css/font-awesome.min.css";

// eslint-disable-next-line react-refresh/only-export-components
export const teamData = [
  {
    department: "Administrative",
    employees: [
      { id: 1, name: "Dr. N. Basareddy", post: "District Surgeon (Deputy Director Medical)", qualification: "MBBS, D Ortho, M S General Surgery" },
      { id: 2, name: "Dr. Mallikarjuna", post: "Resident Medical Officer", qualification: "MBBS, MS General Surgery" },
    ],
  },
  {
    department: "Assistant Administrative Officers",
    employees: [
      { id: 1, name: "T Durgappa", post: "Assistant Administrative Officer (AAO)", qualification: "---" },
      { id: 2, name: "Raziya Begum M A", post: "Assistant Administrative Officer (AAO)", qualification: "---" },
    ],
  },
  {
    department: "General Medicine",
    employees: [
      { id: 1, name: "Dr. Sreedhar M R", post: "General Medicine", qualification: "MBBS, MD General Medicine" },
      { id: 2, name: "Dr. Kiran", post: "General Medicine", qualification: "---" },
    ],
  },
  {
    department: "General Surgery",
    employees: [
      { id: 1, name: "Dr. Zubir Ahamad K", post: "General Surgeon", qualification: "MBBS, MS General Surgery" },
      { id: 2, name: "Dr. Manjunath S Naik", post: "General Surgeon", qualification: "MBBS, MS General Surgery" },
    ],
  },
  {
    department: "Anaesthesia",
    employees: [
      { id: 1, name: "Dr. Dinesh M", post: "Anesthetist Specialist", qualification: "MBBS, DA DNB Anaesthesia" },
    ],
  },
  {
    department: "Obstetrics and Gynaecology",
    employees: [
      { id: 1, name: "Dr. Ashraf Ali", post: "OBG Specialist", qualification: "MBBS, MS OBG" },
      { id: 2, name: "Dr. Prashanth Kumar T R", post: "OBG Specialist", qualification: "---" },
      { id: 3, name: "Dr. Rajiya Begum", post: "OBG Specialist", qualification: "---" },
    ],
  },
  {
    department: "Peadiatrics",
    employees: [
      { id: 1, name: "Dr. Sanjay V Sajjan", post: "Pediatrician Specialist", qualification: "MBBS, MD Peadiatrics" },
      { id: 2, name: "Dr. Jayalakshmi N Nakar", post: "Pediatrician Specialist", qualification: "MBBS, MD Peadiatrics" },
      { id: 3, name: "Dr. Bhavan D", post: "Pediatrician Specialist", qualification: "MBBS, MD Peadiatrics, Fellowship in Neonatalogy" },
    ],
  },
  {
    department: "Orthopedics",
    employees: [
      { id: 1, name: "Dr. Prakash Bhagavathi", post: "Orthopedist", qualification: "MBBS, D Orthopedics" },
    ],
  },
  {
    department: "Radiology",
    employees: [
      { id: 1, name: "Dr. Aruna Patel", post: "Radiologist", qualification: "MBBS, DMRD" },
    ],
  },
  {
    department: "Dentistry",
    employees: [
      { id: 1, name: "Dr. Vishalakshi", post: "Asst. Dental Surgeon / Dental Health Officer", qualification: "BDS, MDS Community Dentistry" },
    ],
  },
  {
    department: "Pathology",
    employees: [
      { id: 1, name: "Dr. Uday Shankar", post: "Blood Bank Officer (Pathologist)", qualification: "MBBS, MD Pathology" },
    ],
  },
  {
    department: "Ophthalmology",
    employees: [
      { id: 1, name: "Dr. Rohini Chalekar", post: "Ophthalmologist", qualification: "MBBS, MS Ophthalmology" },
    ],
  },
  {
    department: "ENT",
    employees: [
      { id: 1, name: "Dr. Anil Reddy J", post: "ENT Specialist", qualification: "MBBS, MS ENT" },
    ],
  },
  {
    department: "Dermatology",
    employees: [
      { id: 1, name: "Dr. Girish Y H", post: "Skin Specialist", qualification: "MBBS, MD Dermatology" },
    ],
  },
  {
    department: "Psychiatry",
    employees: [
      { id: 1, name: "Dr. Girish Babu D S", post: "Psychiatric Specialist", qualification: "---" },
    ],
  },
  {
    department: "Casualty Medical Officers",
    employees: [
      { id: 1, name: "Dr. Raghavendra G", post: "CMO", qualification: "MBBS, DPH" },
      { id: 2, name: "Dr. Siddayya Shivananda Chikkamata", post: "CMO", qualification: "---" },
    ],
  },
  {
    department: "Counsellors",
    employees: [
      { id: 1, name: "Siddappa", post: "Social Psychologist", qualification: "MSW" },
    ],
  },
  {
    department: "Pharmacy",
    employees: [
      {
        id: 1,
        name: "Anjineya D",
        post: "Senior Pharmacist",
        qualification: "---",
      },
      {
        id: 2,
        name: "Shiva Prasad B.M",
        post: "Senior Pharmacist",
        qualification: "---",
      },
      {
        id: 3,
        name: "Vijay Lakshmi",
        post: "Senior Pharmacist",
        qualification: "---",
     
      },
      {
        id: 4,
        name: "Savith",
        post: "Junior pharmacist",
        qualification: "---",
      },
      {
        id: 5,
        name: "Ambika",
        post: "Junior pharmacist",
        qualification: "---",
      },
      {
        id: 6,
        name: "Manjunath T",
        post: "Junior pharmacist",
        qualification: "---",
      },
      {
        id: 7,
        name: "Ayesha",
        post: "Junior pharmacist",
        qualification: "---",
      },
      // Add more employees...
    ],
  },
  {
    department: "Lab",
    employees: [
      {
        id: 1,
        name: "Dr Uday Shankar",
        post: "Pathologist",
        qualification: "MBBS, MD Pathology",
      },
      {
        id: 2,
        name: "Om Prakash",
        post: "Senior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 3,
        name: "Pradeep",
        post: "Senior Lab Technical Officer",
        qualification: "---",
     
      },
      {
        id: 4,
        name: "Mallikarjun H M",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 5,
        name: "Mustaq Ahmed",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 6,
        name: "Nasima Begum",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 7,
        name: "Savitha Jogul",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 8,
        name: "Radha S M",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 9,
        name: "R Jeevan",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 10,
        name: "Geetha R G",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 11,
        name: "Mamatha B",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 12,
        name: "Pavitra B R",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },
      {
        id: 13,
        name: "Raghavendra",
        post: "Junior Lab Technical Officer",
        qualification: "---",
      },

      // Add more employees...
    ],
  },
  // Add more departments...
];

const departmentIcons = {
  "Administrative": "fa fa-user-tie",
  "Assistant Administrative Officers": "fa fa-briefcase",
  "General Medicine": "fa fa-stethoscope",
  "General Surgery": "fa fa-hospital-user",
  "Anaesthesia": "fa fa-syringe",
  "Obstetrics and Gynaecology": "fa fa-baby",
  "Peadiatrics": "fa fa-child",
  "Orthopedics": "fa fa-bone",
  "Radiology": "fa fa-x-ray",
  "Dentistry": "fa fa-tooth",
  "Pathology": "fa fa-microscope",
  "Ophthalmology": "fa fa-eye",
  "ENT": "fa fa-deaf",
  "Dermatology": "fa fa-allergies",
  "Casualty Medical Officers": "fa fa-ambulance",
  "Psychiatry": "fa fa-brain",
  "General Duty Medical Officers": "fa fa-user-md",
  "Counsellors": "fa fa-comments",
  "Pharmacy": "fa fa-pills",
  "Lab": "fa fa-flask",
};

const EmployeeRow = ({ id, name, post, qualification }) => (
  <tr className="border-b hover:bg-green-100">
    <td className="px-4 py-2 text-center font-medium text-green-800">{id}</td>
    <td className="px-4 py-2 text-green-700">{name}</td>
    <td className="px-4 py-2 text-green-700">{post}</td>
    <td className="px-4 py-2 text-green-700">{qualification}</td>
  </tr>
);

const DepartmentSection = ({ department, employees }) => (
  <div className="mb-10">
    <div className="flex items-center gap-3 mb-4">
      <i className={`${departmentIcons[department]} text-green-600 text-xl`}></i>
      <h3 className="text-xl font-semibold text-green-800">{department}</h3>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-green-200 hover:font-bold">
            <th className="px-4 py-2 text-green-700">SI.NO</th>
            <th className="px-4 py-2 text-green-700">Name of Employee</th>
            <th className="px-4 py-2 text-green-700">Post</th>
            <th className="px-4 py-2 text-green-700">Qualification</th>
          </tr>
        </thead>
        <tbody className="hover:font-bold">
          {employees.map((employee, index) => (
            <EmployeeRow
              key={index}
              id={index + 1}
              name={employee.name}
              post={employee.post}
              qualification={employee.qualification}
            />
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const TeamSection = () => (
  <div className="container mx-auto py-10 px-4">
    <div className="text-center mb-10">
      <h1 className="text-3xl font-bold text-green-800 hover:text-green-400">
        Meet Our Professional Team Members
      </h1>
    </div>
    {teamData.map((department, index) => (
      <DepartmentSection
        key={index}
        department={department.department}
        employees={department.employees}
      />
    ))}
  </div>
);


export default TeamSection;
