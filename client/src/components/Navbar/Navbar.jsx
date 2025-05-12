import React from "react";
import { Link, NavLink } from "react-router";
import { CiLogin } from "react-icons/ci";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-4 ">
      <Link to="/">
        <img className="w-16" src="/logo.png" alt="logo" />
      </Link>
      <div>
        <ul className="flex gap-4">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/courses">Courses</NavLink>
          </li>
          <li>
            <NavLink to="/instractors">Instractors</NavLink>
          </li>
          <li>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </li>
        </ul>
      </div>
      <div className="flex gap-4">
        <Link
          to="/login"
          className="p-3 flex items-center gap-2 text-[#5f9ea0]  border border-[#5f9ea0] rounded-lg  text-sm font-semibold hover:cursor-pointer "
        >
          <span className="text-xl">
            <CiLogin />
          </span>
          Sign In
        </Link>
        <Link
          to="/register"
          className="p-3 flex items-center gap-2 bg-[#5f9ea0] text-white rounded-lg  text-sm font-semibold hover:cursor-pointer "
        >
          <span className="text-xl">
            {/* <CiLogin /> */}
          </span>
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
