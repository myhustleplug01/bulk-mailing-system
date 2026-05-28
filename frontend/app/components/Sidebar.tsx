'use client'

import Link from 'next/link'

export default function Sidebar() {

  return (

    <div
      style={{
        width: '250px',
        height: '100vh',
        background: '#111827',
        color: 'white',
        padding: '30px',
        position: 'fixed',
        left: 0,
        top: 0
      }}
    >

      <h2>

        Mailing SaaS

      </h2>

      <hr />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          marginTop: '30px'
        }}
      >

        <Link
          href="/dashboard"
          style={{
            color: 'white'
          }}
        >

          Dashboard

        </Link>

        <Link
          href="/dashboard/mailing"
          style={{
            color: 'white'
          }}
        >

          Mailing

        </Link>

        <Link
          href="/dashboard/campaigns"
          style={{
            color: 'white'
          }}
        >

          Campaigns

        </Link>

        <Link
          href="/dashboard/templates"
          style={{
            color: 'white'
          }}
        >

          Templates

        </Link>

        <Link
          href="/dashboard/contacts"
          style={{
            color: 'white'
          }}
        >

          Contacts

        </Link>

        <Link
          href="/dashboard/billing"
          style={{
            color: 'white'
          }}
        >

          Billing

        </Link>

        <Link
          href="/dashboard/admin"
          style={{
            color: 'white'
          }}
        >

          Admin

        </Link>

      </div>

    </div>

  )

}