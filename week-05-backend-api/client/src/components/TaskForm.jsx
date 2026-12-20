import { useState } from 'react'
import FormField from '@/components/FormField'
import { Modal, ModalForm } from '@/components/Modal'
import OptionSelect from '@/components/OptionSelect'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { PRIORITIES, STATUSES } from '@/lib/tasks'

const NEW_TASK = {
  title: '',
  description: '',
  status: 'To Do',
  priority: 'Medium',
  dueDate: '',
}

// Separate from TaskForm so the fields start fresh each time the modal opens.
function TaskFields({ task, onSave, onClose }) {
  const [values, setValues] = useState({ ...NEW_TASK, ...task })
  const [titleError, setTitleError] = useState('')

  const setValue = (field, value) => setValues((current) => ({ ...current, [field]: value }))

  function validate() {
    const error = values.title.trim() ? '' : 'Task title is required.'
    setTitleError(error)
    return !error
  }

  function save() {
    const { title, description, status, priority, dueDate } = values
    return onSave({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      dueDate: dueDate || null,
    })
  }

  return (
    <ModalForm validate={validate} onSubmit={save} onClose={onClose}>
      <FormField id="task-title" label="Title" required error={titleError}>
        <Input
          id="task-title"
          value={values.title}
          onChange={(event) => setValue('title', event.target.value)}
          aria-invalid={Boolean(titleError)}
          aria-describedby={titleError ? 'task-title-error' : undefined}
        />
      </FormField>
      <FormField id="task-description" label="Description">
        <Textarea
          id="task-description"
          value={values.description}
          onChange={(event) => setValue('description', event.target.value)}
        />
      </FormField>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="task-status" label="Status">
          <OptionSelect
            id="task-status"
            className="w-full"
            options={STATUSES}
            value={values.status}
            onChange={(value) => setValue('status', value)}
          />
        </FormField>
        <FormField id="task-priority" label="Priority">
          <OptionSelect
            id="task-priority"
            className="w-full"
            options={PRIORITIES}
            value={values.priority}
            onChange={(value) => setValue('priority', value)}
          />
        </FormField>
      </div>
      <FormField id="task-due-date" label="Due date">
        <Input
          id="task-due-date"
          type="date"
          value={values.dueDate ?? ''}
          onChange={(event) => setValue('dueDate', event.target.value)}
        />
      </FormField>
    </ModalForm>
  )
}

/** Adds a task, or edits one when `task` is given. */
export default function TaskForm({ open, task, onSave, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={task ? 'Edit task' : 'New task'}
      description="Fields marked with * are required."
    >
      <TaskFields task={task} onSave={onSave} onClose={onClose} />
    </Modal>
  )
}
