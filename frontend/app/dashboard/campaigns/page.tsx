'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import Sidebar from '../../components/Sidebar'

import ProtectedRoute
from '../../components/ProtectedRoute'

export default function CampaignsPage() {

  const router = useRouter()

  const [campaigns, setCampaigns] =
    useState<any[]>([])

  // LOAD CAMPAIGNS
  const loadCampaigns = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response = await fetch(
        'http://localhost:5000/api/campaigns',
        {

          headers: {

            Authorization:
              `Bearer ${token}`

          }

        }
      )

      const data =
        await response.json()

      setCampaigns(data.campaigns)

    } catch (error) {

      console.error(error)

    }

  }

  useEffect(() => {

    loadCampaigns()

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

          <h1>Campaigns</h1>

          <hr />

          {
            campaigns.map((campaign) => (

              <div
                key={campaign.id}
                style={{
                  background: 'white',
                  padding: '20px',
                  marginBottom: '20px',
                  borderRadius: '10px'
                }}
              >

                <h3>

                  {campaign.name}

                </h3>

                <p>

                  <strong>
                    Carrier:
                  </strong>
                  {' '}
                  {campaign.carrier}

                </p>

                <p>

                  <strong>
                    Mail Class:
                  </strong>
                  {' '}
                  {campaign.mail_class}

                </p>

                <p>

                  <strong>
                    Status:
                  </strong>
                  {' '}
                  {campaign.status}

                </p>

                <p>

                  <strong>
                    Created:
                  </strong>
                  {' '}
                  {campaign.created_at}

                </p>

                <br />

                <button
                  onClick={() =>
                    router.push(

                      `/dashboard/campaigns/${campaign.id}`

                    )
                  }
                >

                  View Details

                </button>

              </div>

            ))
          }

        </div>

      </div>

    </ProtectedRoute>

  )

}