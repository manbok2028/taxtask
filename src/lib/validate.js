export function validateTask(values) {
  const errors = {}

  if (!values.title.trim()) errors.title = '업무명을 입력하세요.'
  if (!values.client_name.trim()) errors.client_name = '고객명을 입력하세요.'
  if (!values.due_date) errors.due_date = '신고기한을 선택하세요.'

  return errors
}