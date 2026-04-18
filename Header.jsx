import React from 'react'
import { useNavigate } from 'react-router-dom'

const Header = ({ setSidebarOpen }) => {

const [language, setLanguage] = React.useState('EN')
const navigate = useNavigate()

const languages = [
{ code: 'EN', label: 'EN' },
{ code: 'HI', label: 'हिंदी' },
{ code: 'TA', label: 'தமிழ்' },
{ code: 'TE', label: 'తెలుగు' }
]

return (

<header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm lg:px-6">

<div className="flex items-center">

{/* Mobile menu button */}

<button
type="button"
className="mr-4 text-gray-500 lg:hidden hover:text-gray-800 transition"
onClick={() => setSidebarOpen(true)}
>

<span className="sr-only">Open sidebar</span>

<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
d="M4 6h16M4 12h16M4 18h16"/>
</svg>

</button>


{/* App title */}

<div className="flex flex-col">

<h1 className="text-xl font-bold text-gray-900">
Ayurveda
</h1>

<p className="text-xs text-gray-500">
Ayurvedic Health Dashboard
</p>

</div>

</div>


<div className="flex items-center space-x-4">

{/* Language Switcher */}

<div className="relative">

<div className="flex items-center space-x-1 rounded-md border border-gray-300 bg-white px-3 py-1.5 transition-all duration-200 hover:bg-gray-100 hover:shadow-md">

{languages.map((lang) => (

<button
key={lang.code}
className={`px-2 py-1 rounded text-sm transition-all duration-200 hover:bg-gray-200 hover:scale-105
${language === lang.code
? 'font-semibold text-gray-900'
: 'text-gray-500 hover:text-gray-700'}`}

onClick={() => setLanguage(lang.code)}
>

{lang.label}

</button>

))}

</div>

</div>


{/* User Avatar */}

<button
onClick={() => navigate('/profile')}
className="relative hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-full"
aria-label="Go to profile"
>

<div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-green-500 flex items-center justify-center text-white font-semibold text-sm">
PP
</div>

<div className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-green-500"></div>

</button>

</div>

</header>

)

}

export default Header