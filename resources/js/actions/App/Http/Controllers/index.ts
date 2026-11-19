import OperatorController from './OperatorController'
import StageController from './StageController'
import BeritaAcaraController from './BeritaAcaraController'

const Controllers = {
    OperatorController: Object.assign(OperatorController, OperatorController),
    StageController: Object.assign(StageController, StageController),
    BeritaAcaraController: Object.assign(BeritaAcaraController, BeritaAcaraController),
}

export default Controllers