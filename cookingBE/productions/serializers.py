from rest_framework import serializers
from django.db.models import ProtectedError
from django.db import transaction
from cores.service import upload_media, delete_cloudinary_asset
from cores.serializer import MediaSerializer, SimplifiedMediaSerializer
from .models import (Category,NutritionFact, SubCategory,Course, Dish, Ingredient, DishIngredient, Direction,
ChildSubCategory,GrandChildCategory)

############
#nest media for better info secured, load time etc etc
#add time out for loading g


class CategorySerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    
    class Meta:
        model = Category
        fields = [
            'id', 'name', 'description', 'created_at', 'updated_at',
            'status','status_name'
        ]
        read_only_fields = ['created_at', 'updated_at']

class SubCategorySerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    media_detail = MediaSerializer(source="media", read_only=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    class Meta:
        model = SubCategory
        fields = [
            'id', 'name', 'description', 'created_at', 'updated_at',
            'status','status_name',
            'image','media_detail','alt_text',
            'category','category_name',
        ]
        read_only_fields = ['created_at', 'updated_at']
    def create(self, validated_data):
        image = validated_data.pop("image",None)
        alt_text = validated_data.pop("alt_text", "")
        if image:
            validated_data["media"] = upload_media(image, folder="subcategories", alt_text=alt_text)
        return super().create(validated_data)
    
    def update(self, instance,validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)
        old_media = instance.media
        if image:
            validated_data["media"] = upload_media(image, folder="subcategories", alt_text=alt_text)
        instance = super().update(instance, validated_data)

        if image and old_media:
            try:
                old_media.delete()
            except ProtectedError:
                pass
            else:
                delete_cloudinary_asset(old_media)
        elif alt_text is not None and instance.media:
            instance.media.alt_text = alt_text
            instance.media.save(update_fields=['alt_text'])
        return instance

class ChildSubCategorySerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    subcategory_name = serializers.CharField(source="subCategory.name", read_only=True)
    class Meta:
        model = ChildSubCategory
        fields = [
            'id', 'name', 'description', 'created_at', 'updated_at',
            'status','status_name',
            'subCategory','subcategory_name',
        ]
        read_only_fields = ['created_at', 'updated_at']

class GrandChildCategorySerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    childSubCategory_name = serializers.CharField(source="childSubCategory.name", read_only=True)
    class Meta:
        model = GrandChildCategory
        fields = [
            'id', 'name', 'description', 'created_at', 'updated_at',
            'status','status_name',
            'childSubCategory','childSubCategory_name',
        ]
        read_only_fields = ['created_at', 'updated_at']

#
class IngredientSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    media_detail = MediaSerializer(source="media", read_only=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    class Meta:
        model = Ingredient
        fields = [
            'id','name','description','created_at','updated_at',
            'status', 'status_name',
            'image','media_detail','alt_text',
        ]
        read_only_fields = ['id','created_at', 'updated_at']
    def create(self, validated_data):
        image = validated_data.pop("image",None)
        alt_text = validated_data.pop("alt_text", "")
        if image:
            validated_data["media"] = upload_media(image, folder="ingredients", alt_text=alt_text)
        return super().create(validated_data)
    
    def update(self, instance,validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)
        old_media = instance.media
        if image:
            validated_data["media"] = upload_media(image, folder="ingredients", alt_text=alt_text)
        instance = super().update(instance, validated_data)

        if image and old_media:
            try:
                old_media.delete()
            except ProtectedError:
                pass
            else:
                delete_cloudinary_asset(old_media)
        elif alt_text is not None and instance.media:
            instance.media.alt_text = alt_text
            instance.media.save(update_fields=['alt_text'])
        return instance

class DishIngredientNestedSerializer(serializers.ModelSerializer):
    ingredient_name = serializers.CharField(source="ingredient.name", read_only=True)
    class Meta:
        model = DishIngredient
        fields = [
            "id",
            "ingredient",
            "ingredient_name",
            "quantity",
            "unit",
            "note",
        ]
        read_only_fields = ['id',"dish"]

#
class DirectionSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    media_detail = MediaSerializer(source="media", read_only=True)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    class Meta:
        model = Direction
        fields = [
            'id','step_number','duration','instruction',
            'dish',
            'created_at', 'updated_at',
            'image','media_detail','alt_text',
        ]

        read_only_fields = ['created_at', 'updated_at']
    def create(self, validated_data):
        image = validated_data.pop("image",None)
        alt_text = validated_data.pop("alt_text", "")
        if image:
            validated_data["media"] = upload_media(image, folder="directions", alt_text=alt_text)
        return super().create(validated_data)
    
    def update(self, instance,validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)
        old_media = instance.media
        if image:
            validated_data["media"] = upload_media(image, folder="directions", alt_text=alt_text)
        instance = super().update(instance, validated_data)

        if image and old_media:
            try:
                old_media.delete()
            except ProtectedError:
                pass
            else:
                delete_cloudinary_asset(old_media)
        elif alt_text is not None and instance.media:
            instance.media.alt_text = alt_text
            instance.media.save(update_fields=['alt_text'])
        return instance
#
class NutritionFactSerializer(serializers.ModelSerializer):
    class Meta:
        model = NutritionFact
        fields = [
            'id',
            'calories','fat','carbs','protein','dietary_fiber','total_sugars',
            'protein','saturated_fat','cholesterol','vitamin_C','sodium',
            'calcium','iron','potassium','created_at','updated_at',
            'dish'
        ]
        read_only_fields = ['created_at', 'updated_at']

#
class DishSerializer(serializers.ModelSerializer):
    childsubcategory_name = serializers.CharField(source="childsubcategory.name", read_only=True)
    grandsubcategory_name = serializers.CharField(source="grandsubcategory.name", read_only=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    dish_ingredients = DishIngredientNestedSerializer(many=True, required=False)
    directions = DirectionSerializer(many=True, required=False)
    nutritionfacts = NutritionFactSerializer(many=True, required=False)

    class Meta:
        model = Dish
        fields = [
            'id','name','description','created_at','updated_at',
            'user',
            'directions',
            'cooking_time','prep_time','total_time','serving','yields','difficulty',
            'childsubcategory','childsubcategory_name',
            'grandsubcategory','grandsubcategory_name',
            'status','status_name',
            'course',
            "dish_ingredients",
            'nutritionfacts' 
        ]
        read_only_fields = ['id','created_at', 'updated_at']

    def validate_dish_ingredients(self, items):
        # The unique (dish, ingredient) validator doesn't run on nested data,
        # so check duplicates in the payload ourselves.
        ids = [item["ingredient"].id for item in items]
        if len(ids) != len(set(ids)):
            raise serializers.ValidationError("Duplicate ingredients are not allowed.")
        return items
    
    @transaction.atomic
    def create(self, validated_data):
        items = validated_data.pop("dish_ingredients", [])
        dish = super().create(validated_data)
        DishIngredient.objects.bulk_create(
            [DishIngredient(dish=dish, **item) for item in items]
        )
        return dish

    @transaction.atomic
    def update(self, instance, validated_data):
        items = validated_data.pop("dish_ingredients", None)
        instance = super().update(instance, validated_data)
        if items is not None:
            # Replace the whole list when it's provided; leave it alone if omitted
            instance.dish_ingredients.all().delete()
            DishIngredient.objects.bulk_create(
                [DishIngredient(dish=instance, **item) for item in items]
            )
        return instance


class CourseSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Course
        fields = [
            'id', 'name', 'description', 'created_at', 'updated_at',
            'status','status_name',
        ]
        read_only_fields = ['created_at', 'updated_at']

#########################################################################################################3
#Simplified version for fetching data DISHES
#1 Ingredient
class DetailDishIngredientSerializer(serializers.ModelSerializer):
    ingredient_name = serializers.CharField(source="ingredient.name", read_only=True)
    class Meta:
        model = DishIngredient
        fields = [
            "id",
            "ingredient_name",
            "quantity",
            "unit",
            "note",
        ]
        read_only_fields = ['id']

#2 instructions
class DetailDirectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Direction
        fields = [
            'id','step_number','duration','instruction',
        ]

        read_only_fields = ['id']

#3 nutrient
class DetailNutrientSerializer(serializers.ModelSerializer):
    class Meta:
        model = NutritionFact
        fields = [
            'id',
            'calories','fat','carbs','protein','dietary_fiber','total_sugars',
            'protein','saturated_fat','cholesterol','vitamin_C','sodium',
            'calcium','iron','potassium',
        ]
        read_only_fields = ['id']

#4 DISH
class DetailDishSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="childsubcategory.subCategory.category.name",
        read_only=True
    )

    subcategory_name = serializers.CharField(
        source="childsubcategory.subCategory.name",
        read_only=True
    )

    childsubcategory_name = serializers.CharField(
        source="childsubcategory.name",
        read_only=True
    )

    grandsubcategory_name = serializers.CharField(
        source="grandsubcategory.name",
        read_only=True,
        allow_null=True
    )
    status_name = serializers.CharField(source="status.name", read_only=True)
    dish_ingredients = DetailDishIngredientSerializer(many=True, required=False)
    directions = DetailDirectionSerializer(many=True, required=False)
    nutritionFacts = DetailNutrientSerializer(
        many=True,
        read_only=True
    )   
    fullname = serializers.SerializerMethodField()

    class Meta:
        model = Dish
        fields = [
            'id','name','description','created_at','updated_at',
            'fullname',
            'chef_note',
            'directions',
            'cooking_time','prep_time','total_time','serving','yields','difficulty',
            'childsubcategory_name',
            'grandsubcategory_name',
            'status_name',
            'category_name',
            'subcategory_name',
            "dish_ingredients",
            'nutritionFacts' 
        ]
        read_only_fields = ['id','created_at', 'updated_at']

    def get_fullname(self, obj):
        if obj.user:
            return f"{obj.user.first_name} {obj.user.last_name}".strip()
        return None
#########################################################################################################3
#Simplified version for fetching data

#1 for navbar navigation category
class NavSubCatSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name',
            'status_name'
        ]
        read_only_fields = ['id']

#2 for navbar navigation popped up subcategories
class NavCatSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    subcategories = NavSubCatSerializer(many=True, read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name',
            'status_name'
        ]
        read_only_fields = ['id']

#deleted later for cat Serializer
class CategorySimplifiedSerializer(serializers.ModelSerializer):
    subcategories = NavSubCatSerializer(many=True, read_only=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name', 'subcategories',
            'status_name'
        ]
        read_only_fields = ['id']

#########################################################################################################
#structures
#1 listing for category is for listing name only
#2 card is for dish to get limited data only
#3 page is for category page including lower level cat's name and dish cards.
#########################################################################################################3
#CATEGORY PAGES
#0 dish cards
class ListingDishCardSerializers(serializers.ModelSerializer):
    childsubcategory_name = serializers.CharField(source="childsubcategory.name", read_only=True)
    grandsubcategory_name = serializers.CharField(source="grandsubcategory.name", read_only=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Dish
        fields = [
            'id','name','status_name',
            'childsubcategory_name',
            'grandsubcategory_name',
        ]
        read_only_fields = ['id']

#1 in subcategory page -> show child categories
class ListingChildCatSerializers(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name',
            'status_name'
        ]
        read_only_fields = ['id']

#2 in child category page -> show grandchild categories
class ListingGrandChildCatSerializers(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name',
            'status_name',
        ]
        read_only_fields = ['id']

#3 in Category -> show subcategory
class ListingSubCategorySerializers(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)

    
    class Meta:
        model = GrandChildCategory
        fields = [
            'id', 'name',
            
            'status_name',
        ]
        read_only_fields = ['id']

#3 in child category page -> show grandchild categories
class PageChildCategorySerializers(serializers.ModelSerializer):
    grandchildcategories = ListingGrandChildCatSerializers(many=True, read_only=True)
    category_name = serializers.CharField(
        source="subCategory.category.name",
        read_only=True
    )
    category_id = serializers.CharField(
        source="subCategory.category.id",
        read_only=True
    )

    subcategory_id = serializers.CharField(
        source="subCategory.id",
        read_only=True
    )
    
    subcategory_name = serializers.CharField(
        source="subCategory.name",
        read_only=True
    )
    dishes = ListingDishCardSerializers(many=True, read_only=True)
    class Meta:
        model = ChildSubCategory
        fields = [
            'id', 'name','description',
            'category_name',
            'subcategory_name',
            'category_id',
            'subcategory_id',
            'grandchildcategories',
            'dishes'
        ]
        read_only_fields = ['id']

#4 in grandchild category page
class PageGrandChildCategorySerializers(serializers.ModelSerializer):
    dishes = ListingDishCardSerializers(many=True, read_only=True)
    category_name = serializers.CharField(
            source="childSubCategory.subCategory.category.name",
            read_only=True
        )
    
    subcategory_name = serializers.CharField(
        source="childSubCategory.subCategory.name",
        read_only=True
    )

    childCategory_name = serializers.CharField(
        source="childSubCategory.name",
        read_only=True
    )
    category_id = serializers.CharField(
        source="childSubCategory.subCategory.category.id",
        read_only=True
    )

    subcategory_id = serializers.CharField(
        source="childSubCategory.subCategory.id",
        read_only=True
    )
    childCategory_id = serializers.CharField(
        source="childSubCategory.id",
        read_only=True
    )
    dishes = ListingDishCardSerializers(many=True, read_only=True)
    class Meta:
        model = GrandChildCategory
        fields = [
            'id', 'name','description',
            'category_name',
            'subcategory_name',
            'description',
            'childCategory_name',
            'childCategory_id','subcategory_id','category_id',
            'dishes'
        ]
        read_only_fields = ['id']

#5 in category page -> show sub categories
class PageSubCategorySerializers(serializers.ModelSerializer):
    dishes = ListingDishCardSerializers(many=True, read_only=True)
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_id = serializers.CharField(source="category.id", read_only=True)
    childsubcategories = ListingChildCatSerializers(many=True, read_only=True)
    media = SimplifiedMediaSerializer(many=False,read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name','description',
            'category_name',
            'category_id',
            'childsubcategories',
            'dishes',
            'media',
        ]
        read_only_fields = ['id']

#6 category
class PageCategorySerializers(serializers.ModelSerializer):
    subcategories = ListingSubCategorySerializers(many=True, read_only=True)
    class Meta:
        model = Category
        fields = [
            'id', 'name','description',
            'subcategories',
        ]
    read_only_fields = ['id']
