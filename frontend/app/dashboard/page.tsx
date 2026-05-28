'use client'

import { useEffect, useState } from 'react'

import Sidebar from '../components/Sidebar'

import ProtectedRoute
from '../components/ProtectedRoute'

export default function DashboardPage() {

  const [user, setUser] = useState<any>(null)

  useEffect(() => {

    fetchProfile()

  }, [])

  const fetchProfile = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response = await fetch(
        'http://localhost:5000/api/profile',
        {

          headers: {

            Authorization:
              `Bearer ${token}`

          }

        }
      )

      const data = await response.json()

      setUser(data.user)

    } catch (error) {

      console.error(error)

    }

  }

  return (

    <ProtectedRoute>

      <div
        style={{
          display: 'flex'
        }}
      >

        <Sidebar />

        <div
          style={{
            marginLeft: '250px',
            padding: '40px',
            width: '100%'
          }}
        >

          <h1>Dashboard</h1>

          <hr />

          {
            user && (

              <div>

                <h2>Account</h2>

                <p>

                  <strong>Email:</strong>
                  {' '}
                  {user.email}

                </p>

                <p>

                  <strong>Credits:</strong>
                  {' '}
                  {user.credits}

                </p>

              </div>

            )
          }

        </div>

      </div>

    </ProtectedRoute>

  )

}