import {IconDefinition} from "../../basic/interface";
import {Keys} from "../../languages";
import {buildWebCodeLayers} from "../webCode/anim";

/** Framework-internal failure marker, rendered with the WebCode animation system. */
export const Definition: IconDefinition = {
    title: Keys.icons.insideError.name,
    description: Keys.icons.insideError.description,
    viewBoxX: 700,
    viewBoxY: 250,
    render(context) {
        return buildWebCodeLayers({code: "ERR", context});
    },
};
