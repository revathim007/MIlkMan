import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'dairydash_backend.settings')
django.setup()

from api.models import Category, Product

def populate():
    # Clear existing to avoid duplicates during testing
    Product.objects.all().delete()
    Category.objects.all().delete()

    # Create Categories
    milk_cat = Category.objects.create(name="Milk", description="Fresh farm milk")
    curd_cat = Category.objects.create(name="Curd & Yogurt", description="Creamy curd and yogurts")
    butter_cat = Category.objects.create(name="Butter & Ghee", description="Pure butter and aromatic ghee")
    cheese_cat = Category.objects.create(name="Cheese & Paneer", description="Various types of cheese and fresh paneer")

    # Sample Products with High-Quality Dairy Unsplash Image URLs
    products = [
        {
            "name": "Fresh Cow Milk (1L)",
            "category": milk_cat,
            "price": 65.00,
            "stock": 100,
            "description": "Pure, pasteurized A2 cow milk delivered fresh from local farms.",
            "image_url": "https://images.unsplash.com/photo-1550583760-58688835c6e6?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Buffalo Milk (1L)",
            "category": milk_cat,
            "price": 85.00,
            "stock": 80,
            "description": "Rich and creamy buffalo milk with high fat content, ideal for tea and sweets.",
            "image_url": "https://images.unsplash.com/photo-1563636619-e9107da5a76a?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Organic Toned Milk (500ml)",
            "category": milk_cat,
            "price": 35.00,
            "stock": 120,
            "description": "Light and healthy organic toned milk for daily consumption.",
            "image_url": "https://images.unsplash.com/photo-1528498033053-408133b9afaf?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Fresh Malai Paneer (200g)",
            "category": cheese_cat,
            "price": 110.00,
            "stock": 50,
            "description": "Soft and fresh malai paneer made from pure cow milk.",
            "image_url": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Probiotic Curd (400g)",
            "category": curd_cat,
            "price": 45.00,
            "stock": 90,
            "description": "Thick and creamy probiotic curd for better digestion.",
            "image_url": "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Greek Style Yogurt (150g)",
            "category": curd_cat,
            "price": 60.00,
            "stock": 40,
            "description": "Protein-rich creamy Greek style yogurt.",
            "image_url": "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Pure Desi Ghee (500ml)",
            "category": butter_cat,
            "price": 480.00,
            "stock": 35,
            "description": "Traditional granular desi ghee with rich aroma.",
            "image_url": "https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Salted Table Butter (200g)",
            "category": butter_cat,
            "price": 105.00,
            "stock": 70,
            "description": "Deliciously creamy salted table butter.",
            "image_url": "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Mozzarella Cheese (200g)",
            "category": cheese_cat,
            "price": 180.00,
            "stock": 25,
            "description": "Perfectly stretchy mozzarella cheese for pizzas and snacks.",
            "image_url": "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?auto=format&fit=crop&q=80&w=600"
        },
        {
            "name": "Cheddar Cheese Blocks (200g)",
            "category": cheese_cat,
            "price": 240.00,
            "stock": 20,
            "description": "Aged cheddar cheese with a sharp and creamy profile.",
            "image_url": "https://images.unsplash.com/photo-1618164435735-413d3b066c9a?auto=format&fit=crop&q=80&w=600"
        }
    ]

    for p_data in products:
        Product.objects.create(
            name=p_data["name"],
            category=p_data["category"],
            price=p_data["price"],
            stock=p_data["stock"],
            description=p_data["description"],
            image_url=p_data["image_url"]
        )

    print(f"✅ Successfully populated {len(products)} premium products and {Category.objects.count()} categories.")

if __name__ == "__main__":
    populate()
