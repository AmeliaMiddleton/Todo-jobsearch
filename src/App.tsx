import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

function App() {

  const [items, setItems] = useState<any[]>([])

  useEffect(() => {

    async function loadData() {

      const { data, error } = await supabase
        .from('products')
        .select('*')

      if (error) {
        console.log(error)
      } else {
        setItems(data)
      }
    }

    loadData()

  }, [])

  return (
    <div>
      <h1>Products</h1>

      {items.map(item => (
        <div key={item.id}>
          {item.name}
        </div>
      ))}
    </div>
  )
}

export default App