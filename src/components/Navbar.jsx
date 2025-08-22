import React from "react";
import "./Navbar.css"
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import ReadMoreIcon from '@mui/icons-material/ReadMore';
const Navbar = () => {
  return (
    <nav>
      <input type="checkbox" id="check" />
      <label htmlFor="check" className="checkbtn"><ReadMoreIcon fontSize="large" /></label>   
      <label className="logo">Nexcent</label>
      <ul className="navul">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/">Features</Link></li>
        <li><Link to="/">Community</Link></li>
        <li><Link to="/">Blog</Link></li>
        <li><Link to="/">Pricing</Link></li>
        <li>
          <Button variant="contained" color="success">Register</Button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
