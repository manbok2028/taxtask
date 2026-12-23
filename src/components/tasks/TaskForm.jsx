import { useState } from 'react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { validateTask } from '../../lib/validate'

const TAX_TYPES = ['부가가치세', '원천세', '종합소득세', '법인세', '양도소득세', '상속세', '증여세']
const STATUSES = ['대기', '진행', '완료']

const EMPTY_VALUES = {
  title: '',
  client_name: '',
  tax_type: TAX_TYPES[0],
  due_date: '',
  status: STATUSES[0],
  memo: '',
}

function TaskForm({ initialValues = EMPTY_VALUES, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateTask(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    setSubmitError('')
    try {
      await onSubmit(values)
    } catch {
      setSubmitError('저장에 실패했습니다. 다시 시도하세요.')
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {submitError && <p role="alert">{submitError}</p>}
      <Input id="title" label="업무명 " value={values.title} onChange={handleChange} error={errors.title} />
      <Input id="client_name" label="고객명(가상) " value={values.client_name} onChange={handleChange} error={errors.client_name} />
      <Select id="tax_type" label="세목 " options={TAX_TYPES} value={values.tax_type} onChange={handleChange} />
      <Input id="due_date" label="신고기한 " type="date" value={values.due_date} onChange={handleChange} error={errors.due_date} />
      <Select id="status" label="상태 " options={STATUSES} value={values.status} onChange={handleChange} />
      <div>
        <label htmlFor="memo">메모 </label>
        <textarea id="memo" name="memo" value={values.memo} onChange={handleChange} />
      </div>
      <Button type="submit" loading={submitting}>
        {submitLabel}
      </Button>
    </form>
  )
}

export default TaskForm