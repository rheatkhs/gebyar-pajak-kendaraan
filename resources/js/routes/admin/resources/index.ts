import activityLog from './activity-log'
import drawLog from './draw-log'
import participant from './participant'
import prize from './prize'
import user from './user'
import winner from './winner'

const resources = {
    activityLog: Object.assign(activityLog, activityLog),
    drawLog: Object.assign(drawLog, drawLog),
    participant: Object.assign(participant, participant),
    prize: Object.assign(prize, prize),
    user: Object.assign(user, user),
    winner: Object.assign(winner, winner),
}

export default resources