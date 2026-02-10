import { RestaurantMenu } from '@mui/icons-material';
import React from 'react'
import {Sidebardata} from "./Sidebardata";

function Sidebar() {
  return (
    <div>
      <ul className = "sidebardatas">
        {Sidebardata.map((value,index)  => {
            return(
                <li className = "sidebardata"
                key = {index} 
                id = {window.location.pathname === value.link ? "active" : ""}
                onClick = {() => {
                    window.location.pathname = value.link
                    console.log(value.link)
                }}>
                    <div className = "sidebar-icon">{value.icon}</div>
                    <div className = "sidebar-text">{value.title}</div>
                    <div></div>
                </li>
            )
        })}
      </ul>
    </div>
  )
}

export default Sidebar;
