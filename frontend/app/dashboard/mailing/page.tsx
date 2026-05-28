'use client'

import { useEffect, useState } from 'react'

import Sidebar from '../../components/Sidebar'

import ProtectedRoute
from '../../components/ProtectedRoute'

export default function MailingPage() {

  const [file, setFile] =
    useState<File | null>(null)

  const [contacts, setContacts] =
    useState<any[]>([])

  const [validatedContacts, setValidatedContacts] =
    useState<any[]>([])

  const [templates, setTemplates] =
    useState<any[]>(([]))

  const [generatedLetters, setGeneratedLetters] =
    useState<any[]>([])

  const [campaignName, setCampaignName] =
    useState('My Campaign')

  const [carrier, setCarrier] =
    useState('PostGrid')

  const [mailClass, setMailClass] =
    useState('First Class')

  const [selectedTemplate, setSelectedTemplate] =
    useState('')

  const [template, setTemplate] =
    useState(
`Hello {{first_name}} {{last_name}},

Your shipment has been processed.

Shipping Address:
{{address}}
{{city}}, {{state}} {{zip}}

Thank you.
`
    )

  // LOAD TEMPLATES
  const loadTemplates = async () => {

    try {

      const response =
        await fetch(
          'http://localhost:5000/api/templates'
        )

      const data =
        await response.json()

      setTemplates(
        data.templates || []
      )

    } catch (error) {

      console.error(error)

    }

  }

  useEffect(() => {

    loadTemplates()

  }, [])

  // APPLY TEMPLATE
  const applyTemplate = (id: string) => {

    const found =
      templates.find(
        (t) => String(t.id) === id
      )

    if (found) {

      setTemplate(found.content)

    }

  }

  // UPLOAD CSV
  const uploadCSV = async () => {

    if (!file) {

      alert('Select CSV file')

      return

    }

    try {

      const formData =
        new FormData()

      formData.append(
        'file',
        file
      )

      const response =
        await fetch(

          'http://localhost:5000/api/contacts/upload',

          {

            method: 'POST',

            body: formData

          }

        )

      const data =
        await response.json()

      setContacts(
        data.contacts || []
      )

      alert(
        'Contacts uploaded'
      )

    } catch (error: any) {

      console.error(error)

      alert(error.message)

    }

  }

  // VALIDATE CONTACTS
  const validateContacts = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response =
        await fetch(

          'http://localhost:5000/api/validate-contacts',

          {

            method: 'POST',

            headers: {

              'Content-Type':
                'application/json',

              Authorization:
                `Bearer ${token}`

            },

            body: JSON.stringify({

              contacts

            })

          }

        )

      const data =
        await response.json()

      console.log(data)

      setValidatedContacts(
        data.contacts || []
      )

      alert(
        'Address validation completed'
      )

    } catch (error) {

      console.error(error)

      alert(
        'Validation failed'
      )

    }

  }

  // GENERATE LETTERS
  const generateLetters = () => {

    const letters =
      contacts.map((contact) => {

        let finalLetter =
          template

        finalLetter =
          finalLetter.replace(

            /{{first_name}}/g,

            contact.first_name || ''

          )

        finalLetter =
          finalLetter.replace(

            /{{last_name}}/g,

            contact.last_name || ''

          )

        finalLetter =
          finalLetter.replace(

            /{{address}}/g,

            contact.address || ''

          )

        finalLetter =
          finalLetter.replace(

            /{{city}}/g,

            contact.city || ''

          )

        finalLetter =
          finalLetter.replace(

            /{{state}}/g,

            contact.state || ''

          )

        finalLetter =
          finalLetter.replace(

            /{{zip}}/g,

            contact.zip || ''

          )

        return {

          contact,

          content:
            finalLetter,

          pdfUrl: ''

        }

      })

    setGeneratedLetters(
      letters
    )

  }

  // GENERATE PDFS
  const generateAllPDFs = async () => {

    try {

      const updatedLetters =
        [...generatedLetters]

      for (
        let i = 0;
        i < updatedLetters.length;
        i++
      ) {

        const letter =
          updatedLetters[i]

        const response =
          await fetch(

            'http://localhost:5000/api/generate-pdf',

            {

              method: 'POST',

              headers: {

                'Content-Type':
                  'application/json'

              },

              body: JSON.stringify({

                content:
                  letter.content,

                recipient:
                  letter.contact,

                fileName:

                  `${letter.contact.first_name}_${letter.contact.last_name}`

              })

            }

          )

        const data =
          await response.json()

        updatedLetters[i].pdfUrl =
          data.pdfUrl

      }

      setGeneratedLetters(
        updatedLetters
      )

      alert(
        'PDFs generated'
      )

    } catch (error: any) {

      console.error(error)

      alert(error.message)

    }

  }

  // SAVE CAMPAIGN
  const saveCampaign = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response =
        await fetch(

          'http://localhost:5000/api/save-campaign',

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
                campaignName,

              carrier,

              mailClass,

              letters:
                generatedLetters

            })

          }

        )

      const data =
        await response.json()

      if (data.success) {

        alert(
          'Campaign saved'
        )

      }

    } catch (error: any) {

      console.error(error)

      alert(error.message)

    }

  }

  // SEND CAMPAIGN
  const sendCampaignNow = async () => {

    try {

      const token =
        localStorage.getItem('token')

      const response =
        await fetch(

          'http://localhost:5000/api/send-campaign',

          {

            method: 'POST',

            headers: {

              'Content-Type':
                'application/json',

              Authorization:
                `Bearer ${token}`

            },

            body: JSON.stringify({

              provider:
                carrier,

              campaignName,

              letters:
                generatedLetters,

              campaignId: 1

            })

          }

        )

      const data =
        await response.json()

      console.log(data)

      if (!data.success) {

        alert(
          data.message ||
          'Sending failed'
        )

        return

      }

      alert(
        `Campaign sent successfully using ${carrier}`
      )

    } catch (error: any) {

      console.error(error)

      alert(error.message)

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

            Mailing Operations

          </h1>

          <hr />

          {/* CAMPAIGN */}

          <h2>

            Campaign

          </h2>

          <input
            type="text"
            value={campaignName}
            onChange={(e) =>
              setCampaignName(
                e.target.value
              )
            }
          />

          <br />
          <br />

          <select
            value={carrier}
            onChange={(e) =>
              setCarrier(
                e.target.value
              )
            }
          >

            <option>
              PostGrid
            </option>

            <option>
              Mailform
            </option>

            <option>
              Click2Mail
            </option>

            <option>
              Lob
            </option>

          </select>

          <br />
          <br />

          <select
            value={mailClass}
            onChange={(e) =>
              setMailClass(
                e.target.value
              )
            }
          >

            <option>
              First Class
            </option>

            <option>
              Standard Mail
            </option>

            <option>
              Priority
            </option>

          </select>

          <hr />

          {/* TEMPLATE */}

          <h2>

            Templates

          </h2>

          <select
            value={selectedTemplate}
            onChange={(e) => {

              setSelectedTemplate(
                e.target.value
              )

              applyTemplate(
                e.target.value
              )

            }}
          >

            <option value="">

              Select Template

            </option>

            {
              templates.map(
                (template) => (

                  <option
                    key={template.id}
                    value={template.id}
                  >

                    {template.name}

                  </option>

                )
              )
            }

          </select>

          <hr />

          {/* CSV */}

          <h2>

            Upload Contacts CSV

          </h2>

          <input
            type="file"
            accept=".csv"
            onChange={(e) => {

              if (
                e.target.files?.[0]
              ) {

                setFile(
                  e.target.files[0]
                )

              }

            }}
          />

          <br />
          <br />

          <button
            onClick={uploadCSV}
          >

            Upload CSV

          </button>

          <br />
          <br />

          <button
            onClick={
              validateContacts
            }
          >

            Validate Addresses

          </button>

          <hr />

          {/* VALIDATION RESULTS */}

          {
            validatedContacts.length > 0 && (

              <div>

                <h2>

                  Validation Results

                </h2>

                {
                  validatedContacts.map(

                    (item, index) => (

                      <div
                        key={index}
                        style={{
                          background:
                            item.valid
                              ? '#dcfce7'
                              : '#fee2e2',

                          padding: '15px',

                          marginBottom: '15px',

                          borderRadius: '10px'
                        }}
                      >

                        <p>

                          <strong>

                            {
                              item.original.first_name
                            }
                            {' '}
                            {
                              item.original.last_name
                            }

                          </strong>

                        </p>

                        <p>

                          Status:
                          {' '}

                          {
                            item.valid
                              ? 'Valid'
                              : 'Invalid'
                          }

                        </p>

                        {
                          item.corrected && (

                            <div>

                              <p>

                                Corrected Address:

                              </p>

                              <p>

                                {
                                  item.corrected.address
                                }

                              </p>

                              <p>

                                {
                                  item.corrected.city
                                }
                                ,
                                {' '}
                                {
                                  item.corrected.state
                                }
                                {' '}
                                {
                                  item.corrected.zip
                                }

                              </p>

                            </div>

                          )
                        }

                      </div>

                    )

                  )
                }

              </div>

            )
          }

          <hr />

          {/* TEMPLATE EDITOR */}

          <h2>

            Letter Template

          </h2>

          <textarea
            value={template}
            onChange={(e) =>
              setTemplate(
                e.target.value
              )
            }
            rows={12}
            style={{
              width: '100%'
            }}
          />

          <br />
          <br />

          <button
            onClick={
              generateLetters
            }
          >

            Generate Letters

          </button>

          <br />
          <br />

          <button
            onClick={
              generateAllPDFs
            }
          >

            Generate PDFs

          </button>

          <br />
          <br />

          <button
            onClick={
              saveCampaign
            }
          >

            Save Campaign

          </button>

          <br />
          <br />

          <button
            onClick={
              sendCampaignNow
            }
          >

            Send Campaign

          </button>

          <hr />

          {/* GENERATED LETTERS */}

          <h2>

            Generated Letters

          </h2>

          {
            generatedLetters.map(

              (letter, index) => (

                <div
                  key={index}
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

                  <strong>

                    {
                      letter.contact
                        .first_name
                    }
                    {' '}
                    {
                      letter.contact
                        .last_name
                    }

                  </strong>

                  <br />
                  <br />

                  <div
                    style={{
                      whiteSpace:
                        'pre-wrap'
                    }}
                  >

                    {
                      letter.content
                    }

                  </div>

                  {
                    letter.pdfUrl && (

                      <div
                        style={{
                          marginTop:
                            '20px'
                        }}
                      >

                        <a
                          href={
                            letter.pdfUrl
                          }
                          target="_blank"
                        >

                          Download PDF

                        </a>

                      </div>

                    )
                  }

                </div>

              )

            )
          }

        </div>

      </div>

    </ProtectedRoute>

  )

}