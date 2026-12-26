// Notice for the replaced "Save Image + Prompt TXT" node (see ported/save_image_plus_prompt.py)

import { app } from "../../scripts/app.js";

const REPO_URL = "https://github.com/Slartibart23/ComfyUI_SaveImagePlusPrompt_v1.4.0_save-node_prompt-txt_reveal-copy-delete-buttons";

app.registerExtension({
    name: "VeniceAI.SaveImagePlusPrompt.Notice",

    beforeRegisterNodeDef(nodeType, nodeData) {
        if (nodeData.name !== "VeniceAI_SaveImagePlusPrompt") return;

        const origOnNodeCreated = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function () {
            origOnNodeCreated?.apply(this, arguments);

            const box = document.createElement("div");
            box.style.cssText = "box-sizing:border-box;padding:10px;font:13px/1.45 sans-serif;"
                + "color:#ffe0b0;background:#4a3010;border-radius:6px;overflow:auto";
            const text = document.createElement("div");
            text.textContent = "This node no longer saves images. Please use "
                + "\"Save Image + Prompt TXT (Copy & Reveal)\" instead.";
            const link = document.createElement("a");
            link.href = REPO_URL;
            link.target = "_blank";
            link.rel = "noopener";
            link.textContent = "Get the new node on GitHub";
            link.style.cssText = "color:#8ecbff;display:inline-block;margin-top:6px";
            box.append(text, link);

            const w = this.addDOMWidget("notice", "notice", box, {
                serialize: false,
                getMinHeight: () => 90,
            });
            w.serialize = false; // values of old workflows must not end up here
            this.color = "#5a3a14";
            this.setSize([360, this.computeSize()[1]]);
        };
    },
});
