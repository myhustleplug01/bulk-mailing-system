'use client'

import { useEffect, useState } from 'react'

import { useParams } from 'next/navigation'

import Sidebar from '../../../components/Sidebar'

import ProtectedRoute
from '../../../components/ProtectedRoute'

export default function CampaignDetailsPage() {

  const params = useParams()

  const campaignId =
    params.id

  const [letters, setLetters] =
    useState<any[]>([])

  // LOAD LETTERS
  const loadLetters = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response = await fetch(

        `http://localhost:5000/api/campaign-letters/${campaignId}`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`

          }

        }

      )

      const data =
        await response.json()

      setLetters(data.letters)

    } catch (error) {

      console.error(error)

    }

  }

  useEffect(() => {

    if (campaignId) {

      loadLetters()

    }

  }, [campaignId])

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

            Campaign Details

          </h1>

          <hr />

          <h2>

            Letters

          </h2>

          {
            letters.map((letter) => (

              <div
                key={letter.id}
                style={{
                  background: 'white',
                  padding: '20px',
                  marginBottom: '20px',
                  borderRadius: '10px'
                }}
              >

                <h3>

                  {letter.recipient_name}

                </h3>

                <p>

                  <strong>
                    Provider:
                  </strong>
                  {' '}
                  {letter.provider}

                </p>

                <p>

                  <strong>
                    Status:
                  </strong>
                  {' '}
                  {letter.status}

                </p>

                <p>

                  <strong>
                    Provider Letter ID:
                  </strong>
                  {' '}
                  {
                    letter.provider_letter_id
                  }

                </p>

                <p>

                  <strong>
                    Tracking Number:
                  </strong>
                  {' '}
                  {
                    letter.tracking_number
                  }

                </p>

                <p>

                  <strong>
                    Created:
                  </strong>
                  {' '}
                  {letter.created_at}

                </p>

                {
                  letter.pdf_url && (

                    <div
                      style={{
                        marginTop: '15px'
                      }}
                    >

                      <a
                        href={
                          letter.pdf_url
                        }
                        target="_blank"
                      >

                        Download PDF

                      </a>

                    </div>

                  )
                }

              </div>

            ))
          }

        </div>

      </div>

    </ProtectedRoute>

  )

}