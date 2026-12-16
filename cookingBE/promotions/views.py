from django.shortcuts import render
from rest_framework import viewsets, permissions
from .models import Banner, Post, DishReview, CourseReview, DishMedia
from .serializers import (BannerSerializer, PostSerializer, DishReviewSerializer, CourseReviewSerializer, 
                          CardDishReviewSerializer, DishGallerySerializer, CreatePostSerializer)
from rest_framework.decorators import action
from rest_framework.response import Response

# Create your views here.
class BannerViewSet(viewsets.ModelViewSet):
    queryset = Banner.objects.all()
    serializer_class = BannerSerializer
    permission_classes = [permissions.AllowAny]

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = CreatePostSerializer
    permission_classes = [permissions.AllowAny]


#comments

#for dish
class DishReviewViewSet(viewsets.ModelViewSet):
    queryset = DishReview.objects.select_related(
        'user', 'status', 'dish'
    ).all()
    serializer_class = DishReviewSerializer
    permission_classes = [permissions.AllowAny]
    @action(
        detail=False,
        methods=['get'],
        url_path=r'media/(?P<dish_id>\d+)',
    )
    def getMedia(self, request, dish_id=None):
        reviews = (
            self.get_queryset()
            .distinct()
            .filter(dish_id=dish_id, media__isnull=False)
            .order_by('-created_at','rating')
        )
        serializer = CardDishReviewSerializer(reviews, many=True)
        return Response(serializer.data)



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

    # GET /api/dish_gallery/thumbnail/<dish_id>/
    @action(
        detail=False,
        methods=['get'],
        url_path=r'thumbnail/(?P<dish_id>\d+)',
    )
    def getfiveimages(self, request, dish_id=None):
        images = (
            self.get_queryset()
            .filter(dish_id=dish_id)
            .order_by('-is_primary', 'sort_order')[:4]
        )
        serializer = self.get_serializer(images, many=True)
        return Response(serializer.data)