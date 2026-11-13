import OperatorController from './OperatorController'
import StageController from './StageController'

const Controllers = {
    OperatorController: Object.assign(OperatorController, OperatorController),
    StageController: Object.assign(StageController, StageController),
}

export default Controllers