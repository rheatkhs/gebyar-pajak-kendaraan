import drawLog from './draw-log'
import participant from './participant'
import prize from './prize'
import winner from './winner'
const resources = {
    drawLog: Object.assign(drawLog, drawLog),
participant: Object.assign(participant, participant),
prize: Object.assign(prize, prize),
winner: Object.assign(winner, winner),
}

export default resources