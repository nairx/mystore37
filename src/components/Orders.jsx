import React, { useContext } from 'react'
import { AppContext } from './AppContextProvider'
export default function Orders() {
  const {orders,setOrders} = useContext(AppContext)
  return (
    <div>
      {orders && orders.map(order=>(
        <li>{order.email}-{order.orderValue}-{order.status}</li>
      ))}
    </div>
  )
}
