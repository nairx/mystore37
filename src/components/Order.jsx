import React, { useContext } from 'react'
import { AppContext } from './AppContextProvider'
export default function Order() {
  const {currentUser,orders} = useContext(AppContext)
  return (
    <div>
      <h3>My Orders</h3>
      {orders && orders.map(order=>(
        order.email === currentUser.email && (
         <li>{order.email}-{order.orderValue}-{order.status}</li>
        )
      ))}
    </div>
  )
}
