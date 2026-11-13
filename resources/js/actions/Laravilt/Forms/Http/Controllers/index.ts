import FileUploadController from './FileUploadController'
import ReactiveFieldController from './ReactiveFieldController'

const Controllers = {
    FileUploadController: Object.assign(FileUploadController, FileUploadController),
    ReactiveFieldController: Object.assign(ReactiveFieldController, ReactiveFieldController),
}

export default Controllers