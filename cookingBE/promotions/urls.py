from rest_framework.routers import DefaultRouter
from .views import BannerViewSet,PostViewSet, DishReviewViewSet, CourseReviewViewSet,  DishGalleryViewSet

from django.urls import path, include

router = DefaultRouter()
router.register('banner', BannerViewSet, basename='banner')
router.register('post',PostViewSet, basename='post')
router.register('dish-review', DishReviewViewSet, basename='dish-review')
router.register('course-review', CourseReviewViewSet, basename='course-review')
#
router.register('dish-gallery', DishGalleryViewSet, basename='course-gallery')

urlpatterns = [
    path('', include(router.urls)),
    
]
