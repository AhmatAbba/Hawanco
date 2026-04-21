export default {
    "name": "Category",
        "type": "object",
            "properties": {
        "name": {
            "type": "string",
                "description": "Category name"
        },
        "description": {
            "type": "string",
                "description": "Category description"
        },
        "image": {
            "type": "string",
                "description": "Category image URL"
        },
        "sort_order": {
            "type": "number",
                "default": 0,
                    "description": "Sort order for display"
        }
    },
    "required": [
        "name"
    ]
};
