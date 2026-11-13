import PasskeyController from './PasskeyController'
import MagicLinkController from './MagicLinkController'

const Controllers = {
    PasskeyController: Object.assign(PasskeyController, PasskeyController),
    MagicLinkController: Object.assign(MagicLinkController, MagicLinkController),
}

export default Controllers