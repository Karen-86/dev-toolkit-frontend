import React from "react";
import Navbar from "./Navbar";

const Header = ({className=''}) => {
  return (
    <header>
      <Navbar className={className} />
    </header>
  );
};

export default Header;
