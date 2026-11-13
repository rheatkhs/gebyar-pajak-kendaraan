import ActivityLog from './ActivityLog'
import DrawLog from './DrawLog'
import Participant from './Participant'
import Prize from './Prize'
import User from './User'
import Winner from './Winner'

const Resources = {
    ActivityLog: Object.assign(ActivityLog, ActivityLog),
    DrawLog: Object.assign(DrawLog, DrawLog),
    Participant: Object.assign(Participant, Participant),
    Prize: Object.assign(Prize, Prize),
    User: Object.assign(User, User),
    Winner: Object.assign(Winner, Winner),
}

export default Resources