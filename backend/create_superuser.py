import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'dairydash_backend.settings')
django.setup()

from api.models import User

# Delete if exists to ensure clean start
User.objects.filter(username='admin').delete()
User.objects.create_superuser('admin', 'admin@example.com', 'admin123', role='admin')
print("Superuser 'admin' created with password 'admin123'")
