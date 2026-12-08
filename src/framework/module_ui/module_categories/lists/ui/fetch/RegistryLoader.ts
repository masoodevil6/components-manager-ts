import type {TCategoryComponentDefinition} from "@/ui_categories";
import {Keys} from "../../../languages";

type DefinitionModule = {Definition: TCategoryComponentDefinition};
type LazyComponentReference = Function & {
    info: {id: string; name: string; version: string};
    loadComponent: () => Promise<Function>;
};

const ROOT_DEFINITION: TCategoryComponentDefinition = {
    id: "fetch",
    name: Keys.category.components.fetch.name,
    description: Keys.category.components.fetch.description,
    components: [],
    children: [
        {
            id: "form",
            name: Keys.category.components.fetch.form.name,
            description: Keys.category.components.fetch.form.description,
            components: [],
        },
        {
            id: "loading",
            name: Keys.category.components.fetch.loading.name,
            description: Keys.category.components.fetch.loading.description,
            components: [],
        },
        {
            id: "inputs",
            name: Keys.category.components.fetch.inputs.name,
            description: Keys.category.components.fetch.inputs.description,
            components: [],
        },
        {
            id: "steppers",
            name: Keys.category.components.fetch.steppers.name,
            description: Keys.category.components.fetch.steppers.description,
            components: [],
        },
    ],
};

const INPUTS_DEFINITION: TCategoryComponentDefinition = {
    id: "inputs",
    name: Keys.category.components.fetch.inputs.name,
    description: Keys.category.components.fetch.inputs.description,
    components: [],
    children: [
        {
            id: "v1",
            name: Keys.category.components.fetch.inputs.v1.name,
            description: Keys.category.components.fetch.inputs.v1.description,
            components: [],
        },
        {
            id: "simple",
            name: Keys.category.components.fetch.inputs.simple.name,
            description: Keys.category.components.fetch.inputs.simple.description,
            components: [],
        },
    ],
};

const INPUT_COMPONENT_LOADERS: Record<string, () => Promise<Function>> = {
    component_validate: () => import("../inputs/validate").then(({Validate}) => Validate),
    component_input_check_box: () => import("../inputs/inputCheckBox").then(({InputCheckBox}) => InputCheckBox),
    component_input_agreement_check_box: () => import("../inputs/inputAgreementCheckBox").then(({InputAgreementCheckBox}) => InputAgreementCheckBox),
    component_input_radio_box: () => import("../inputs/inputRadioBox").then(({InputRadioBox}) => InputRadioBox),
    component_input_select_option: () => import("../inputs/inputSelectOption").then(({InputSelectOption}) => InputSelectOption),
    component_input_otp: () => import("../inputs/inputOtp").then(({InputOtp}) => InputOtp),
    component_input_list_selector: () => import("../inputs/inputListSelector").then(({InputListSelector}) => InputListSelector),
    component_input: () => import("../inputs/input").then(({Input}) => Input),
    component_input_group: () => import("../inputs/inputGroup").then(({InputGroup}) => InputGroup),
    component_input_description: () => import("../inputs/inputDescription").then(({InputDescription}) => InputDescription),
    component_input_json: () => import("../inputs/inputJson").then(({InputJson}) => InputJson),
    component_input_price: () => import("../inputs/inputPrice").then(({InputPrice}) => InputPrice),
    component_input_password: () => import("../inputs/inputPassword").then(({InputPassword}) => InputPassword),
    component_input_email: () => import("../inputs/inputEmail").then(({InputEmail}) => InputEmail),
    component_input_size: () => import("../inputs/inputSize").then(({InputSize}) => InputSize),
    component_input_phone: () => import("../inputs/inputPhone").then(({InputPhone}) => InputPhone),
    component_input_color: () => import("../inputs/inputColor").then(({InputColor}) => InputColor),
    component_input_color_simple: () => import("../inputs/inputColorSimple").then(({InputColorSimple}) => InputColorSimple),
    component_input_icon: () => import("../inputs/inputIcon").then(({InputIcon}) => InputIcon),
    component_input_file: () => import("../inputs/inputFile").then(({InputFile}) => InputFile),
    component_input_acl: () => import("../inputs/inputAcl").then(({InputAcl}) => InputAcl),
    component_input_date: () => import("../inputs/inputDate").then(({InputDate}) => InputDate),
    component_button_round: () => import("../inputs/buttonRound").then(({ButtonRound}) => ButtonRound),
};

