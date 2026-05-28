'use client'

import Link from 'next/link'

export default function HomePage() {

  return (

    <div
      style={{
        padding: '60px',
        fontFamily: 'Arial'
      }}
    >

      <h1>Bulk Mailing SaaS</h1>

      <p>

        Multi-provider mailing automation platform.

      </p>

      <br />

      <Link href="/login">

        <button>

          Login

        </button>

      </Link>

      <br />
      <br />

      <Link href="/register">

        <button>

          Register

        </button>

      </Link>

    </div>

  )

}