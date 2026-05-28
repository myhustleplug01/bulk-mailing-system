'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {

  const router = useRouter()

  const [email, setEmail] = useState('')

  const [password, setPassword] = useState('')

  const [loading, setLoading] = useState(false)

  const login = async () => {

    try {

      setLoading(true)

      const response = await fetch(
        'http://localhost:5000/api/login',
        {

          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({

            email,
            password

          })

        }
      )

      const data = await response.json()

      if (!data.success) {

        alert(data.message)

        setLoading(false)

        return

      }

      localStorage.setItem(
        'token',
        data.token
      )

      localStorage.setItem(
        'user',
        JSON.stringify(data.user)
      )

      alert('Login successful')

      router.push('/dashboard')

    } catch (error: any) {

      console.error(error)

      alert(error.message)

    }

    setLoading(false)

  }

  return (

    <div
      style={{
        padding: '60px',
        fontFamily: 'Arial'
      }}
    >

      <h1>Login</h1>

      <br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        style={{
          padding: '10px',
          width: '300px'
        }}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        style={{
          padding: '10px',
          width: '300px'
        }}
      />

      <br />
      <br />

      <button onClick={login}>

        {
          loading
            ? 'Logging in...'
            : 'Login'
        }

      </button>

    </div>

  )

}