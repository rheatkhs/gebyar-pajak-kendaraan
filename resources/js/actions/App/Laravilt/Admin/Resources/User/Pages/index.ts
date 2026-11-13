import ListUser from './ListUser'
import CreateUser from './CreateUser'
import EditUser from './EditUser'
import ViewUser from './ViewUser'

const Pages = {
    ListUser: Object.assign(ListUser, ListUser),
    CreateUser: Object.assign(CreateUser, CreateUser),
    EditUser: Object.assign(EditUser, EditUser),
    ViewUser: Object.assign(ViewUser, ViewUser),
}

export default Pages