const createLazyComponent = (id: string, name: string): LazyComponentReference => {
    const loader = INPUT_COMPONENT_LOADERS[id];
    if (!loader) throw new Error(`Missing fetch input component loader: ${id}`);
    const reference = (() => {
        throw new Error(`Fetch input component "${id}" must be loaded before it is created.`);
    }) as LazyComponentReference;
    reference.info = {id, name, version: "v1.0.0"};
    reference.loadComponent = loader;
    return reference;
};

const INPUTS_V1_COMPONENTS = [
    createLazyComponent("component_validate", "componentValidate"),
    createLazyComponent("component_input_check_box", "componentInputCheckBox"),
    createLazyComponent("component_input_agreement_check_box", "componentInputAgreementCheckBox"),
    createLazyComponent("component_input_radio_box", "componentInputRadioBox"),
    createLazyComponent("component_input_select_option", "componentInputSelectOption"),
    createLazyComponent("component_input_otp", "componentInputOtp"),
    createLazyComponent("component_input_list_selector", "componentInputListSelector"),
    createLazyComponent("component_input", "componentInput"),
    createLazyComponent("component_input_group", "componentInputGroup"),
    createLazyComponent("component_input_description", "componentInputDescription"),
    createLazyComponent("component_input_json", "componentInputJson"),
    createLazyComponent("component_input_price", "componentInputPrice"),
    createLazyComponent("component_input_password", "componentInputPassword"),
    createLazyComponent("component_input_email", "componentInputEmail"),
    createLazyComponent("component_input_size", "componentInputSize"),
    createLazyComponent("component_input_phone", "componentInputPhone"),
    createLazyComponent("component_input_color", "componentInputColor"),
    createLazyComponent("component_input_color_simple", "componentInputColorSimple"),
    createLazyComponent("component_input_icon", "componentInputIcon"),
    createLazyComponent("component_input_file", "componentInputFile"),
    createLazyComponent("component_input_acl", "componentInputAcl"),
    createLazyComponent("component_input_date", "componentInputDate"),
    createLazyComponent("component_button_round", "componentButtonRound"),
] as NonNullable<TCategoryComponentDefinition["components"]>;

const INPUTS_V1_DEFINITION: TCategoryComponentDefinition = {
    id: "v1",
    name: Keys.category.components.fetch.inputs.v1.name,
    description: Keys.category.components.fetch.inputs.v1.description,
    components: INPUTS_V1_COMPONENTS,
};

const GROUP_LOADERS: Record<string, () => Promise<DefinitionModule>> = {
    form: () => import("./form/Definition"),
    loading: () => import("./loading/Definition"),
    steppers: () => import("./steppers/Definition"),
};

const INPUTS_LOADERS: Record<string, () => Promise<DefinitionModule>> = {
    simple: () => import("./inputs/simple/Definition"),
};

const getRootWith = (children: TCategoryComponentDefinition[]): TCategoryComponentDefinition => ({
    ...ROOT_DEFINITION,
    children,
});

export const Definition = ROOT_DEFINITION;

/**
 * Loads only the requested fetch branch for ComponentElementCreator.
 * The public category export continues to use ./Definition unchanged.
 */
export async function loadDefinition(categoryKey = "fetch"): Promise<TCategoryComponentDefinition> {
    const branch = categoryKey.split("/").slice(1).filter(Boolean).join("/");
    if (branch) {
        if (branch === "inputs") {
            return getRootWith([INPUTS_DEFINITION]);
        }
        if (branch.startsWith("inputs/")) {
            const nestedBranch = branch.slice("inputs/".length);
            if (nestedBranch === "v1") {
                return getRootWith([{...INPUTS_DEFINITION, children: [INPUTS_V1_DEFINITION]}]);
            }
            const loadInputGroup = INPUTS_LOADERS[nestedBranch];
            if (!loadInputGroup) throw new Error(`Unknown fetch category: ${categoryKey}`);
            const {Definition: inputDefinition} = await loadInputGroup();
            return getRootWith([{...INPUTS_DEFINITION, children: [inputDefinition]}]);
        }
        const loadGroup = GROUP_LOADERS[branch];
        if (!loadGroup) throw new Error(`Unknown fetch category: ${categoryKey}`);
        const {Definition: groupDefinition} = await loadGroup();
        return getRootWith([groupDefinition]);
    }

    return ROOT_DEFINITION;
}

export async function loadAllDefinition(): Promise<TCategoryComponentDefinition> {
    const [groups, inputs] = await Promise.all([
        Promise.all(Object.values(GROUP_LOADERS).map(async (load) => (await load()).Definition)),
        import("./inputs/Definition").then(({Definition}) => Definition),
    ]);
    const inputIndex = ROOT_DEFINITION.children!.findIndex(({id}) => id === "inputs");
    groups.splice(inputIndex, 0, inputs);
    return getRootWith(groups);
}
