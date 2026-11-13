import Login from './Login'
import ForgotPassword from './ForgotPassword'
import ResetPassword from './ResetPassword'
import SetPassword from './SetPassword'
import Auth from './Auth'
import Profile from './Profile'

const Pages = {
    Login: Object.assign(Login, Login),
    ForgotPassword: Object.assign(ForgotPassword, ForgotPassword),
    ResetPassword: Object.assign(ResetPassword, ResetPassword),
    SetPassword: Object.assign(SetPassword, SetPassword),
    Auth: Object.assign(Auth, Auth),
    Profile: Object.assign(Profile, Profile),
}

export default Pages