import TwoFactorChallenge from './TwoFactorChallenge'
import TwoFactorRecovery from './TwoFactorRecovery'

const Auth = {
    TwoFactorChallenge: Object.assign(TwoFactorChallenge, TwoFactorChallenge),
    TwoFactorRecovery: Object.assign(TwoFactorRecovery, TwoFactorRecovery),
}

export default Auth