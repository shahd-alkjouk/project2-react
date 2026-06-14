import React, { useState } from 'react'
import Navparr from './Navparr'
import Navpar2 from './Navpar2'
import { Container, Row, Col } from 'react-bootstrap'
import { BsEyeFill } from "react-icons/bs";
import { BsEyeSlashFill } from "react-icons/bs";
import Foter from './Foter';

const Join = () => {

  const [registerData, setRegisterData] = useState(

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

    const [isLoading, setIsLoading] = useState(false)

    const [registerSuccess, setRegisterSuccess] = useState()

    const [showHide, setShowHide] = useState({
        "pass": 'password',
        "confirm" : 'password'
    })

    const [passValue, setPassValue] = useState({
        "pass": '',
        "confirm" : ''
    })

    const callAPI = () => {

        setError(null)

        setIsLoading(true)

        fetch('https://tamkeen-dev.com/api/user/registerpass?_format=json', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(registerData)
        })
            .then((res) => {
                if (!res.ok) {
                    return res.json().then((serverError) => { throw new Error(serverError.message) })
                } else {
                    return res.json()
                }

            })
            .then((data) => {
                console.log(data)

                setRegisterSuccess(data.name[0].value)
            })
            .catch((err) => {
                console.log(err)
                setError( err.message ) 
            })
            .finally(() => {
                console.log('Ended')

                setIsLoading(false)
            })
    }

    if(registerSuccess) {
        return (
            <>
            <Navparr/>
            <Navpar2/>
            <h1>Hello {registerSuccess}, check your registered email for activation</h1></>
        )
    }

  return (
    <>
       <Navparr/>
       <Navpar2/>
       <div className="bg-color-p1p1">
            
             <div>
            <Container>
                <Row>

                    <Col lg={{ span: 6, offset: 3 }}>
                        <h1 className='mt-5'>Create new user</h1>

                        <br />
                        {
                        error ?
                        <div className='alert alert-warning'>{error}</div>
                        :
                        ''
                        }
                        <form
                            onSubmit={(e) => {
                                e.preventDefault()
                                callAPI()
                            }}
                        > 
                            <div className='mb-3'>
                                <input
                                    type="text"
                                    placeholder='Username'
                                    className='form-control'

                                    required

                                    onInput={(e) => {

                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "name": {
                                                    "value": e.target.value
                                                }
                                            }
                                        )

                                    }}
                                />
                            </div>

                            {
                                registerData.name.value && 
                                registerData.name.value.length < 4 ?

                                <div className='alert alert-danger'>
                                    username must be more than 3 characters
                                </div>
                                :
                                ""
                            }
                            <div className='mb-3'>
                                <input
                                    type="text"
                                    placeholder='First Name'
                                    className='form-control'

                                    required

                                    onInput={(e) => {
                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "field_name": {

                                                    "value": e.target.value
                                                }
                                            }
                                        )
                                    }}
                                />
                            </div>
                            <div className='mb-3'>
                                <input
                                    type="text"
                                    placeholder='Last Name'
                                    className='form-control'

                                    required

                                    onInput={(e) => {
                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "field_surname": {
                                                    "value": e.target.value
                                                }
                                            }
                                        )
                                    }}
                                />
                            </div>
                            <div className='mb-3'>
                                <input
                                    type="email"
                                    placeholder='example@email.com'
                                    className='form-control'

                                    required

                                    onInput={(e) => {
                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "mail": {
                                                    "value": e.target.value
                                                }
                                            }
                                        )
                                    }}
                                />
                            </div>
                            <div className='mb-3'>
                                <input
                                    type="text"
                                    placeholder='ex: 0955 000 000'
                                    className='form-control'

                                    onInput={(e) => {
                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "field_mobile": {
                                                    "value": e.target.value
                                                }
                                            }
                                        )
                                    }}
                                />
                            </div>
                            <div className='mb-3'>
                                <select
                                    id="gender"
                                    className='form-select'
                                    onChange={(e) => {
                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "field_gender": {
                                                    "target_id": e.target.value
                                                }
                                            }
                                        )
                                    }}
                                >
                                    <option value="9">Male</option>
                                    <option value="10">Female</option>
                                </select>
                            </div>
                            <div className='mb-3 position-relative'>
                                <input
                                    type={showHide.pass}
                                    placeholder='Password'
                                    className='form-control'

                                    required

                                    onInput={(e) => {
                                        setRegisterData(
                                            {
                                                ...registerData,
                                                "pass": {
                                                    "value": e.target.value
                                                }
                                            }
                                        )

                                        setPassValue({
                                            ...passValue,
                                            'pass': e.target.value
                                        })
                                    }}
                                />

                                <button className='position-absolute top-0 end-0 border-0' type='button' onClick={
                                    ()=>{
                                        setShowHide( 
                                            {
                                                ...showHide,
                                                'pass': showHide.pass == 'password' ? 'text' : 'password'
                                            }
                                        )
                                    }}>

                                    {
                                        showHide.pass == 'password' ?
                                        <BsEyeFill />
                                        :
                                        <BsEyeSlashFill />
                                    }
                                    
                                    

                                </button>
                            </div>

                            <div className='mb-3 position-relative'>
                                <input
                                    type={showHide.confirm}
                                    placeholder='Confirm Password'
                                    className='form-control'

                                    required

                                    onInput={(e) => {
                                        setPassValue({
                                            ...passValue,
                                            'confirm': e.target.value
                                        })
                                    }}
                                />

                                <button className='position-absolute top-0 end-0 border-0' type='button' onClick={
                                    ()=>{
                                        setShowHide( 

                                            {
                                                ...showHide,
                                                'confirm': showHide.confirm == 'password' ? 'text' : 'password'
                                            }
                                        )
                                    }}>

                                    {
                                        showHide.confirm == 'password' ?
                                        <BsEyeFill />
                                        :
                                        <BsEyeSlashFill />
                                    }
                                    
                                    

                                </button>
                            </div>

                            { 
                                passValue.confirm
                                ?
                                
                                    passValue.confirm !== passValue.pass
                                    ?
                                    'كلمة المرور غير متطابقة'
                                    :
                                    "كلمة المرور متطابقة"
                                
                                :

                                ''

                            }



                            <div className='mb-3'>
                                <button className='w-100 btn btn-secondary' 
                                disabled={isLoading || registerData.name.value.length < 4}
                                >
                                    {
                                        isLoading ?

                                        <i>Creating in progress</i>

                                        :

                                        'Create new user'
                                    }
                                </button>
                            </div>
                        </form>
                    </Col>
                </Row>
            </Container>
        </div>

       </div>
       <Foter/>
    </>
  )
}

export default Join