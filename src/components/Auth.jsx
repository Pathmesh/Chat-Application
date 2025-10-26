import {auth,provider} from "../firebase-config.js";
import {signInWithPopup} from "firebase/auth";
import Cookies from 'universal-cookie';
const cookies = new Cookies();

export const Auth = (props) =>{

    const {setIsAuth} = props;
    const signInWithGoogle = async () => {
        try{
       const result =  await signInWithPopup(auth,provider);
       console.log(result);
       cookies.set("auth-token",result.user.refreshToken);
       setIsAuth(true);
        }catch(err){
            console.error(err);
        }
    };
    return <div className="auth">
        <p>Sign In with your Google To continue</p>
        <button onClick={signInWithGoogle}>Sign In With Google</button>
    </div>
};