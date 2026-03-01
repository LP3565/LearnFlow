import { Form, Input, Select } from 'antd'

const Search = () => {
  return (
    <Form>
      <Form.Item name='title'>
        <Input placeholder='Title' />
      </Form.Item>
      <Form.Item name='tags'>
        <Select options={[]} />
      </Form.Item>
      <Form.Item name='difficulty'>
        <Select options={[]} />
      </Form.Item>
      <Form.Item name='type'>
        <Select options={[]} />
      </Form.Item>
    </Form>
  )
}

export default Search
