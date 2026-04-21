export default {
    "name": "Product",
        "type": "object",
            "properties": {
        "name": {
            "type": "string",
                "description": "Product name"
        },
        "category": {
            "type": "string",
                "description": "Product category"
        },
        "price": {
            "type": "number",
                "description": "Product price"
        },
        "description": {
            "type": "string",
                "description": "Product description"
        },
        "specs": {
            "type": "string",
                "description": "Technical specifications (JSON string)"
        },
        "images": {
            "type": "array",
                "items": {
                "type": "string"
            },
            "description": "Array of image URLs"
        },
        "in_stock": {
            "type": "boolean",
                "default": true,
                    "description": "Whether product is in stock"
        },
        "stock_count": {
            "type": "number",
                "default": 0,
                    "description": "Number of units in stock"
        },
        "featured": {
            "type": "boolean",
                "default": false,
                    "description": "Whether product is featured"
        },
        "brand": {
            "type": "string",
                "description": "Product brand"
        }
    },
    "required": [
        "name",
        "category",
        "price"
    ]
};
