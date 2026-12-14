from rest_framework.routers import DefaultRouter
from .views import (CategoryViewSet, SubCategoryViewSet,CourseViewSet, ChildSubCategoryViewSet, DishIngredientViewSet,
DishViewSet,GrandChildCategoryViewSet, DirectionViewSet,IngredientViewSet,NutritionFactViewSet) 
from django.urls import path, include

router = DefaultRouter()
router.register('category', CategoryViewSet, basename='category')
router.register('subcategory',SubCategoryViewSet, basename='subcategory')
router.register('course',CourseViewSet, basename='course')
router.register('childsubcategory',ChildSubCategoryViewSet, basename='childsubcategory')
router.register('grandchildcategory',GrandChildCategoryViewSet, basename='grandchildcategory')
router.register('dish',DishViewSet, basename='dish')
router.register('direction',DirectionViewSet, basename='direction')
router.register('ingredient', IngredientViewSet, basename='ingredient')
router.register('dish-ingredient',DishIngredientViewSet, basename='dish-ingredient')
router.register('nutritionfact', NutritionFactViewSet,basename='nutritionfact')

urlpatterns = [
    path('', include(router.urls)),
]
