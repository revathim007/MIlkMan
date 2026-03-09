from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    MyTokenObtainPairView, 
    RegisterView, 
    UserDetailView,
    UserViewSet,
    CustomerProfileViewSet,
    CategoryViewSet,
    ProductViewSet,
    OrderViewSet,
    SubscriptionViewSet,
    DashboardMetricsView
)

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'profiles', CustomerProfileViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet)
router.register(r'orders', OrderViewSet)
router.register(r'subscriptions', SubscriptionViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('login/', MyTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('register/', RegisterView.as_view(), name='register'),
    path('user/', UserDetailView.as_view(), name='user_detail'),
    path('metrics/', DashboardMetricsView.as_view(), name='dashboard_metrics'),
]
