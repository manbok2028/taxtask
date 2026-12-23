import Input from '../ui/Input'
import Select from '../ui/Select'

function TaskFilter({ filters, taxTypes, onChange }) {
  return (
    <div>
      <Input id="keyword" label="고객명 검색 " value={filters.keyword} onChange={onChange} />
      <Select id="tax_type" label="세목 " options={['전체', ...taxTypes]} value={filters.tax_type} onChange={onChange} />
      <Select id="status" label="상태 " options={['전체', '대기', '진행', '완료']} value={filters.status} onChange={onChange} />
    </div>
  )
}

export default TaskFilter