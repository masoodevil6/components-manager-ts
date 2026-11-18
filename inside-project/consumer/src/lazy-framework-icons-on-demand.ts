import {Framework} from "component-manager/lazy/framework";
import {installLazyIconDemo} from "./lazy-icon-on-demand-demo";

installLazyIconDemo(() => Framework.Icons.FileApplication.load());
