from django.shortcuts import render
from rest_framework import viewsets, permissions
from .models import Banner, Post, DishReview, CourseReview, DishMedia
from .serializers import BannerSerializer, PostSerializer, DishReviewSerializer, CourseReviewSerializer, CardDishReviewSerializer, DishGallerySerializer

# Create your views here.
class BannerViewSet(viewsets.ModelViewSet):
    queryset = Banner.objects.all()
    serializer_class = BannerSerializer
    permission_classes = [permissions.AllowAny]

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
    permission_classes = [permissions.AllowAny]


#comments

#for dish
class DishReviewViewSet(viewsets.ModelViewSet):
    queryset = DishReview.objects.select_related(
        'user', 'status', 'dish'
    ).all()
    serializer_class = CardDishReviewSerializer
    permission_classes = [permissions.AllowAny]

class CourseReviewViewSet(viewsets.ModelViewSet):
    queryset = CourseReview.objects.select_related(
        'user', 'status', 'course'
    ).all()
    serializer_class = CourseReviewSerializer
    permission_classes = [permissions.AllowAny]

#IMAGE GALLERY

class DishGalleryViewSet(viewsets.ModelViewSet):
    queryset = DishMedia.objects.select_related(
        'dish'
    ).all()
    serializer_class = DishGallerySerializer
    permission_classes = [permissions.AllowAny]