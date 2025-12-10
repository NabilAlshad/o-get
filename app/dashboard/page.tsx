import React, { use } from 'react'

import { getUsers } from '@/services/UserService'
import DashboardNavbar from '@/components/compound/DashboardNavbar';

const Dashboard = () => {

  const User = use(getUsers());
  
  const data=User?.data
  return (
    <DashboardNavbar data={data} />
  );
}

export default Dashboard;