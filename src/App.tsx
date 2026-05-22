import { useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  useEffect(() => {
    const test = async () => {
      const { data, error } = await supabase
        .from('non_existing_table')
        .select('*')

      console.log('DATA:', data)
      console.log('ERROR:', error?.message)
    }

    test()
  }, [])

  return <div>Testing Supabase...</div>
}

export default App