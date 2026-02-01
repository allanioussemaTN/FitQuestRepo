from django.urls import path
from . import views

urlpatterns = [
    path("auth/csrf/", views.CSRFTokenView.as_view(), name="csrf_token"),
    path("auth/login/", views.LoginView.as_view(), name="login"),
    path("auth/logout/", views.LogoutView.as_view(), name="logout"),
    path("auth/user/", views.CurrentUserView.as_view(), name="current_user"),
]
