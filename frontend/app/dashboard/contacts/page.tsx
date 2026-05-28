'use client'

import { useEffect, useState } from 'react'

import Sidebar from '../../components/Sidebar'

import ProtectedRoute
from '../../components/ProtectedRoute'

export default function ContactsPage() {

  const [lists, setLists] =
    useState<any[]>([])

  const [listName, setListName] =
    useState('')

  // LOAD LISTS
  const loadLists = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response =
        await fetch(

          'http://localhost:5000/api/contact-lists',

          {

            headers: {

              Authorization:
                `Bearer ${token}`

            }

          }

        )

      const data =
        await response.json()

      setLists(
        data.lists || []
      )

    } catch (error) {

      console.error(error)

    }

  }

  useEffect(() => {

    loadLists()

  }, [])

  // CREATE LIST
  const createList = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response =
        await fetch(

          'http://localhost:5000/api/contact-lists',

          {

            method: 'POST',

            headers: {

              'Content-Type':
                'application/json',

              Authorization:
                `Bearer ${token}`

            },

            body: JSON.stringify({

              name:
                listName

            })

          }

        )

      const data =
        await response.json()

      if (data.success) {

        alert(
          'Contact list created'
        )

        setListName('')

        loadLists()

      }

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

          <h1>

            Contact Lists

          </h1>

          <hr />

          <h2>

            Create List

          </h2>

          <input
            type="text"
            value={listName}
            onChange={(e) =>
              setListName(
                e.target.value
              )
            }
          />

          <br />
          <br />

          <button
            onClick={createList}
          >

            Create List

          </button>

          <hr />

          <h2>

            Existing Lists

          </h2>

          {
            lists.map((list) => (

              <div
                key={list.id}
                style={{
                  background:
                    'white',

                  padding:
                    '20px',

                  marginBottom:
                    '20px',

                  borderRadius:
                    '10px'
                }}
              >

                <h3>

                  {list.name}

                </h3>

                <p>

                  Created:
                  {' '}
                  {list.created_at}

                </p>

              </div>

            ))
          }

        </div>

      </div>

    </ProtectedRoute>

  )

}