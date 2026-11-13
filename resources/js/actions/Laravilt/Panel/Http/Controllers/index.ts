import LocaleController from './LocaleController'
import SelectOptionsController from './SelectOptionsController'
import InvitationController from './InvitationController'

const Controllers = {
    LocaleController: Object.assign(LocaleController, LocaleController),
    SelectOptionsController: Object.assign(SelectOptionsController, SelectOptionsController),
    InvitationController: Object.assign(InvitationController, InvitationController),
}

export default Controllers