import React, { useEffect } from 'react';
import '../UserStyles/Form.css';
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removeError, removeSuccess, resetPassword } from '../features/user/userSlice';
import { toast } from 'react-toastify';

function ResetPassword() {
    const {loading,error,success} = useSelector(state=>state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const {token} = useParams();

    const resetPasswordSubmit=(e)=>{
        e.preventDefault();
        const data={
            password:password,
            confirmPassword:confirmPassword
        }
        console.log(data)
        dispatch(resetPassword({token:token,userData:data}))
    }

     useEffect(() => {
            if (error) {
                toast.error(error, { position: 'top-center', autoClose: 3000 })
                dispatch(removeError())
            }
        }, [dispatch, error])
    
        useEffect(() => {
            if (success) {
                toast.success('Password Reset successful ! Please Login to continue', { position: 'top-center', autoClose: 3000 })
                dispatch(removeSuccess())
                navigate("/login")
            }
        }, [dispatch, success])

    return (
        <>
            <PageTitle title="Reset Password" />
            <Navbar />
            <div className='container update-container'>
                <div className='form-content'>
                    <form className='form' onSubmit={resetPasswordSubmit}>
                        <h2>Reset Password</h2>
                        <div className='input-group'>
                            <input type='password' placeholder='New Password' name='NewPassword' value={password} onChange={(e) => setPassword(e.target.value)} />
                            <input type='password' placeholder='Confirm Password' name='ConfirmPassword' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                        </div>
                        <button className='authBtn'>Reset Password</button>
                    </form>
                </div>
            </div >
            <Footer />
        </>
    )
}

export default ResetPassword
