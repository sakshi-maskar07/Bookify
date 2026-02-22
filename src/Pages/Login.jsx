import React ,{useState,useEffect} from "react";
import { useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useFirebaseContext} from "../context/Firebase";

const LoginPage = () =>{
      const firebase = useFirebaseContext();

      const[email,setEmail] = useState('');
      const[password,setPassword] = useState('');
      const navigate = useNavigate()

      useEffect (()=>{
        if (firebase.isLoggedIn){
            //navigate to Home page
            navigate('/');
        }
      },[firebase])

      const handleSumbit = async(e) =>{
          e.preventDefault();
          console.log('Login in a user...')
          const result = await firebase.singinUserWithEmailAndPass(email,password)
          console.log('Successfull!!',result)
      }

      console.log(firebase)
     return(
      <div className="container mt-5">
            <Form onSubmit={handleSumbit}>
                  <Form.Group className="mb-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                              <Form.Control onChange ={e => setEmail (e.target.value)} value={email} type="email" placeholder="Enter email" />
                            
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                     <Form.Control onChange={e => setPassword(e.target.value)}  value={password} type="password" placeholder="Password" />
                  </Form.Group>
      <Button variant="primary" type="submit">
        Login
      </Button>
    </Form>
     <h1 className="mt-5 mb-5">OR</h1> 
     <Button onClick={firebase.signinWithGoogle} variant="danger">Sign in with Google</Button>
</div>
)
}
export default LoginPage;