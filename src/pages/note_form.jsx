import React from 'react'
import FormNote from '../components/Fragments/FormNote'

const NoteFormPage = ({ edit = false }) => {
  return (
    <div>
        <FormNote edit={edit} />
    </div>
  )
}

export default NoteFormPage
