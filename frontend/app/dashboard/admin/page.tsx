'use client'

import { useEffect, useState }
from 'react'

import Sidebar
from '../../components/Sidebar'

import ProtectedRoute
from '../../components/ProtectedRoute'

export default function AdminPage() {

  const [stats, setStats] =
    useState<any>(null)

  const [users, setUsers] =
    useState<any[]>([])

  const [campaigns, setCampaigns] =
    useState<any[]>([])

  // LOAD ADMIN DATA
  const loadAdminData =
    async () => {

      try {

        const token =
          localStorage.getItem(
            'token'
          )

        // STATS
        const statsResponse =
          await fetch(

            'http://localhost:5000/api/admin/stats',

            {

              headers: {

                Authorization:
                  `Bearer ${token}`

              }

            }

          )

        const statsData =
          await statsResponse.json()

        setStats(
          statsData.stats
        )

        // USERS
        const usersResponse =
          await fetch(

            'http://localhost:5000/api/admin/users',

            {

              headers: {

                Authorization:
                  `Bearer ${token}`

              }

            }

          )

        const usersData =
          await usersResponse.json()

        setUsers(
          usersData.users || []
        )

        // CAMPAIGNS
        const campaignsResponse =
          await fetch(

            'http://localhost:5000/api/admin/campaigns',

            {

              headers: {

                Authorization:
                  `Bearer ${token}`

              }

            }

          )

        const campaignsData =
          await campaignsResponse.json()

        setCampaigns(
          campaignsData.campaigns || []
        )

      } catch (error) {

        console.error(error)

      }

    }

  useEffect(() => {

    loadAdminData()

  }, [])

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

          <h1>

            Admin Dashboard

          </h1>

          <hr />

          {/* STATS */}

          {
            stats && (

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(4, 1fr)',

                  gap: '20px',

                  marginBottom:
                    '40px'
                }}
              >

                <div
                  style={{
                    background:
                      'white',

                    padding:
                      '20px',

                    borderRadius:
                      '10px'
                  }}
                >

                  <h3>

                    Users

                  </h3>

                  <p>

                    {
                      stats.totalUsers
                    }

                  </p>

                </div>

                <div
                  style={{
                    background:
                      'white',

                    padding:
                      '20px',

                    borderRadius:
                      '10px'
                  }}
                >

                  <h3>

                    Campaigns

                  </h3>

                  <p>

                    {
                      stats.totalCampaigns
                    }

                  </p>

                </div>

                <div
                  style={{
                    background:
                      'white',

                    padding:
                      '20px',

                    borderRadius:
                      '10px'
                  }}
                >

                  <h3>

                    Payments

                  </h3>

                  <p>

                    {
                      stats.totalPayments
                    }

                  </p>

                </div>

                <div
                  style={{
                    background:
                      'white',

                    padding:
                      '20px',

                    borderRadius:
                      '10px'
                  }}
                >

                  <h3>

                    Revenue

                  </h3>

                  <p>

                    $
                    {
                      stats.totalRevenue
                    }

                  </p>

                </div>

              </div>

            )
          }

          {/* USERS */}

          <h2>

            Users

          </h2>

          {
            users.map((user) => (

              <div
                key={user.id}
                style={{
                  background:
                    'white',

                  padding:
                    '20px',

                  marginBottom:
                    '15px',

                  borderRadius:
                    '10px'
                }}
              >

                <p>

                  <strong>
                    Email:
                  </strong>
                  {' '}
                  {user.email}

                </p>

                <p>

                  <strong>
                    Credits:
                  </strong>
                  {' '}
                  {user.credits}

                </p>

                <p>

                  <strong>
                    Role:
                  </strong>
                  {' '}
                  {user.role}

                </p>

              </div>

            ))
          }

          <hr />

          {/* CAMPAIGNS */}

          <h2>

            Campaigns

          </h2>

          {
            campaigns.map(
              (campaign) => (

                <div
                  key={campaign.id}
                  style={{
                    background:
                      'white',

                    padding:
                      '20px',

                    marginBottom:
                      '15px',

                    borderRadius:
                      '10px'
                  }}
                >

                  <p>

                    <strong>
                      Name:
                    </strong>
                    {' '}
                    {
                      campaign.name
                    }

                  </p>

                  <p>

                    <strong>
                      Status:
                    </strong>
                    {' '}
                    {
                      campaign.status
                    }

                  </p>

                  <p>

                    <strong>
                      Carrier:
                    </strong>
                    {' '}
                    {
                      campaign.carrier
                    }

                  </p>

                </div>

              )
            )
          }

        </div>

      </div>

    </ProtectedRoute>

  )

}