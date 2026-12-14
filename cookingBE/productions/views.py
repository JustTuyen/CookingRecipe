from django.shortcuts import render
from rest_framework import viewsets, permissions
from .models import Category, SubCategory,Course, ChildSubCategory, Dish,GrandChildCategory, Ingredient, Direction, DishIngredient
from .serializers import (CategorySerializer, SubCategorySerializer, IngredientSerializer, DirectionSerializer,CategorySimplifiedSerializer,
                          PageCategorySerializers,PageSubCategorySerializers, CreateDishSerializers
                          ,PageChildCategorySerializers,PageGrandChildCategorySerializers,CreateDishIngredientSerializer,
DishSerializer,CourseSerializer, ChildSubCategorySerializer,DetailDishSerializer, NutritionFactSerializer)
#user
from users.models import User

#role base permission
class IsAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        u = request.user
        return u.is_authenticated and (u.is_staff or u.role == User.Role.Admin)
    
class IsModeratorOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        u = request.user
        return u.is_authenticated and (
            u.is_staff or u.role in [User.Role.ADMIN, User.Role.MODERATOR]
        )
    
class IsUserOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view, obj):
        u = request.user
        return obj.user == u or u.is_staff or u.role in [User.Role.ADMIN, User.Role.MODERATOR]


#categories page
class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all().prefetch_related(
        'subcategories',
    )
    serializer_class = PageCategorySerializers
    permission_classes = [permissions.AllowAny]   



#sub categories page
class SubCategoryViewSet(viewsets.ModelViewSet):
    queryset = SubCategory.objects.all().prefetch_related(
        'childsubcategories','media',
    )
    serializer_class = PageSubCategorySerializers
    permission_classes = [permissions.AllowAny]



#child of categories page
class ChildSubCategoryViewSet(viewsets.ModelViewSet):
    queryset = ChildSubCategory.objects.all().prefetch_related(
        'grandchildcategories','dishes',
    )
    serializer_class = PageChildCategorySerializers
    permission_classes = [permissions.AllowAny]


#grand child of sub categories page
class GrandChildCategoryViewSet(viewsets.ModelViewSet):
    queryset = GrandChildCategory.objects.all().prefetch_related(
        'dishes',
    )
    serializer_class = PageGrandChildCategorySerializers
    permission_classes = [permissions.AllowAny]


# Course
class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.AllowAny]


#IngredientViewSet
class IngredientViewSet(viewsets.ModelViewSet):
    queryset = Ingredient.objects.all()
    serializer_class = IngredientSerializer
    permission_classes = [permissions.AllowAny]

#IngredientViewSet
class DirectionViewSet(viewsets.ModelViewSet):
    queryset = Direction.objects.all()
    serializer_class = DirectionSerializer
    permission_classes = [permissions.AllowAny]

#
class NutritionFactViewSet(viewsets.ModelViewSet):
    queryset = Direction.objects.all()
    serializer_class = NutritionFactSerializer
    permission_classes = [permissions.AllowAny]

# Dish
class DishViewSet(viewsets.ModelViewSet):
    queryset = Dish.objects.all()
    # .prefetch_related(
    #     "dish_ingredients",'nutritionFacts'
    # )
    serializer_class = DetailDishSerializer
    permission_classes = [permissions.AllowAny]

#ingredient-dish
class DishIngredientViewSet(viewsets.ModelViewSet):
    queryset = DishIngredient.objects.all()
    serializer_class = CreateDishIngredientSerializer
    permission_classes = [permissions.AllowAny]