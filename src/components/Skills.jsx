import React from "react";

// Development Skills
const devSkills = [
  { id: 1, title: "HTML", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { id: 2, title: "CSS", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { id: 3, title: "JavaScript", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { id: 4, title: "Java", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { id: 5, title: "React", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { id: 6, title: "Node.js", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { id: 7, title: "MongoDB", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { id: 8, title: "SQL", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { id: 9, title: "Git", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { id: 10, title: "GitHub", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
];

// Data Analysis Skills
const dataSkills = [
  { id: 11, title: "Excel", img: "https://img.icons8.com/color/48/microsoft-excel-2019--v1.png" },
  { id: 12, title: "Python", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { id: 13, title: "NumPy", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { id: 14, title: "Pandas", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { id: 15, title: "Matplotlib", img: "https://matplotlib.org/stable/_static/images/logo2.svg" },
  { id: 16, title: "Seaborn", img: "https://seaborn.pydata.org/_static/logo-wide-lightbg.svg" },
  { id: 17, title: "Power BI", img: "https://img.icons8.com/color/48/power-bi.png" },
];

const Skills = () => {
  return (
    <div className="bg-black text-white py-20" id="skills">
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">
          My Skills
        </h2>

        {/* Development Skills */}
        <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          Development
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {devSkills.map((skill) => (
            <div
              key={skill.id}
              className="bg-gray-800 px-6 py-6 rounded-lg flex flex-col items-center hover:shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              <img src={skill.img} alt={skill.title} className="w-16 h-16 object-contain mb-4" />
              <h4 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                {skill.title}
              </h4>
            </div>
          ))}
        </div>

        {/* Divider */}
        <hr className="border-t-2 border-gray-600 my-12" />

        {/* Data Analysis Skills */}
        <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
          Data Analysis
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {dataSkills.map((skill) => (
            <div
              key={skill.id}
              className="bg-gray-800 px-6 py-6 rounded-lg flex flex-col items-center hover:shadow-lg transform transition-transform duration-300 hover:scale-105"
            >
              <img src={skill.img} alt={skill.title} className="w-16 h-16 object-contain mb-4" />
              <h4 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                {skill.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
