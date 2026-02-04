import React, { useEffect, useState } from "react";
import logo from "../assets/vartaLogo.png";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [theme, setTheme] = useState();

//   const navigate = useNavigate();

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
    localStorage.setItem("ChatKaroTheme", e.target.value);
    document.documentElement.setAttribute("data-theme", e.target.value);
  };

  useEffect(() => {
    const currTheme = localStorage.getItem("ChatKaroTheme");
    document.documentElement.setAttribute("data-theme", currTheme);
    setTheme(currTheme);
  }, []);

  return (
    <>
      <div className="bg-primary flex justify-between items-center p-3">
        <h1 className="flex gap-4 text-primary-content justify-center text-2xl font-bold items-center">
          Varta
        </h1>

        <div className="flex gap-4 text-primary-content justify-center items-center">
          <span>Home</span>
          <span>About</span>
        </div>

        <div className="flex gap-3">
          <Link to="/login" className="btn ">
            Login
          </Link>
          <Link
            to="/register"
            className="btn btn-outline border-primary-content border-2 text-primary-content"
          >
            Register
          </Link>
          <select className="btn select" onClick={handleThemeChange}>
            Theme
            <option value="">Default</option>
            <option value="ghibli">Ghibli</option>
            <option value="spotify">Spotify</option>
            <option value="slack">Slack</option>
            <option value="dark">Dark</option>
            <option value="black">Black</option>
            <option value="valorant">Valorant</option>
          </select>
        </div>
      </div>
    </>
  );
};

export default Navbar;
