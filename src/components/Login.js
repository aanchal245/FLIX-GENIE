import { useState , useRef} from 'react';
import Header from './Header';
import { checkValidate } from '../utils/validate';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, auth } from "../utils/firebase";
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { BG_URL, USER_AVATAR } from '../utils/constants';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  
  const [isSignInForm , setIsSignInForm] = useState(true);
  const [errormessage , setErrorMessage] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null);


  const handleValidate = () =>{
    // Proceed even if `auth` is null — wrappers support mock auth in development.

    //Validate the form data
    const message = checkValidate(email.current.value, password.current.value);
    
    // console.log(name.current.value);
    // console.log(email.current.value);
    // console.log(password.current.value);
    // console.log(message);

    setErrorMessage(message);

    if(message) return;

    if(!isSignInForm){
      //SignUpLogic

          createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
          .then((userCredential) => {
            // Signed up 
            // User Object
            const user = userCredential.user;
            updateProfile(user, {
              displayName: name.current.value,
              photoURL: USER_AVATAR,
            }).then(() => {
              // Profile updated!
              // Use the `user` object returned by createUserWithEmailAndPassword so mock and real flows work
              const {uid , email: userEmail , displayName , photoURL } = user;
              dispatch(addUser({uid : uid , email : userEmail , displayName : displayName , photoURL: photoURL}));
              navigate("/browse");
            }).catch((error) => {
              setErrorMessage(error.message);
            }); 
          })

          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            setErrorMessage(errorCode + "-" + errorMessage);
          });
      } else {
        //SignInLogic

          signInWithEmailAndPassword(auth, email.current.value, password.current.value)
          .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            const { uid, email: userEmail, displayName, photoURL } = user;
            dispatch(addUser({ uid, email: userEmail, displayName, photoURL }));
            navigate("/browse");
            // console.log(user);
          })
          .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            setErrorMessage(errorCode + " " + errorMessage);
          });
      }
  }

  const handleSignIn = () => {
    setIsSignInForm(!isSignInForm);
  };


  return (
    <div className="relative min-h-screen bg-black">
      <div className='absolute inset-0'>
        <img
          className="w-full h-full object-cover"
          src={BG_URL}
          alt="Background Page"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <Header />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <form
          onSubmit={(e) => e.preventDefault()}
          className='w-full max-w-md p-10 bg-black/80 text-white rounded-lg shadow-xl'
        >

        <h1 className='font-bold text-3xl py-4'>
            {isSignInForm ? "Sign In" : "Sign Up" }
        </h1>

        {
          !isSignInForm && 
              (<input ref={name} type="text" placeholder='Full Name' className='p-4 my-4 w-full bg-gray-700' />) 
        }
        <input
            ref={email} 
            type="text" 
            placeholder='Email Address' 
            className='p-4 my-4 w-full bg-gray-700' 
        />
        <input 
            ref={password}
            type="password" 
            placeholder='Password' 
            className='p-4 my-4 w-full bg-gray-700' 
        />

        <p className='text-red-500 font-bold text-lg py-2'>{errormessage}</p>

        <button 
            className='p-4 my-6 bg-red-700 w-full rounded-lg' 
            onClick = {handleValidate}
          >   
            {isSignInForm ? "Sign In" : "Sign Up" }
        </button>
        <p 
            className='py-4 cursor-pointer' 
            onClick={handleSignIn}>

              {isSignInForm ? "New to Netflix? Sign Up Now !!" : "Already a User? Sign In Now !!"}
        </p>
      </form>
    </div>
  </div>
  );
};

export default Login;