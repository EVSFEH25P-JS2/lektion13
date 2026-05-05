import { useState, useEffect } from 'react'

export default function UserList({ users, search }) {
  const [filteredUsers, setFilteredUsers] = useState([])
  const [count, setCount] = useState(0)

  useEffect(() => {
    const next = users.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    )
    setFilteredUsers(next)
  }, [users, search])

  useEffect(() => {
    setCount(filteredUsers.length)
  }, [filteredUsers])

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <p>
        {count} users matching &quot;{search}&quot;
      </p>
      <ul>
        {filteredUsers.map((u) => (
          <li key={u.id}>{u.name}</li>
        ))}
      </ul>
    </div>
  )
}
