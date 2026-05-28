'use client'

import { useEffect, useState } from 'react'

import Sidebar from '../../components/Sidebar'

import ProtectedRoute
from '../../components/ProtectedRoute'

export default function BillingPage() {

  const [amount, setAmount] =
    useState(10)

  const [currency, setCurrency] =
    useState('btc')

  const [user, setUser] =
    useState<any>(null)

  const [payments, setPayments] =
    useState<any[]>([])

  // LOAD PROFILE
  const loadProfile = async () => {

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

      const data =
        await response.json()

      setUser(data.user)

    } catch (error) {

      console.error(error)

    }

  }

  // LOAD PAYMENTS
  const loadPayments = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response = await fetch(
        'http://localhost:5000/api/payments',
        {

          headers: {

            Authorization:
              `Bearer ${token}`

          }

        }
      )

      const data =
        await response.json()

      setPayments(data.payments)

    } catch (error) {

      console.error(error)

    }

  }

  useEffect(() => {

    loadProfile()

    loadPayments()

  }, [])

  // CREATE PAYMENT
  const createPayment = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response = await fetch(
        'http://localhost:5000/api/create-payment',
        {

          method: 'POST',

          headers: {

            'Content-Type':
              'application/json',

            Authorization:
              `Bearer ${token}`

          },

          body: JSON.stringify({

            amount,
            currency

          })

        }
      )

      const data =
        await response.json()

      console.log(data)

      if (
        data.payment?.invoice_url
      ) {

        window.open(
          data.payment.invoice_url,
          '_blank'
        )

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

          <h1>Billing</h1>

          <hr />

          {/* ACCOUNT */}

          {
            user && (

              <div
                style={{
                  background: 'white',
                  padding: '20px',
                  marginBottom: '30px',
                  borderRadius: '10px'
                }}
              >

                <h2>Account Balance</h2>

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

          {/* BUY CREDITS */}

          <div
            style={{
              background: 'white',
              padding: '20px',
              marginBottom: '30px',
              borderRadius: '10px'
            }}
          >

            <h2>Buy Credits</h2>

            <p>

              1 USD ≈ 10 Credits

            </p>

            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(
                  Number(
                    e.target.value
                  )
                )
              }
            />

            <br />
            <br />

            <select
              value={currency}
              onChange={(e) =>
                setCurrency(
                  e.target.value
                )
              }
            >

              <option value="btc">

                Bitcoin

              </option>

              <option value="eth">

                Ethereum

              </option>

              <option value="usdttrc20">

                USDT TRC20

              </option>

              <option value="usdc">

                USDC

              </option>

            </select>

            <br />
            <br />

            <button
              onClick={createPayment}
            >

              Pay with Crypto

            </button>

          </div>

          {/* PAYMENT HISTORY */}

          <div
            style={{
              background: 'white',
              padding: '20px',
              borderRadius: '10px'
            }}
          >

            <h2>Payment History</h2>

            {
              payments.map(
                (payment) => (

                  <div
                    key={payment.id}
                    style={{
                      borderBottom:
                        '1px solid #ddd',
                      padding:
                        '15px 0'
                    }}
                  >

                    <p>

                      <strong>
                        Amount:
                      </strong>
                      {' '}
                      $
                      {payment.amount}

                    </p>

                    <p>

                      <strong>
                        Currency:
                      </strong>
                      {' '}
                      {
                        payment.currency
                      }

                    </p>

                    <p>

                      <strong>
                        Status:
                      </strong>
                      {' '}
                      {
                        payment.status
                      }

                    </p>

                    <p>

                      <strong>
                        Method:
                      </strong>
                      {' '}
                      {
                        payment.payment_method
                      }

                    </p>

                    <p>

                      <strong>
                        TX Hash:
                      </strong>
                      {' '}
                      {
                        payment.tx_hash
                      }

                    </p>

                    <p>

                      <strong>
                        Date:
                      </strong>
                      {' '}
                      {
                        payment.created_at
                      }

                    </p>

                  </div>

                )
              )
            }

          </div>

        </div>

      </div>

    </ProtectedRoute>

  )

}