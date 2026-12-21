import { useState } from 'react'
import FormField from '@/components/FormField'
import { Modal, ModalForm } from '@/components/Modal'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

// Separate from ProjectForm so the fields start fresh each time the modal opens.
function ProjectFields({ project, onSave, onClose }) {
  const [name, setName] = useState(project?.name ?? '')
  const [description, setDescription] = useState(project?.description ?? '')
  const [nameError, setNameError] = useState('')

  function validate() {
    const error = name.trim() ? '' : 'Project name is required.'
    setNameError(error)
    return !error
  }

  return (
    <ModalForm
      validate={validate}
      onSubmit={() => onSave({ name: name.trim(), description: description.trim() })}
      onClose={onClose}
    >
      <FormField id="project-name" label="Name" required error={nameError}>
        <Input
          id="project-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? 'project-name-error' : undefined}
        />
      </FormField>
      <FormField id="project-description" label="Description">
        <Textarea
          id="project-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </FormField>
    </ModalForm>
  )
}

/** Adds a project, or edits one when `project` is given. */
export default function ProjectForm({ open, project, onSave, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={project ? 'Edit project' : 'New project'}
      description="Fields marked with * are required."
    >
      <ProjectFields project={project} onSave={onSave} onClose={onClose} />
    </Modal>
  )
}
