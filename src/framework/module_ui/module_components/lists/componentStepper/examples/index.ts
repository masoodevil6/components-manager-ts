import type {ComponentExample} from "@/core_components";
import * as CoreObservable from "@/core_observable";
import * as CoreReactive from "@/core_reactive";
import {Keys} from "../../../../module_categories/languages";
import {ComponentStepper} from "../ComponentStepper";
import type {StepperStep} from "../Props";

const k = Keys.category.components.stepper;

const steps: StepperStep[] = [
    {name: "account", title: "Account", description: "Create your account"},
    {name: "profile", title: "Profile", description: "Complete your profile"},
    {name: "review", title: "Review", description: "Confirm the information"},
];

const example = (id: string, name: any, config: any, methods: any = {}): ComponentExample => ({
    id,
    name,
    description: k.description,
    render: () => new ComponentStepper(config, methods).getElement() as HTMLElement,
});

const bodyBox = (text: string) => CoreReactive.App.section({
    styles: {padding: "0.5rem", border: "1px solid var(--shanColor2)", borderRadius: "0.5rem"},
    children: [text],
});

export const Examples = {
    DEFAULT: example("stepper_default", k.examples.default.name, {
        prop_stepperSteps: steps,
        prop_stepperCurrent: 2,
    }),

    CLICKABLE: example("stepper_clickable", k.examples.clickable.name, {
        prop_stepperSteps: steps,
        prop_stepperCurrent: 1,
        prop_stepperClickable: true,
    }),

    WITH_BODY: {
        id: "stepper_with_body",
        name: k.examples.withBody.name,
        description: k.description,
        render: () => new ComponentStepper({
            prop_stepperSteps: [
                {name: "account", title: "Account", body: bodyBox("Email and password are ready.")},
                {name: "profile", title: "Profile", body: bodyBox("Add your display name and avatar.")},
                {name: "review", title: "Review"},
            ],
            prop_stepperCurrent: 2,
        }).getElement() as HTMLElement,
    },

    WITH_ERROR: example("stepper_with_error", k.examples.withError.name, {
        prop_stepperSteps: [
            {name: "account", title: "Account"},
            {name: "profile", title: "Profile", error: "Display name is required."},
            {name: "review", title: "Review"},
        ],
        prop_stepperCurrent: 1,
    }),

    REACTIVE: {
        id: "stepper_reactive",
        name: k.examples.reactive.name,
        description: k.description,
        render: () => {
            const current = new CoreObservable.App(1);
            const component = new ComponentStepper({
                prop_stepperSteps: steps,
                prop_stepperCurrent: current,
            });
            return CoreReactive.App.div({
                className: ["d-flex", "flex-column", "gap-2"],
                children: [
                    component.getElement(),
                    CoreReactive.App.div({
                        className: ["d-flex", "gap-2"],
                        children: [
                            CoreReactive.App.create("button", {
                                attrs: {type: "button"},
                                className: ["btn", "btn-secondary"],
                                children: ["Previous"],
                                on: {click: () => current.set(Math.max(1, current.get() - 1))},
                            }),
                            CoreReactive.App.create("button", {
                                attrs: {type: "button"},
                                className: ["btn", "btn-primary"],
                                children: ["Next"],
                                on: {click: () => current.set(Math.min(steps.length, current.get() + 1))},
                            }),
                        ],
                    }),
                ],
            }).getElement();
        },
    },

    CUSTOM_COLORS: example("stepper_custom_colors", k.examples.customColors.name, {
        prop_stepperSteps: steps,
        prop_stepperCurrent: 2,
        prop_stepperSelectedBackground: "var(--successColor1)",
        prop_stepperUnselectedBackground: "var(--shanColor1)",
        prop_stepperSelectedColor: "var(--shanColor1)",
        prop_stepperUnselectedColor: "var(--primaryColor1)",
        prop_stepperErrorBackground: "var(--errorColor1)",
    }),
} satisfies Record<string, ComponentExample>;
