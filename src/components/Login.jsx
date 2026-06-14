import React, { useState } from 'react'
import { Col, Container, Form, Row } from 'react-bootstrap'

const Login = () => {

    const [loginData,setloginData]= useState(
        {
            "name": {
                "value": ""
            }, 
            "field_name": {
                "value": ""
            },
            "field_surname": {
                "value": ""
            },
            "mail": {
                "value": ""
            },
            "field_mobile": {
                "value": ""
            },
            "field_gender": {
                "target_id": 9
            },
            "pass": {
                "value": ""
            }
        }
    )

    
    const [error, setError] = useState()

    const [loading, setLoading] = useState(false)



    const AllAPI = ()=>{

        setError(null)
        setLoading(true)

        fetch(`https://tamkeen-dev.com/api/user/login?_format=json`,{
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            }, 
            body:JSON.stringify( setloginData)
        })
        .then ((res)=>{
            if (!res.ok) {
                return res.json() .then((serverError)=>{
                    throw new Error(serverError.massage)
                })
            }
            return res.json()
        })
        .then ((data)=>{
            // console.log(data)
            setloginData(data)
        })
        .catch((err)=>{
            console.log(err)
            setError(err.massage)
        })
        .finally(()=>{
             setLoading(false)
        })
    }

  return (
    <div>
        <Container>
            <Row>
                
                <Col lg={{ span: 6, offset: 3 }}>
                    <h1 className='mt-5'>Log IN</h1>

                    <br />

                    

                    <form 
                        onSubmit={(e)=>{
                            e.preventDefault()
                            AllAPI()
                        }}
                    >
                        <div className='mb-3'>
                            <input 
                            type="text"
                            placeholder='Username'
                            className='form-control'

                            onInput={(e)=>{

                                setLoginData(
                                    {
                                        ...loginData,
                                        'name': e.target.value
                                        
                                    }
                                )

                            }}
                            />
                        </div>
                        <div className='mb-3'>
                            <input 
                            type="password"
                            placeholder='******'
                            className='form-control'
                            required

                            onInput={(e)=>{

                                setLoginData(
                                    {
                                        ...loginData,
                                        'pass': e.target.value
                                    }
                                )

                            }}
                            />
                        </div>
                        
                        {
                            error ? 
                            <div className='mb-3 alert alert-warning'>
                                {error}
                            </div>
                            :
                            ''
                        }
                        
                        
                        <div className='mb-3'>
                            <button className='w-100 btn btn-secondary'
                            disabled={loading || loginData.name.length < 3 || loginData.pass.length < 6 }
                            >
                                
                                {
                                    loading ?
                                    <i>Logging in...</i>
                                    :
                                    'Login'
                                }


                            </button>
                        </div>
                    </form>
                </Col>
            </Row>
        </Container>
    </div>
  )
}

export default Login