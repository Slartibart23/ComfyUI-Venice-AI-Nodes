"""Notice node: the bundled copy of "Save Image + Prompt TXT" was replaced by the standalone node
https://github.com/Slartibart23/ComfyUI_SaveImagePlusPrompt_v1.4.0_save-node_prompt-txt_reveal-copy-delete-buttons

It saves nothing. A workflow that still contains it is refused before anything is generated
(and billed), so no paid image is lost."""

REPO_URL = "https://github.com/Slartibart23/ComfyUI_SaveImagePlusPrompt_v1.4.0_save-node_prompt-txt_reveal-copy-delete-buttons"
NOTICE = ('This node no longer saves images. Please use "Save Image + Prompt TXT (Copy & Reveal)" '
          "instead: " + REPO_URL)


class SaveImagePlusPrompt:
    @classmethod
    def INPUT_TYPES(cls):
        return {"required": {"images": ("IMAGE", {"tooltip": NOTICE})}}

    RETURN_TYPES = ()
    FUNCTION = "refuse"
    OUTPUT_NODE = True  # only output nodes are validated on their own
    CATEGORY = "Venice AI/Save & Load"
    DESCRIPTION = NOTICE

    @classmethod
    def VALIDATE_INPUTS(cls, **kwargs):  # without **kwargs ComfyUI would not call it
        return NOTICE

    def refuse(self, images=None, **kwargs):
        raise RuntimeError(NOTICE)


NODE_CLASS_MAPPINGS = {"VeniceAI_SaveImagePlusPrompt": SaveImagePlusPrompt}
NODE_DISPLAY_NAME_MAPPINGS = {"VeniceAI_SaveImagePlusPrompt": "Venice AI · Save Image + Prompt TXT (replaced)"}
