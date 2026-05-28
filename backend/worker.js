require('dotenv').config()

const { Worker } =
  require('bullmq')

const db =
  require('./database')

const {
  connection
} = require('./queue')

const {
  sendCampaign
} = require('./providers')

// WORKER
const worker =
  new Worker(

    'mail-queue',

    async (job) => {

      console.log(
        'Processing job:',
        job.id
      )

      const {

        campaignId,

        provider,

        letters,

        userId

      } = job.data

      // PROCESS LETTERS
      for (const letter of letters) {

        const result =
          await sendCampaign(
            provider,
            letter
          )

        // SAVE LETTER
        db.run(

          `
          INSERT INTO letters
          (
            campaign_id,
            recipient_name,
            provider,
            provider_letter_id,
            tracking_number,
            pdf_url,
            status
          )

          VALUES (?, ?, ?, ?, ?, ?, ?)
          `,

          [

            campaignId,

            `${letter.contact.first_name} ${letter.contact.last_name}`,

            provider,

            result.providerLetterId || '',

            result.trackingNumber || '',

            letter.pdfUrl,

            result.status || 'Queued'

          ]

        )

      }

      // UPDATE CAMPAIGN STATUS
      db.run(

        `
        UPDATE campaigns
        SET status = 'Processing'
        WHERE id = ?
        `,

        [campaignId]

      )

      console.log(
        `Campaign ${campaignId} processed`
      )

    },

    {

      connection

    }

  )

worker.on(

  'completed',

  (job) => {

    console.log(
      `Job ${job.id} completed`
    )

  }

)

worker.on(

  'failed',

  (job, err) => {

    console.error(
      `Job ${job.id} failed`,
      err
    )

  }

)

console.log(
  'Worker started...'
)