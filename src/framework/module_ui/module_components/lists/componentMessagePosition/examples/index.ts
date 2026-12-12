import type {ComponentExample} from "@/core_components";
import {ComponentMessagePosition} from "../ComponentMessagePosition";
import {MessageTypes} from "../../componentMessages/Props";
import {Keys} from "../../../../module_categories/languages/keys/components/messagePosition";

export const Examples: ComponentExample[] = [{
    id: "message_position_types", name: Keys.name, description: Keys.description,
    render: () => {
        const container = document.createElement("section");
        container.className = "d-flex gap-2 p-3";
        for (const type of [MessageTypes.SUCCESS, MessageTypes.WARNING, MessageTypes.ERROR, MessageTypes.CUSTOM]) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "btn";
            button.textContent = type;
            button.addEventListener("click", () => {
                const message = new ComponentMessagePosition({
                    prop_type: type, prop_message: `${type}: Floating message`,
                    ...(type === MessageTypes.CUSTOM ? {
                        prop_backgroundColor: "#24344d", prop_textColor: "#fff", prop_borderColor: "#8bb5ff", prop_icon: "success" as const,
                    } : {}),
                });
                document.body.appendChild(message.getElement());
            });
            container.appendChild(button);
        }
        return container;
    },
}];
