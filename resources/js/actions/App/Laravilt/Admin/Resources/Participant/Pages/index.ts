import ListParticipant from './ListParticipant'
import CreateParticipant from './CreateParticipant'
import EditParticipant from './EditParticipant'
import ViewParticipant from './ViewParticipant'

const Pages = {
    ListParticipant: Object.assign(ListParticipant, ListParticipant),
    CreateParticipant: Object.assign(CreateParticipant, CreateParticipant),
    EditParticipant: Object.assign(EditParticipant, EditParticipant),
    ViewParticipant: Object.assign(ViewParticipant, ViewParticipant),
}

export default Pages