import React, { useEffect, useState } from 'react';
import '../UserStyles/Form.css';
import PageTitle from '../components/PageTitle';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { removeError, removeSuccess, updateProfile } from '../features/user/userSlice.js';
import Loader from '../components/Loader';


const UpdateProfile = () => {
    const { loading, error, user, success, message } = useSelector(state => state.user)
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [avatar, setAvatar] = useState("");
    const [avatarPreview, setAvatarPreview] = useState("./images/profile.png");
    const profileImageUpdate = (e) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (reader.readyState === 2) {
                setAvatarPreview(reader.result)
                setAvatar(reader.result)
            }
        }
        reader.onerror = () => {
            toast.error("Error reading file")
        }
        reader.readAsDataURL(e.target.files[0]);
    }

    const updateSubmit = (e) => {
        e.preventDefault();
        const myForm = new FormData()
        myForm.set('name', name)
        myForm.set('email', email)
        myForm.set('avatar', avatar)
        dispatch(updateProfile(myForm))
    }

    useEffect(() => {
        if (error) {
            toast.error(error, { position: 'top-center', autoClose: 3000 })
            dispatch(removeError())
        }
    }, [dispatch, error])

    //----------------------
    useEffect(() => {
        if (user) {
            setName(user.name || "");
            setEmail(user.email || "");
            setAvatarPreview(user.avatar?.url || "./images/profile.png");
        }
    }, [user]);
    //----------------------

    useEffect(() => {
        if (success) {
            toast.success(message, { position: 'top-center', autoClose: 3000 })
            dispatch(removeSuccess())
            navigate("/profile")
        }
    }, [dispatch, success])

    return (
        <>
            {loading ? (<Loader />) : (<>
                <PageTitle title="Profile Update" />
                <Navbar />
                <div className='container update-container'>
                    <div className='form-content'>
                        <form className='form' encType='multipart/form-data' onSubmit={updateSubmit}>
                            <h2>Update Profile</h2>
                            <div className='input-group avatar-group'>
                                <input type='file' className='file-input' accept='image/*' name='avatar' onChange={profileImageUpdate} />
                                <img src={avatarPreview} alt='Profile Picture' className='avatar' />
                            </div>
                            <div className='input-group'>
                                <input type='text' name='name' value={name} onChange={(e) => setName(e.target.value)} required/>
                            </div>
                            <div className='input-group'>
                                <input type='email' name='email' value={email} onChange={(e) => setEmail(e.target.value)} required/>
                            </div>
                            <button className='authBtn'>Update</button>
                        </form>
                    </div>
                </div>
                <Footer />
            </>)}
        </>
    )
}

export default UpdateProfile
