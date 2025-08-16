import React from "react";
import gofood from "../assets/gofood.jpeg";
import airbnb from "../assets/airbnb clone.png";
import bookstore from "../assets/bookstore.png";
import churnAnalysis from "../assets/DA/churnAnalysis.jpeg"
import creditcard from "../assets/DA/creditcard.png"
import hospital from "../assets/DA/hospital.png"
import ola from "../assets/DA/olaDashboard.png"
import sales from "../assets/DA/SuperStoreSales.png"

const Projects = () => {
  return (
    <div className="bg-black text-white py-20" id="project">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">My Projects</h2>

        {/* ---------------- Web Development Projects ---------------- */}
        <h3 className="text-2xl font-semibold mb-6">Web Development Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={gofood} alt="GoFood" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">GoFood</h3>
            <p className="text-gray-400 mb-4">MERN Stack</p>
            <a
              href="http://gofoodindia.netlify.app/"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={airbnb} alt="Airbnb Clone" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Airbnb Clone</h3>
            <p className="text-gray-400 mb-4">MERN Stack</p>
            <a
              href="#"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={bookstore} alt="Airbnb Clone" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">BookStore</h3>
            <p className="text-gray-400 mb-4">MERN Stack</p>
            <a
              href="#"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

            <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={bookstore} alt="Airbnb Clone" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Loading</h3>
            <p className="text-gray-400 mb-4">MERN Stack</p>
            <a
              href="#"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>
        </div>

        {/* Separator Line */}
        <hr className="my-12 border-gray-600" />

        {/* ---------------- Data Analysis Projects ---------------- */}
        <h3 className="text-2xl font-semibold mb-6">Data Analysis Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={ola} alt="Sales Dashboard" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Ola Rides Data Analysis</h3>
            <p className="text-gray-400 mb-4">Power BI / Excel / SQL</p>
            <a
              href="https://github.com/adityasahu2027/Ola_data_analysis_dashboard"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={creditcard} alt="Data Analysis Project" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Credit Card Financial Dashboard</h3>
            <p className="text-gray-400 mb-4">Power BI / Power Query / Excel</p>
            <a
              href="https://github.com/adityasahu2027/Credit_Card_Financial_Dashboard"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

           <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={churnAnalysis} alt="Data Analysis Project" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Customer Churn Analysis</h3>
            <p className="text-gray-400 mb-4">Python(Numpy,Panda,EDA) / Excel</p>
            <a
              href="https://github.com/adityasahu2027/Churn_Analysis"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

           <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={sales} alt="Data Analysis Project" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Super Store sales & Forecasting Dashboard</h3>
            <p className="text-gray-400 mb-4">Power BI / Power Query / Excel</p>
            <a
              href="https://github.com/adityasahu2027/SuperStore-Dashboard-Forecasting"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>

          <div className="bg-gray-800 p-6 rounded-lg hover:shadow-lg transform transition-transform duration-300 hover:scale-105">
            <img src={hospital} alt="Data Analysis Project" className="rounded-lg mb-4 w-full h-48 object-cover" />
            <h3 className="text-2xl font-bold mb-2">Hospital Patient Analysis Dashboard</h3>
            <p className="text-gray-400 mb-4">Power BI / Excel</p>
            <a
              href="https://github.com/adityasahu2027/Hospital_patient_Analysis_dashboard"
              className="inline-block bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full"
              target="_blank"
              rel="noopener noreferrer"
            >
              Preview
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
