
import { useState,useEffect, useMemo } from 'react'

export default function UserProfile({username}) {
    const[user,setUser] = useState(null)

    useEffect(()=>{

        async function fetchUser() {
           const response = await fetch(`https://api.github.com/users/${username}`) 
           const data = await response.json()
           console.log(data)
           setUser(data)
        }
        fetchUser()
    },[username])

   const value = useMemo(()=>{
           return (user?.followers/user?.following)
   },[user])


if (!user) return <p className="text-center mt-10 text-gray-500">Loading...</p>;
  return (
    <>
  <div className="max-w-md mx-auto mt-10 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
    <img 
  src={user?.avatar_url} 
  alt={user?.login}
  className="w-24 h-24 rounded-full mx-auto mb-4"
/>
    
    <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
      {user?.login}
    </h1>

   
    <div className="grid grid-cols-2 gap-4 text-center">
      
      <div className="bg-blue-50 rounded-xl p-4">
        <p className="text-sm text-gray-500">Followers</p>
        <p className="text-xl font-semibold text-blue-600">
          {user?.followers}
        </p>
      </div>

      <div className="bg-purple-50 rounded-xl p-4">
        <p className="text-sm text-gray-500">Following</p>
        <p className="text-xl font-semibold text-purple-600">
          {user?.following}
        </p>
      </div>

    </div>

   
    <div className="mt-6 bg-gray-50 rounded-xl p-3 text-center">
      <p className="text-sm text-gray-500 mb-1">Repositories</p>
      <a
        href={`https://github.com/${user?.login}?tab=repositories`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:underline break-all"
      >
        View Repos
      </a>
    </div>
      <div>
        <h1>{user.login} has a followers to following ratio {value} </h1>
      </div>
  </div>
</>
  )
}
