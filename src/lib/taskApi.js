import { supabase } from './supabase'

export async function fetchTasks() {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('due_date', { ascending: true })

  if (error) throw error
  return data
}

export async function fetchTask(id) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error
  return data
}  export async function createTask(values) {
  const { data, error } = await supabase
    .from('tasks')
    .insert(values)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTask(id, values) {
  const { data, error } = await supabase
    .from('tasks')
    .update(values)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}  export async function deleteTask(id) {
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
}