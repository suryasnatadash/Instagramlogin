import React,{useState} from 'react';
import instagramLogoImage from '../assets/instagram1.png';
import googlePlayImage from '../assets/google-play-store.png';
import appStoreImage from '../assets/App_Store_logo.png';
import facebookImage from '../assets/facebook.png';
import '../App';
const Login = () => {
const [userName, setUserName] = useState('');
const [password, setPassword] = useState('');
const loginHandler = ()=> {
    alert("working");
}
    return (
        <div className='login-container'>
            <div className='box-1'>
                <div className='box-1-logo'>
                    <img src={instagramLogoImage} alt="#" className="instagram-logo" />
                </div>
                <div className='input-box'>
                    <input type="text"  placeholder=' Phone number, username, or email address' 
                    value={userName} 
                    onChange={(e)=>setUserName(e.target.value)} />
                </div>
                <div className='input-box'>
                    <input type="password" placeholder=' Password'
                    value={password} 
                    onChange={(e)=>setPassword(e.target.value)} />
                </div>

                <div className='login-button-box'>
                    <button className='login-button' onClick={loginHandler}>Login</button>
                </div>
                <div className='lines-box'>
                    <div className='line-1'></div>
                    <div className='or-box'>OR</div>
                    <div className='line-2'></div>
                </div>
                <div className='fb-box'>
                    <span><img src={facebookImage} alt="#" className='fb-logo'/></span>
                    <p className='fb-link'>Log in with Facebook</p>
                </div>
                <div className="forgot-password">
                    <p className='forgot-password-link'>Forgotten your password?</p>
                </div>
            </div>
            <div className='box-2'>
                <p>Don't have an account? <span className="Sign-up-span">Sign up</span></p> 
            </div>
            <div className='get-app-box'>
                <p>Get the app.</p>
            </div>
            <div className='app-store-google-play-box'>
                <img src={appStoreImage} alt="#" className="App_Store_Image" />
                <img src={googlePlayImage} alt="#" className="googleplaystore" />    
            </div>
        </div>
    )
}

export default Login;
