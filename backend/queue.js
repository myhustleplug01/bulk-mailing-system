require('dotenv').config()

const { Queue } =
  require('bullmq')

const Redis =
  require('ioredis')

// REDIS CONNECTION
const connection =
  new Redis(

    process.env.REDIS_URL,

    {

      maxRetriesPerRequest: null

    }

  )

// MAIL QUEUE
const mailQueue =
  new Queue(

    'mail-queue',

    {

      connection

    }

  )

console.log(
  'Redis connected successfully'
)

module.exports = {

  mailQueue,

  connection

}