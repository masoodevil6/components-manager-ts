import * as CoreComponents from "@/core_components";
import {DefaultExample} from "./Default";
import {StaticMultiExample} from "./StaticMulti";
import {StaticSingleExample} from "./StaticSingle";
import {ServerNestedExample} from "./ServerNested";
export const Examples={
    Default:DefaultExample,
    StaticMulti:StaticMultiExample,
    StaticSingle:StaticSingleExample,
    ServerNested:ServerNestedExample,
} satisfies Record<string,CoreComponents.ComponentExample>;
