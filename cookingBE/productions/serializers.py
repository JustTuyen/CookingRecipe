from rest_framework import serializers
from django.db.models import ProtectedError
from django.db import transaction
from promotions.serializers import DishMedia, CardDishReviewSerializer,DishReviewSerializer, DishGallerySerializer, ListingPostSerializer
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

#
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
    media = SimplifiedMediaSerializer(many=False,read_only=True)
    class Meta:
        model = Direction
        fields = [
            'id','step_number','duration','instruction','media',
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
    #comment
    reviews = CardDishReviewSerializer(many=True,read_only=True)
    gallery = DishGallerySerializer(many=True,read_only=True)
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
            'nutritionFacts' ,
            'reviews',
            'gallery',
            'view_count'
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
    #
    posts = ListingPostSerializer(many=True,read_only=True)
    #
    class Meta:
        model = Category
        fields = [
            'id', 'name','description',
            'category_name',
            'category_id',
            'childsubcategories',
            'dishes',
            'media',
            'posts'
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

####################################################################################

#create dish
class CreateDishSerializers(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    header_image = serializers.SerializerMethodField()

    class Meta:
        model = Dish
        fields = [
            'id', 'name', 'description',
            'user',
            'chef_note',
            'cooking_time', 'prep_time', 'total_time',
            'serving', 'yields', 'difficulty',
            'status', 'course',
            'childsubcategory', 'grandsubcategory',
            'image', 'alt_text', 'header_image',
        ]
        read_only_fields = ['id']
    #check subcategory
    def validate(self, attrs):
        attrs = super().validate(attrs)

        # On PATCH only some fields are sent, so fall back to the saved values
        def current(field):
            if field in attrs:
                return attrs[field]
            return getattr(self.instance, field, None) if self.instance else None

        child = current("childsubcategory")
        grand = current("grandsubcategory")

        if grand is not None:
            if child is None:
                raise serializers.ValidationError({
                    "childsubcategory": "Required when a grandsubcategory is set."
                })
            if grand.childsubcategory_id != child.pk:
                raise serializers.ValidationError({
                    "grandsubcategory": "This grandsubcategory does not belong to the selected childsubcategory."
                })

        return attrs

    def get_header_image(self, obj):
        primary = obj.gallery.filter(is_primary=True).select_related("media").first()
        if not primary:
            return None
        return MediaSerializer(primary.media, context=self.context).data

    @transaction.atomic
    def create(self, validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", "")

        dish = super().create(validated_data)

        if image:
            media = upload_media(image, folder="dishes", alt_text=alt_text)
            DishMedia.objects.create(
                dish=dish, media=media, is_primary=True, sort_order=0
            )
        return dish

    @transaction.atomic
    def update(self, instance, validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)

        instance = super().update(instance, validated_data)

        primary = (
            DishMedia.objects.filter(dish=instance, is_primary=True)
            .select_related("media")
            .first()
        )

        if image:
            new_media = upload_media(image, folder="dishes", alt_text=alt_text or "")
            if primary:
                old_media = primary.media
                primary.media = new_media
                primary.save(update_fields=["media"])
                transaction.on_commit(lambda: self._cleanup_media(old_media))
            else:
                DishMedia.objects.create(
                    dish=instance, media=new_media, is_primary=True, sort_order=0
                )
        elif alt_text is not None and primary:
            primary.media.alt_text = alt_text
            primary.media.save(update_fields=["alt_text"])

        return instance

    @staticmethod
    def _cleanup_media(media):
        try:
            media.delete()
        except ProtectedError:
            return  # still referenced elsewhere, keep it
        delete_cloudinary_asset(media)

#create indeigent 
class CreateDishIngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = DishIngredient
        fields = [
            "id",
            "ingredient",
            "quantity",
            "unit",
            'dish',
            "note",
        ]
        read_only_fields = ['id']
        
    def validate_ingredient(self, ingredient):
        dish = self.context.get("dish")
        if dish:
            qs = DishIngredient.objects.filter(dish=dish, ingredient=ingredient)
            if self.instance:
                qs = qs.exclude(pk=self.instance.pk)
            if qs.exists():
                raise serializers.ValidationError("This ingredient is already in the dish.")
        return ingredient