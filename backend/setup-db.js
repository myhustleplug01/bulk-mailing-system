require('dotenv').config()

const db =
  require('./database')

async function setupDatabase() {

  try {

    // USERS
    await db.query(`

      CREATE TABLE IF NOT EXISTS users (

        id SERIAL PRIMARY KEY,

        email TEXT UNIQUE,

        password TEXT,

        role TEXT DEFAULT 'user',

        credits INTEGER DEFAULT 0,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    // PAYMENTS
    await db.query(`

      CREATE TABLE IF NOT EXISTS payments (

        id SERIAL PRIMARY KEY,

        user_id INTEGER,

        amount NUMERIC,

        currency TEXT,

        payment_method TEXT,

        status TEXT,

        tx_hash TEXT,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    // CAMPAIGNS
    await db.query(`

      CREATE TABLE IF NOT EXISTS campaigns (

        id SERIAL PRIMARY KEY,

        user_id INTEGER,

        name TEXT,

        carrier TEXT,

        mail_class TEXT,

        status TEXT DEFAULT 'Draft',

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    // LETTERS
    await db.query(`

      CREATE TABLE IF NOT EXISTS letters (

        id SERIAL PRIMARY KEY,

        campaign_id INTEGER,

        recipient_name TEXT,

        provider TEXT,

        provider_letter_id TEXT,

        tracking_number TEXT,

        pdf_url TEXT,

        status TEXT DEFAULT 'Queued',

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    // TEMPLATES
    await db.query(`

      CREATE TABLE IF NOT EXISTS templates (

        id SERIAL PRIMARY KEY,

        user_id INTEGER,

        name TEXT,

        content TEXT,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    // CONTACT LISTS
    await db.query(`

      CREATE TABLE IF NOT EXISTS contact_lists (

        id SERIAL PRIMARY KEY,

        user_id INTEGER,

        name TEXT,

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    // CONTACTS
    await db.query(`

      CREATE TABLE IF NOT EXISTS contacts (

        id SERIAL PRIMARY KEY,

        user_id INTEGER,

        list_id INTEGER,

        first_name TEXT,

        last_name TEXT,

        address TEXT,

        city TEXT,

        state TEXT,

        zip TEXT,

        country TEXT DEFAULT 'US',

        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

      )

    `)

    console.log(
      'Database setup completed'
    )

    process.exit()

  } catch (error) {

    console.error(error)

    process.exit(1)

  }

}

setupDatabase()