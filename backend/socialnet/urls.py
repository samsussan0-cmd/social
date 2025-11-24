from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from core.views import SignupView, LoginView, ProfileView, PostViewSet

router = DefaultRouter()
router.register(r'posts', PostViewSet, basename='post')

urlpatterns = [
    path('signup/', SignupView.as_view({'post': 'create'}), name='signup'),
    path('login/', LoginView.as_view({'post': 'create'}), name='login'),
    path('profile/', ProfileView.as_view({'get': 'list', 'patch': 'partial_update'}), name='profile'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('', include(router.urls)),
]

