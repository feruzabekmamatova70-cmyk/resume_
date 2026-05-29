import { createSlice } from "@reduxjs/toolkit";

const crudSlice = createSlice({
  name: "crud",
  initialState: {
    user: { name: "", phone: "", password: "" },
    resume: {
      fullName: "",
      phone: "",
      gitHub: "",
      address: "",
      email: "",
      portfolio: "",
      jobTitle: "",
      linkedIn: "",
      summary: "",
      experiences: [],
      languages: [],
      projects: [],
      education: [],
      skills: [],
    },
    exp: {},
    pro: {},
    edu: {},
    sklls: {},
    lan: {},
  },
  reducers:{}
});
