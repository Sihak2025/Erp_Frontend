import React from 'react'
import { Route, Routes } from 'react-router'
import Register from '../auth/Register'
import Login from '../auth/Login'
import PermissionList from '../pages/team/permission/PermissionList'
import CreatePermission from '../pages/team/permission/CreatePermission'
import ProtectRoute from './ProtectRoute'
import HomePage from '../pages/HomePage'
import UpdatePermission from '../pages/team/permission/UpdatePermission'
import Sidebar from '../layout/Sidebar'
import RoleList from '../pages/team/role/RoleList'
import CreateRole from '../pages/team/role/CreateRole'
import UpdateRole from '../pages/team/role/UpdateRole'
import CustomerList from '../pages/contact/customer/CustomerList'
import CreateCustomer from '../pages/contact/customer/CreateCustomer'
import UpdateCustomer from '../pages/contact/customer/UpdateCustomer'
import UserList from '../pages/team/user/UserList'
import CreateUser from '../pages/team/user/CreateUser'

function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
      <Route path='/sidebar' element={<Sidebar />} />

      <Route element={<ProtectRoute />}>
        <Route path='/Permissionlist' element={<PermissionList />} />
        <Route path='/createpermission' element={<CreatePermission />} />
        <Route path='/updatepermission/:id' element={<UpdatePermission />} />

        <Route path='/rolelist' element={<RoleList />} />
        <Route path='/createrole' element={<CreateRole />} />
        <Route path='/updaterole/:id' element={<UpdateRole />} />

        <Route path='/customerlist' element={<CustomerList />} />
        <Route path='/createcustomer' element={<CreateCustomer />} />
        <Route path='/updatecustomer/:id' element={<UpdateCustomer />} />

        <Route path='/userlist' element={<UserList />} />
        <Route path='/createuser' element={<CreateUser />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
