import * as ComponentCollapseLine from "../componentCollapseLine/runtime";
import * as ComponentForm from "../componentForm/runtime";
import * as ComponentInput from "../componentInput/runtime";
import * as ComponentInputDescription from "../componentInputDescription";
import * as ComponentInputCheckBox from "../componentInputCheckBox/runtime";
import * as ComponentInputRadioBox from "../componentInputRadioBox/runtime";
import * as ComponentInputListSelector from "../componentInputListSelector/runtime";
import * as ComponentInputAcl from "../componentInputAcl/runtime";
import * as ComponentInputDate from "../componentInputDate/runtime";
import * as ComponentInputFile from "../componentInputFile/runtime";
import * as ComponentTableEdit from "../componentTableEdit/runtime";

export {
    ComponentCollapseLine,
    ComponentForm,
    ComponentInput,
    ComponentInputDescription,
    ComponentInputCheckBox,
    ComponentInputRadioBox,
    ComponentInputListSelector,
    ComponentInputAcl,
    ComponentInputDate,
    ComponentInputFile,
    ComponentTableEdit,
};

export const CUSTOM_FORM_LAYOUT_ALLOWED_COMPONENTS = Object.freeze([
    ComponentInput.Component,
    ComponentInputDescription.Component,
    ComponentInputCheckBox.Component,
    ComponentInputRadioBox.Component,
    ComponentInputListSelector.Component,
    ComponentInputAcl.Component,
    ComponentInputDate.Component,
    ComponentInputFile.Component,
    ComponentTableEdit.Component,
] as const);
