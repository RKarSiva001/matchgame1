import React from 'react'
import './index.css'

const NavTabs = ({tabsList, activeTab, onChangeTab}) => {
  return (
    <ul className="nav-tabs-container">
      {tabsList.map(tab => {
        const isActive = activeTab === tab.tabId
        const tabClassName = isActive ? 'tab-item active' : 'tab-item'
        return (
          <li
            key={tab.tabId}
            className={tabClassName}
            onClick={() => onChangeTab(tab.tabId)}
          >
            {tab.displayText}
          </li>
        )
      })}
    </ul>
  )
}

export default NavTabs
