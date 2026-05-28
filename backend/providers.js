const axios = require('axios')
const fs = require('fs')
const FormData = require('form-data')

// =====================================
// VALIDATE ADDRESS WITH POSTGRID
// =====================================

async function validateAddress(contact) {

  try {

    const response =
      await axios.post(

        'https://api.postgrid.com/print-mail/v1/addver/verifications',

        {

          addressLine1:
            contact.address,

          city:
            contact.city,

          provinceOrState:
            contact.state,

          postalOrZip:
            contact.zip,

          country:
            'US'

        },

        {

          headers: {

            'x-api-key':
              process.env.POSTGRID_API_KEY

          }

        }

      )

    const data =
      response.data

    return {

      success: true,

      deliverable:
        data.result === 'deliverable',

      corrected: {

        address:
          data.addressLine1,

        city:
          data.city,

        state:
          data.provinceOrState,

        zip:
          data.postalOrZip

      },

      raw:
        data

    }

  } catch (error) {

    console.error(
      error.response?.data || error
    )

    return {

      success: false,

      deliverable: false

    }

  }

}


// =====================================
// SEND WITH POSTGRID
// =====================================

async function sendWithPostGrid(letter) {

  try {

    console.log(
      'Sending with PostGrid'
    )

    const pdfPath =
      letter.pdfUrl.replace(
        'http://localhost:5000/generated-pdfs/',
        './generated-pdfs/'
      )

    const form =
      new FormData()

    form.append(
      'to',
      JSON.stringify({

        firstName:
          letter.contact.first_name,

        lastName:
          letter.contact.last_name,

        addressLine1:
          letter.contact.address,

        city:
          letter.contact.city,

        provinceOrState:
          letter.contact.state,

        postalOrZip:
          letter.contact.zip,

        country:
          'US'

      })
    )

    form.append(
      'from',
      JSON.stringify({

        companyName:
          'Bulk Mailing SaaS',

        addressLine1:
          '123 Business St',

        city:
          'Dallas',

        provinceOrState:
          'TX',

        postalOrZip:
          '75001',

        country:
          'US'

      })
    )

    form.append(
      'pdf',
      fs.createReadStream(pdfPath)
    )

    form.append(
      'size',
      'us_letter'
    )

    form.append(
      'mailType',
      'usps_first_class'
    )

    const response =
      await axios.post(

        'https://api.postgrid.com/print-mail/v1/letters',

        form,

        {

          headers: {

            ...form.getHeaders(),

            'x-api-key':
              process.env.POSTGRID_API_KEY

          }

        }

      )

    const data =
      response.data

    return {

      success: true,

      provider:
        'PostGrid',

      providerLetterId:
        data.id || '',

      trackingNumber:
        data.trackingNumber || '',

      status:
        data.status || 'Processing'

    }

  } catch (error) {

    console.error(
      error.response?.data || error
    )

    return {

      success: false,

      status:
        'Failed'

    }

  }

}


// =====================================
// CHECK STATUS
// =====================================

async function checkPostGridStatus(
  providerLetterId
) {

  try {

    const response =
      await axios.get(

        `https://api.postgrid.com/print-mail/v1/letters/${providerLetterId}`,

        {

          headers: {

            'x-api-key':
              process.env.POSTGRID_API_KEY

          }

        }

      )

    return {

      success: true,

      status:
        response.data.status,

      trackingNumber:
        response.data.trackingNumber || ''

    }

  } catch (error) {

    console.error(
      error.response?.data || error
    )

    return {

      success: false,

      status:
        'Failed'

    }

  }

}


// =====================================
// ROUTER
// =====================================

async function sendCampaign(
  provider,
  letter
) {

  switch (provider) {

    case 'PostGrid':

      return await sendWithPostGrid(
        letter
      )

    default:

      return {

        success: false,

        status:
          'Failed'

      }

  }

}

module.exports = {

  sendCampaign,

  checkPostGridStatus,

  validateAddress

}