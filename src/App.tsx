import  Layout  from './Layout';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import NoteDetail from "./pages/NoteDetail";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import { useEffect, useState } from 'react';
import { useCurrentUserStore } from './pages/cuurennt-user.state';
import { authRepository } from './module/auth/repository';

function App() {
  const [isLoading,setIsLoading] = useState(true)
  const currentUserStore = useCurrentUserStore()

  useEffect(()=>{
    setSession()
    // Signout()
  },[])

  const setSession = async () => {
    const currentUser = await authRepository.getCurrentUser()
    currentUserStore.set(currentUser)
    console.log("setSession")
    console.log(currentUser)
    setIsLoading(false)
  }

  const Signout = async () => {
    await authRepository.signout()
  }

  if(isLoading) return <div></div> //currentUserがない状態でLayoutで リダイレクトさせない
  console.log("isLoading")
  console.log(isLoading)

  return (
    <BrowserRouter>
      <div className = 'h-full'>
        <Routes>
          <Route path = '/' element = {<Layout />}>
            <Route index element = {<Home />}/>
            <Route path = '/notes/:id' element = {<NoteDetail />}/>
          </Route>
          {/* <Route path = '/' element = {<Home />}/> */}
          <Route path = '/signin' element = {<Signin />}/>
          <Route path = '/signup' element = {<Signup />}/>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
