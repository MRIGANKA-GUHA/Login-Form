import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCVjxtnJo8FVsxBdQmsZbNUay6gkJgmNfw",
  authDomain: "loginform-c0700.firebaseapp.com",
  databaseURL: "https://loginform-c0700-default-rtdb.firebaseio.com",
  projectId: "loginform-c0700",
  storageBucket: "loginform-c0700.firebasestorage.app",
  messagingSenderId: "394319960429",
  appId: "1:394319960429:web:0e824fd48878f890872264",
  databaseURL: "https://loginform-c0700-default-rtdb.firebaseio.com/"
};

export const app = initializeApp(firebaseConfig);