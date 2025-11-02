import React,{useState} from "react";
import './index.css'
import Checkbox from "@mui/material/Checkbox";

export const CommonFilters = () =>{
    return (
        <div className="filters">
            <hr/>
            <div className="common-filters">
            <h3>32415 ITEMS</h3>
            <select>
                <option>RECOMMENDED</option>
                <option>NEWEST FIRST</option>
                <option>POPULAR</option>
                <option>PRICE: HIGH TO LOW</option>
                <option>PRICE: LOW TO HIGH</option>
            </select>
            </div>
            <hr />
        </div>
        
    )
}

export const MainFilters = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const dropdowns = [
    "IDEAL FOR",
    "OCCASION",
    "WORK",
    "FABRIC",
    "SEGMENT",
    "SUITABLE FOR",
    "RAW MATERIALS",
    "PATTERN",
  ];

  return (
    <div className="main-filters">
      <div>
        <input type="checkbox" id="customizable" value="CUSTOMIZABLE" />
        <label htmlFor="customizable">CUSTOMIZABLE</label>
      </div>

      {dropdowns.map((label) => (
        <div className="dropdown" key={label}>
            < hr />
          <div>
            <div className="dropdown-toggle" onClick={() => toggleDropdown(label)}>
            <h3>{label}</h3>
            <h3>{openDropdown === label ? '△' : '▽'}</h3>
            </div>
            
            <p className="all">All</p>
          </div>

          {openDropdown === label && (
            <div className="dropdown-menu">
              <div className="dropdown-content">
                <p className="dropdown-label">Unselect All</p>
                <div>
                  <input type="checkbox" id={`${label}-men`} />
                  <label htmlFor={`${label}-men`}>Men</label>
                </div>
                <div>
                  <input type="checkbox" id={`${label}-women`} />
                  <label htmlFor={`${label}-women`}>Women</label>
                </div>
                <div>
                  <input type="checkbox" id={`${label}-baby_kids`} />
                  <label htmlFor={`${label}-baby_kids`}>Baby & Kidz</label>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};