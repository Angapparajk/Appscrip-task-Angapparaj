import React from "react";
import "./index.css";
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';

const Header = () => {
    
return(
    <div className="header">
        <div className="top-section">
            <img src = "./src/assets/logo.png" alt = "logo" className="logo"/>
            <h1 style={{textAlign:'center', margin:'auto'}}>E-commerce</h1>
            <ul className="menus">
                <li> <SearchOutlinedIcon/> </li>
                <li> <FavoriteBorderOutlinedIcon/> </li>
                <li> <LocalMallOutlinedIcon/> </li>
                <li> <AccountCircleOutlinedIcon/> </li>
            </ul>
        </div>
        <ul className="bottom-section">
            <li>SHOP</li>
            <li>SKILLS</li>
            <li>STORIES</li>
            <li>ABOUT</li>
            <li>CONTACT US</li>
        </ul>
        <hr />
    </div>
)

}

export default Header