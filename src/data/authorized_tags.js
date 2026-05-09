const userDefinedAuthorizedTags = {
    "automation:autonomous": {
        "description": "fully autonomous or end-to-end automated workflow"
    },
    "automation:hitl": {
        "description": "human-in-the-loop workflow with direct user oversight"
    },
    "automation:interactive_assistant": {
        "description": "interactive assistant that recommends or supports actions"
    },
    "transparency:blackbox": {
        "description": "internal reasoning is mostly opaque to the user"
    },
    "transparency:partial": {
        "description": "some internal state or reasoning is exposed"
    },
    "transparency:steerable": {
        "description": "users can explicitly inspect and steer intermediate steps"
    },
    "era:prellm": {
        "description": "published before the current LLM wave"
    },
    "era:llm": {
        "description": "built around modern large language models"
    }
}
