import Dashboard from './Dashboard'
import Operator from './Operator'
import Stage from './Stage'

const Pages = {
    Dashboard: Object.assign(Dashboard, Dashboard),
    Operator: Object.assign(Operator, Operator),
    Stage: Object.assign(Stage, Stage),
}

export default Pages