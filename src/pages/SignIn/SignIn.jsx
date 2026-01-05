import "./SignIn.css"
import { Link } from "react-router-dom"
import logo from "../../img/logo1.png"

const inInp = [
    {
        label:"Email",
        icon:<i class='bxr  bx-envelope'></i>,
        type:"text",
        placeholder:"your@email.com"
    },
    {
        label:"Password",
        icon:<i class='bxr  bx-lock'></i> ,
        type:"password",
        placeholder:"•••••••"
    }
]

const SignIn = () => {
    return (
        <>
            <section className="signIn">
                <div className="container"> 
                    <Link to="/" className="logo_link"><img src={logo} alt="logo" className="logo" /><span>Fav Beat</span></Link>
                    <div className="in_card">
                        <h3 className="in_title">Welcome Back</h3>
                        <p className="in_text">Sign in to continue to your music</p>
                        <div className="inP_card">
                            <label htmlFor=""></label>
                            <input type="text" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default SignIn