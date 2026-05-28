require('dotenv').config()

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')

const rateLimit =
  require('express-rate-limit')

const crypto =
  require('crypto')

const db =
  require('./database')

const {
  verifyToken
} = require('./auth')

const app = express()


// =====================================
// SECURITY
// =====================================

// HELMET
app.use(helmet())

// CORS
app.use(cors())

// JSON
app.use(express.json())

// RATE LIMITER
const limiter =
  rateLimit({

    windowMs:
      15 * 60 * 1000,

    max: 100,

    message:
      'Too many requests'

  })

app.use(limiter)


// =====================================
// ADMIN MIDDLEWARE
// =====================================

function verifyAdmin(
  req,
  res,
  next
) {

  db.get(

    `
    SELECT *
    FROM users
    WHERE id = ?
    `,

    [req.user.id],

    (err, user) => {

      if (
        !user ||
        user.role !== 'admin'
      ) {

        return res.status(403).json({

          success: false,

          message:
            'Admin only'

        })

      }

      next()

    }

  )

}


// =====================================
// TEST
// =====================================

app.get('/', (req, res) => {

  return res.json({

    success: true,

    message:
      'Secure Backend Running'

  })

})


// =====================================
// ADMIN STATS
// =====================================

app.get(

  '/api/admin/stats',

  verifyToken,

  verifyAdmin,

  async (req, res) => {

    try {

      db.get(

        `
        SELECT COUNT(*) as totalUsers
        FROM users
        `,

        [],

        (err, usersResult) => {

          db.get(

            `
            SELECT COUNT(*) as totalCampaigns
            FROM campaigns
            `,

            [],

            (
              err,
              campaignsResult
            ) => {

              db.get(

                `
                SELECT
                  COUNT(*) as totalPayments,

                  IFNULL(SUM(amount), 0)
                  as totalRevenue

                FROM payments
                `,

                [],

                (
                  err,
                  paymentsResult
                ) => {

                  return res.json({

                    success: true,

                    stats: {

                      totalUsers:
                        usersResult.totalUsers,

                      totalCampaigns:
                        campaignsResult.totalCampaigns,

                      totalPayments:
                        paymentsResult.totalPayments,

                      totalRevenue:
                        paymentsResult.totalRevenue

                    }

                  })

                }

              )

            }

          )

        }

      )

    } catch (error) {

      console.error(error)

      return res.status(500).json({

        success: false

      })

    }

  }

)


// =====================================
// ADMIN USERS
// =====================================

app.get(

  '/api/admin/users',

  verifyToken,

  verifyAdmin,

  (req, res) => {

    db.all(

      `
      SELECT *
      FROM users
      ORDER BY created_at DESC
      `,

      [],

      (err, rows) => {

        return res.json({

          success: true,

          users: rows

        })

      }

    )

  }

)


// =====================================
// ADMIN CAMPAIGNS
// =====================================

app.get(

  '/api/admin/campaigns',

  verifyToken,

  verifyAdmin,

  (req, res) => {

    db.all(

      `
      SELECT *
      FROM campaigns
      ORDER BY created_at DESC
      `,

      [],

      (err, rows) => {

        return res.json({

          success: true,

          campaigns: rows

        })

      }

    )

  }

)


// =====================================
// NOWPAYMENTS WEBHOOK
// =====================================

app.post(

  '/api/nowpayments-webhook',

  express.raw({

    type: 'application/json'

  }),

  (req, res) => {

    try {

      const signature =
        req.headers[
          'x-nowpayments-sig'
        ]

      const secret =
        process.env
          .NOWPAYMENTS_IPN_SECRET

      const body =
        req.body.toString()

      const hmac =
        crypto
          .createHmac(
            'sha512',
            secret
          )
          .update(body)
          .digest('hex')

      // VERIFY SIGNATURE
      if (hmac !== signature) {

        return res.status(403).json({

          success: false,

          message:
            'Invalid webhook signature'

        })

      }

      const paymentData =
        JSON.parse(body)

      console.log(
        'Verified webhook:',
        paymentData
      )

      return res.sendStatus(200)

    } catch (error) {

      console.error(error)

      return res.sendStatus(500)

    }

  }

)


// =====================================
// START SERVER
// =====================================

const PORT =
  process.env.PORT || 5000

app.listen(PORT, () => {

  console.log(

    `Secure server running on port ${PORT}`

  )

})