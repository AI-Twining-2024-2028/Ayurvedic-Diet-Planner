import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useUser } from '../../context/UserContext'

const Sidebar = ({ isMobile, setSidebarOpen }) => {

  const location = useLocation()

  const { prakriti, assessmentCompleted } = useUser()

  const navigationItems = [

    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },

    ...(assessmentCompleted !== true ? [{
      name: 'Ayurveda Assessment',
      path: '/questionnaire',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
        </svg>
      ),
      required: true
    }] : []),

    {
      name: 'Food Log',
      path: '/food-database',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 8v13m0-13V6a2 2 0 112 2h-2z" />
        </svg>
      )
    },

    {
      name: 'Diet Chart',
      path: '/diet-chart',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M9 19v-6a2 2 0 00-2-2H5" />
        </svg>
      )
    },

    {
      name: 'Seasonal Tips',
      path: '/seasonal-tips',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M12 8v4l3 3" />
        </svg>
      )
    },

    {
      name: 'Profile',
      path: '/profile',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M16 7a4 4 0 11-8 0" />
        </svg>
      )
    },

    {
      name: 'Settings',
      path: '/settings',
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0" />
        </svg>
      )
    }

  ]

  return (

    <div className={`flex flex-col ${isMobile ? 'h-full' : 'h-screen'} w-64 bg-white border-r border-gray-200`}>

      {/* Logo */}

      <div className="flex h-16 items-center justify-center border-b border-gray-200 px-4">

        <div className="flex items-center">

          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 via-amber-500 to-green-500"></div>

          <div className="ml-3">

            <h2 className="text-lg font-semibold text-gray-900">
              Ayurveda
            </h2>

            <p className="text-xs text-gray-500">
              Ayurvedic System
            </p>

          </div>

        </div>

      </div>


      {/* Navigation */}

      <nav className="flex-1 space-y-2 px-4 py-6">

        {navigationItems.map((item) => (

          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => isMobile && setSidebarOpen(false)}
            className={({ isActive }) =>
              `group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 transform
              ${isActive
                ? 'bg-blue-100 text-blue-700 scale-105'
                : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700 hover:scale-105'}`
            }
          >

            <div className="mr-3 transition-transform duration-200 group-hover:scale-110">
              {item.icon}
            </div>

            <span className="flex-1">{item.name}</span>

            {item.required && (
              <span className="ml-2 rounded-full bg-red-100 px-2 py-1 text-xs font-medium text-red-700">
                Required
              </span>
            )}

          </NavLink>

        ))}

      </nav>


      {/* Profile Footer */}

      <NavLink
        to="/profile"
        onClick={() => isMobile && setSidebarOpen(false)}
        className="border-t border-gray-200 p-4 hover:bg-gray-50 transition"
      >

        <div className="flex items-center">

          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-semibold text-sm">
            PP
          </div>

          <div className="ml-3">

            <p className="text-sm font-medium text-gray-900">
              Patient Profile
            </p>

            <p className="text-xs text-gray-500">
              {prakriti ? prakriti : 'Ayurveda type not assessed'}
            </p>

          </div>

        </div>

      </NavLink>

    </div>
  )
}

export default Sidebar