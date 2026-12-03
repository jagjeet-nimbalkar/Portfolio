
import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaGithub, FaDocker, FaJava } from "react-icons/fa";
import { SiMongodb, SiExpress, SiTailwindcss, SiBootstrap, SiMysql, SiHibernate } from "react-icons/si";
import { BiLogoSpringBoot } from "react-icons/bi";

export default function Skills() {
    const skills = [
        { name: "HTML", icon: <FaHtml5 color="#E34F26" /> },
        { name: "CSS", icon: <FaCss3Alt color="#1572B6" /> },
        { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
        { name: "Bootstrap", icon: <SiBootstrap color="#7952B3" /> },
        { name: "Tailwind", icon: <SiTailwindcss color="#38BDF8" /> },
        { name: "React", icon: <FaReact color="#61DAFB" /> },

        // MERN Stack Skills
        { name: "Node.js", icon: <FaNodeJs color="#339933" /> },
        { name: "Express.js", icon: <SiExpress color="#000000" /> },
        { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },

        { name: "Java", icon: <FaJava color="#007396" /> },
        { name: "SpringBoot", icon: <BiLogoSpringBoot color="#339933" /> },
        { name: "Hibernate", icon: <SiHibernate color="#513117" /> },
        { name: "MySql", icon: <SiMysql color="#000000" /> },
        { name: "GitHub", icon: <FaGithub color="#19191aff" /> },
    ];

    return (
        <>
            <section id="skills" className="skills-section py-5">
                <h2 className="text-center mb-5">Skills</h2>
                <div className="skills-grid">
                    {skills.map((skill, idx) => {
                        const rotation = Math.random() * 20 - 10;
                        return (
                            <div
                                key={idx}
                                className="skill-card"
                                style={{ transform: `rotate(${rotation}deg)` }}
                            >
                                <div className="skill-icon">{skill.icon}</div>
                                <span className="skill-name">{skill.name}</span>
                            </div>
                        );
                    })}
                </div>
            </section>
            <hr className="container" />
        </>
    );
}
