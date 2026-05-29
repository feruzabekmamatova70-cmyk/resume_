import { useState } from "react";

export default function ResumeBuilderApp() {
  const [step, setStep] = useState("register");

  const [user, setUser] = useState({
    name: "",
    phone: "",
    password: "",
  });

  const [resume, setResume] = useState({
    fullName: "",
    email: "",
    phone: "",
    summary: "",

    experiences: [],
    educations: [],
    skills: [],
    languages: [],
  });

  const [experience, setExperience] = useState({
    company: "",
    role: "",
    experienceDesc: "",
  });

  const [education, setEducation] = useState({
    institution: "",
    degree: "",
    field: "",
  });

  const [skill, setSkill] = useState("");

  const [language, setLanguage] = useState({
    language: "",
    level: "Beginner",
  });

  const input =
    "w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none";

  const saveRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      if (!res.ok) throw new Error("Server error");

      setStep("open");
    } catch (err) {
      console.error(err);
      alert("Server ishlamayapti");
    }
  };

  const addExperience = () => {
    setResume({
      ...resume,
      experiences: [...resume.experiences, experience],
    });

    setExperience({
      company: "",
      role: "",
      experienceDesc: "",
    });
  };

  const addEducation = () => {
    setResume({
      ...resume,
      educations: [...resume.educations, education],
    });

    setEducation({
      institution: "",
      degree: "",
      field: "",
    });
  };

  const addSkill = () => {
    if (!skill) return;

    setResume({
      ...resume,
      skills: [...resume.skills, skill],
    });

    setSkill("");
  };

  const addLanguage = () => {
    setResume({
      ...resume,
      languages: [...resume.languages, language],
    });

    setLanguage({
      language: "",
      level: "Beginner",
    });
  };

  if (step === "register") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
        <form
          onSubmit={saveRegister}
          className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md space-y-4"
        >
          <h1 className="text-2xl font-bold text-center">Ro'yxatdan o'tish</h1>

          <input
            placeholder="Ism"
            className={input}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
          />

          <input
            placeholder="Telefon"
            className={input}
            onChange={(e) => setUser({ ...user, phone: e.target.value })}
          />

          <input
            type="password"
            placeholder="Parol"
            className={input}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />

          <button className="w-full bg-blue-500 text-white py-3 rounded-xl">
            Ro'yxatdan o'tish
          </button>
        </form>
      </div>
    );
  }

  if (step === "open") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <button
          onClick={() => setStep("builder")}
          className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-xl"
        >
          Loyihani ochish
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="grid md:grid-cols-2 gap-6 max-w-7xl mx-auto">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-3">General</h2>

            <input
              placeholder="Full Name"
              className={input + " mb-2"}
              onChange={(e) =>
                setResume({ ...resume, fullName: e.target.value })
              }
            />

            <input
              placeholder="Email"
              className={input + " mb-2"}
              onChange={(e) => setResume({ ...resume, email: e.target.value })}
            />

            <input
              placeholder="Phone"
              className={input + " mb-2"}
              onChange={(e) => setResume({ ...resume, phone: e.target.value })}
            />

            <textarea
              placeholder="Summary"
              className={input}
              onChange={(e) =>
                setResume({ ...resume, summary: e.target.value })
              }
            />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-3">Experience</h2>

            <input
              value={experience.company}
              placeholder="Company"
              className={input + " mb-2"}
              onChange={(e) =>
                setExperience({
                  ...experience,
                  company: e.target.value,
                })
              }
            />

            <input
              value={experience.role}
              placeholder="Role"
              className={input + " mb-2"}
              onChange={(e) =>
                setExperience({
                  ...experience,
                  role: e.target.value,
                })
              }
            />

            <textarea
              value={experience.experienceDesc}
              placeholder="Description"
              className={input + " mb-2"}
              onChange={(e) =>
                setExperience({
                  ...experience,
                  experienceDesc: e.target.value,
                })
              }
            />

            <button
              onClick={addExperience}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl"
            >
              save
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-3">Education</h2>

            <input
              value={education.institution}
              placeholder="Institution"
              className={input + " mb-2"}
              onChange={(e) =>
                setEducation({
                  ...education,
                  institution: e.target.value,
                })
              }
            />

            <input
              value={education.degree}
              placeholder="Degree"
              className={input + " mb-2"}
              onChange={(e) =>
                setEducation({
                  ...education,
                  degree: e.target.value,
                })
              }
            />

            <input
              value={education.field}
              placeholder="Field"
              className={input + " mb-2"}
              onChange={(e) =>
                setEducation({
                  ...education,
                  field: e.target.value,
                })
              }
            />

            <button
              onClick={addEducation}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl"
            >
              save
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="font-bold mb-3">Skills & Languages</h2>

            <input
              value={skill}
              placeholder="Skill"
              className={input + " mb-2"}
              onChange={(e) => setSkill(e.target.value)}
            />

            <button
              onClick={addSkill}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl mb-4"
            >
              save
            </button>

            <input
              value={language.language}
              placeholder="Language"
              className={input + " mb-2"}
              onChange={(e) =>
                setLanguage({
                  ...language,
                  language: e.target.value,
                })
              }
            />

            <select
              className={input + " mb-2"}
              value={language.level}
              onChange={(e) =>
                setLanguage({
                  ...language,
                  level: e.target.value,
                })
              }
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Fluent</option>
            </select>

            <button
              onClick={addLanguage}
              className="bg-blue-500 text-white px-4 py-2 rounded-xl"
            >
              save
            </button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold">
            {resume.fullName || "Your Name"}
          </h1>

          <p>{resume.email}</p>
          <p>{resume.phone}</p>

          <hr className="my-4" />

          <h2 className="font-bold">Summary</h2>
          <p>{resume.summary}</p>

          <h2 className="font-bold mt-4">Experience</h2>

          {resume.experiences.map((exp, index) => (
            <div key={index} className="mb-3">
              <p className="font-semibold">
                {exp.company} - {exp.role}
              </p>
              <p>{exp.experienceDesc}</p>
            </div>
          ))}

          <h2 className="font-bold mt-4">Education</h2>

          {resume.educations.map((edu, index) => (
            <div key={index} className="mb-3">
              <p>{edu.institution}</p>
              <p>
                {edu.degree} - {edu.field}
              </p>
            </div>
          ))}

          <h2 className="font-bold mt-4">Skills</h2>

          <ul className="list-disc ml-5">
            {resume.skills.map((s, index) => (
              <li key={index}>{s}</li>
            ))}
          </ul>

          <h2 className="font-bold mt-4">Languages</h2>

          {resume.languages.map((lang, index) => (
            <p key={index}>
              {lang.language} - {lang.level}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
