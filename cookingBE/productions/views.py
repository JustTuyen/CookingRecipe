from django.shortcuts import render
from django.db.models import F
from rest_framework.response import Response
from rest_framework import viewsets, permissions
from .models import Category, SubCategory,Course, ChildSubCategory, Dish,GrandChildCategory, Ingredient, Direction, DishIngredient
from .serializers import (CategorySerializer, SubCategorySerializer, IngredientSerializer, DirectionSerializer,CategorySimplifiedSerializer,
    PageCategorySerializers,PageSubCategorySerializers, CreateDishSerializers, ListingSubCategorySerializers, ListingGrandChildCatSerializers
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
    # queryset = SubCategory.objects.all().prefetch_related(
    #     'childsubcategories','media',
    # )
    # serializer_class = PageSubCategorySerializers
    # permission_classes = [permissions.AllowAny]
    queryset = SubCategory.objects.all().prefetch_related(
        'childsubcategories','media',
    )
    permission_classes = [permissions.AllowAny]

    #dynamically select a serializer
    #for page
    def get_serializer_class(self):
        #get by_id
        if self.action == 'retrieve':
            return PageSubCategorySerializers

        #get by list
        #this case use category
        if self.action == 'list' and self.request.query_params.get('category'):
            return ListingSubCategorySerializers

        #default
        return PageSubCategorySerializers

    #Lọc dữ liệu trả về
    #    
    def get_queryset(self):
        queryset = super().get_queryset()
        category_id = self.request.query_params.get('category')

        if category_id:
            queryset = queryset.filter(category_id=category_id)

        return queryset
        

#child of categories page
class ChildSubCategoryViewSet(viewsets.ModelViewSet):
    queryset = ChildSubCategory.objects.all().prefetch_related(
        'grandchildcategories','dishes',
    )
    #serializer_class = PageChildCategorySerializers
    permission_classes = [permissions.AllowAny]
    #dynamically select a serializer
    #for page
    def get_serializer_class(self):
        #get by_id
        if self.action == 'retrieve':
            return PageChildCategorySerializers

        #get by list
        #this case use subcategory
        if self.action == 'list' and self.request.query_params.get('subCategory'):
            return ListingGrandChildCatSerializers

        #default
        return PageChildCategorySerializers
    
    #Lọc dữ liệu trả về
    #    
    def get_queryset(self):
        queryset = super().get_queryset()
        subCategory_id = self.request.query_params.get('subCategory')

        if subCategory_id:
            queryset = queryset.filter(subCategory_id=subCategory_id)

        return queryset


#grand child of sub categories page
class GrandChildCategoryViewSet(viewsets.ModelViewSet):
    queryset = GrandChildCategory.objects.all().prefetch_related(
        'dishes',
    )
    #serializer_class = PageGrandChildCategorySerializers
    permission_classes = [permissions.AllowAny]
    #childSubCategory
    def get_serializer_class(self):
        #get by_id
        if self.action == 'retrieve':
            return PageGrandChildCategorySerializers

        #get by list
        #this case use childcategory
        if self.action == 'list' and self.request.query_params.get('childSubCategory'):
            return ListingGrandChildCatSerializers

        #default
        return PageGrandChildCategorySerializers
    
    #Lọc dữ liệu trả về
    #    
    def get_queryset(self):
        queryset = super().get_queryset()

        child_id = self.request.query_params.get('childSubCategory')

        if self.action == 'list':
            if not child_id:
                return queryset.none()

            queryset = queryset.filter(
                childSubCategory_id=child_id
            )

        return queryset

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
    serializer_class = DetailDishSerializer
    permission_classes = [permissions.AllowAny]

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        Dish.objects.filter(pk = instance.pk).update(view_count = F('view_count')+1)
        instance = self.get_queryset().get(pk = instance.pk)
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def get_serializer_class(self):
        if self.action == 'create':
            return CreateDishSerializers
        elif self.action == 'retrieve':
            return DetailDishSerializer
        
        return DetailDishSerializer        
    

#ingredient-dish
class DishIngredientViewSet(viewsets.ModelViewSet):
    queryset = DishIngredient.objects.all()
    serializer_class = CreateDishIngredientSerializer
    permission_classes = [permissions.AllowAny]