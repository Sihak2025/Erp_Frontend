import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Home, Users, Package, ChevronRight, Menu, LogOut, Contact, UserPlus } from 'lucide-react'
import { logout } from '../services/auth'

const menu = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
  {
    id: 'users',
    label: 'User management',
    icon: Users,
    children: [
      { id: 'all-users', label: 'Users', path: '/userlist' },
      { id: 'roles', label: 'Roles', path: '/rolelist' },
      { id: 'permissions', label: 'Permissions', path: '/permissionlist' },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    icon: Package,
    children: [
      { id: 'all-products', label: 'All products' },
      { id: 'categories', label: 'Categories' },
    ],
  },
  {
    id: 'contacts',
    label: 'Contacts',
    icon: Contact,
    children: [
      { id: 'all-customer', label: 'customers', path: '/customerlist' }
    ]
  }
]

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState('users')
  const [selected, setSelected] = useState(null)
  const [mini, setMini] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => path && location.pathname.toLowerCase() === path


  const currentId = menu.find(item =>
    isActive(item.path) || item.children?.some(child => isActive(child.path))
  )?.id
  const activeId = selected ?? currentId

  const handleMenu = (id) => {
    setSelected(id)
    if (mini) {
      setMini(false)
      setOpenMenu(id)
    } else {
      setOpenMenu(openMenu === id ? null : id)
    }
  }

  const handleLeave = async () => {
    try {
      await logout()
    } catch (err) {
      console.log(err)
    } finally {
      localStorage.removeItem('token')
      navigate('/login')
    }
  }

  const itemClass = (active) =>
    `flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm
    ${active ? 'bg-teal-300 font-semibold text-[#08292a]' : 'hover:bg-[#1a3b40] hover:text-white'}
    ${mini ? 'justify-center' : ''}`

  return (
    <nav
      className={`sticky top-0 left-0 h-screen shrink-0 flex flex-col gap-1 overflow-y-auto
        bg-[#102a2e] p-3 text-[#b7cfd1] transition-all duration-300
        ${mini ? 'w-[72px]' : 'w-[260px]'}`}
    >
      <div className='mb-5 flex items-center justify-between px-1 py-2'>
        {!mini && <span className='text-lg font-bold text-white'>My App</span>}
        <button onClick={() => setMini(!mini)} className='rounded-lg p-2 text-white hover:bg-[#1a3b40]'>
          <Menu size={21} />
        </button>
      </div>

      {menu.map((item) => {
        const Icon = item.icon
        const isOpen = !mini && openMenu === item.id

        return (
          <div key={item.id}>
            {item.path ? (
              <Link to={item.path} onClick={() => setSelected(null)} className={itemClass(activeId === item.id)}>
                <Icon size={20} />
                {!mini && item.label}
              </Link>
            ) : (
              <button onClick={() => handleMenu(item.id)} className={itemClass(activeId === item.id)}>
                <Icon size={20} />
                {!mini && (
                  <>
                    <span className='flex-1 text-left'>{item.label}</span>
                    <ChevronRight size={17} className={`transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                  </>
                )}
              </button>
            )}

            {item.children && (
              <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 invisible'}`}>
                <div className='overflow-hidden'>
                  <div className='mb-2 ml-6 mt-2 space-y-1 border-l border-[#2f5358] pl-3'>
                    {item.children.map(child => (
                      child.path ? (
                        <Link
                          key={child.id}
                          to={child.path}
                          onClick={() => setSelected(null)}
                          className={`flex min-h-9 w-full items-center rounded-lg px-3 text-sm
                            ${isActive(child.path)
                              ? 'bg-teal-300 font-semibold text-[#08292a]'
                              : 'hover:bg-[#1a3b40] hover:text-white'}`}
                        >
                          {child.label}
                        </Link>
                      ) : (
                        <button key={child.id} className='flex min-h-9 w-full items-center rounded-lg px-3 text-sm hover:bg-[#1a3b40]'>
                          {child.label}
                        </button>
                      )
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )
      })}

      <button
        onClick={handleLeave}
        className={`mt-auto​ bg-red-400 flex min-h-[42px] w-full shrink-0 items-center gap-3 rounded-xl px-3 text-sm
          hover:bg-red-500 hover:text-white ${mini ? 'justify-center' : ''}`}
      >
        <LogOut size={20} />
        {!mini && 'Logout'}
      </button>
    </nav>
  )
}

export default Sidebar