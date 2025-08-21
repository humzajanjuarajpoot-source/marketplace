import React from 'react'
import '../css/sidebar.css'
  

 export const Sidebar = ()=> {
  return (
<div className='cotainer'>
   <asid id="sidebar">
    <div className='sidebar-title'>
        <div className='sidebar-brand'>
            < i className=" custom-menu"><b> Byopar</b></i> 
        </div>
    </div>
    <ul className='sidebar-list'>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Dashboard</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
        <i className="fa fa-area-chart custom-icon" aria-hidden="true"> Produst</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
             <i className="fa fa-id-card-o custom-icon" aria-hidden="true"> Warehouse</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Purchase</i>

            </a>
        </li>
        <li className='sidebar-list-item custom-icon'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Sale</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Point Of Sale</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true">Supply Chain</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Location</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''> 
                <i className="fa fa-home custom-icon" aria-hidden="true"> Bank</i>

            </a>
        </li>
        <li className='sidebar-list-item '>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Accounts</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-cog custom-icon" aria-hidden="true"> Setting</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Security</i>

            </a>
        </li>
        <li className='sidebar-list-item'>
            <a href=''>
                <i className="fa fa-home custom-icon" aria-hidden="true"> Report</i>

            </a>
        </li>
    </ul>
   </asid>
</div>
  )
}

