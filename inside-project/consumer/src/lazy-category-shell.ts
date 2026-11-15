import {Framework} from "component-manager/lazy/framework";
import "component-manager/styles.css";

const category = Framework.UI.Category.UI.Contents.Table;
const app = document.querySelector<HTMLElement>("#app")!;
app.textContent = `Ready: ${category.info.categoryPath.join(".")}`;
document.querySelector('meta[name="internal-project-ready"]')!.setAttribute("content", "ready");
