import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'
import { useAuth } from '../../context/AuthContext'
import { useUser } from '../../context/UserContext'

const Layout = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false)

  const { isAuthenticated, user } = useAuth()

  // IMPORTANT: keep prakriti variable
  const { profile, prakriti } = useUser()

  return (

    <div className="flex min-h-screen bg-gray-50">

      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-64 lg:flex-col">
        <Sidebar
          isMobile={false}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
      </div>


      {/* Mobile Overlay */}
      {sidebarOpen && (

        <div className="fixed inset-0 z-40 lg:hidden">

          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setSidebarOpen(false)}
          />

        </div>

      )}


      {/* Mobile Sidebar */}

      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } transition duration-300 ease-in-out lg:hidden`}
      >

        <Sidebar
          isMobile={true}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

      </div>


      {/* Main Content */}

      <div className="flex flex-1 flex-col lg:pl-64">

        {/* Header */}

        <div className="sticky top-0 z-30">
          <Header setSidebarOpen={setSidebarOpen} />
        </div>


        {/* Page Content */}

        <main className="flex-1 overflow-y-auto">

          <div className="p-4 lg:p-8">

            <Outlet />

            {/* Footer */}

            

          </div>

        </main>

      </div>

    </div>

  )

}

export default Layout