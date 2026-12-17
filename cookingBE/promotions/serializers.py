from rest_framework import serializers
from .models import Banner, Post, BaseReview, DishReview, CourseReview, DishMedia, PostMedia
from cores.serializer import MediaSerializer,SimplifiedMediaSerializer
from cores.service import upload_media, delete_cloudinary_asset
from django.db.models import ProtectedError
from django.db import transaction


#
class BannerSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    media_detail = MediaSerializer(source="media", read_only=True)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Banner
        fields = [
            'id', 'name', 
            # 'description'
            'created_at', 'updated_at',
            'note','display_order','router_to',
            'status','status_name',
            'image','media_detail','alt_text',
        ]
        read_only_fields = ['created_at', 'updated_at']

    def create(self,validated_data):
        image = validated_data.pop('image',None)
        alt_text =  validated_data.pop('alt_text',"")
        if image:
            validated_data["media"] = upload_media(image, folder="banners", alt_text=alt_text)
        return super().create(validated_data)

    def upload(self, instance,validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)
        old_media = instance.media
        if image:
            validated_data["media"] = upload_media(image, folder="banners", alt_text=alt_text)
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
class PostSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    class Meta:
        model = Post
        fields = [
            'id', 'title', 'context', 'created_at', 'updated_at',
            'status','status_name',
        ]
        read_only_fields = ['id','created_at', 'updated_at']

    

#comment 
class BaseReviewSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    media_detail = MediaSerializer(source="media", read_only=True)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    status_name = serializers.CharField(source="status.name", read_only=True)
    email = serializers.CharField(source="user.email", read_only=True)

    class Meta:
        fields = [
            'id', 'user', 'email',
            'image', 'media_detail', 'alt_text',
            'rating', 'comment',
            'updated_at', 'created_at',
            'status', 'status_name',
        ]
        read_only_fields = ['id', 'created_at']

    # method of the serializer, not of Meta
    def create(self, validated_data):
        image = validated_data.pop('image', None)
        alt_text = validated_data.pop('alt_text', '')
        if image:
            validated_data["media"] = upload_media(image, folder="reviews", alt_text=alt_text)
        return super().create(validated_data)

    #
    def update(self, instance, validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)
        old_media = instance.media

        if image:
            validated_data["media"] = upload_media(image, folder="reviews", alt_text=alt_text or "")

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

################################################################################
class CardBaseCommentSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    fullname = serializers.SerializerMethodField()
    media = SimplifiedMediaSerializer(many=False,read_only=True)
    user_badge = serializers.CharField(source="user.badge", read_only=True)
    class Meta:
        model = BaseReview
        fields = [
            'id',
            'fullname',
            'rating',
            'media',
            'comment',
            'created_at',
            'status_name',
            'user_badge'
        ]
        read_only_fields = ['id','created_at']
   
    def get_fullname(self, obj):
        if obj.user:
            return f"{obj.user.first_name} {obj.user.last_name}".strip()
        return None

# review for dish
#dish
class DishReviewSerializer(BaseReviewSerializer):
    class Meta(BaseReviewSerializer.Meta):
        model = DishReview
        fields = BaseReviewSerializer.Meta.fields + ['dish']
    def create(self, validated_data):
        review = super().create(validated_data)

        if review.media:
            last_media = DishMedia.objects.filter(
                dish = review.dish
            ).order_by('-sort_order').first()

            next_sort_order = (
                last_media.sort_order + 1
                if last_media else 0
            )

            DishMedia.objects.get_or_create(
                dish = review.dish,
                media = review.media,
                
                defaults={
                    'is_primary': False,
                    'sort_order': next_sort_order
                }
            )
        return review

# get simple dish review card
class CardDishReviewSerializer(CardBaseCommentSerializer):
    class Meta(CardBaseCommentSerializer.Meta):
            model = DishReview
            fields = CardBaseCommentSerializer.Meta.fields + ['dish']

######################
#course
class CourseReviewSerializer(BaseReviewSerializer):
    class Meta(BaseReviewSerializer.Meta):
        model = CourseReview
        fields = BaseReviewSerializer.Meta.fields + ['course']
        
    def create(self, validated_data):
            review = super().create(validated_data)
    
            if review.media:
                DishMedia.objects.get_or_create(
                    course = review.course,
                    media = review.media,
                    
                    defaults={
                        'is_primary': False,
                        'sort_order': 999
                    }
                )
            return review



#######################################################################################
#IMAGE GALLARY
class BaseImageGallerySerializer(serializers.ModelSerializer):
    # image = serializers.ImageField(write_only=True, required=False)
    # media_detail = MediaSerializer(source="media", read_only=True)
    # alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    media = SimplifiedMediaSerializer(many=False,read_only=True)
    class Meta:
        fields = [
            'id',
            'sort_order',
            'is_primary',
            'created_at',
            'media',
            # 'media_detail','image','alt_text',
        ]
        read_only_fields = ['id', 'created_at']

class DishGallerySerializer(BaseImageGallerySerializer):
    class Meta(BaseImageGallerySerializer.Meta):
        model = DishMedia
        fields = BaseImageGallerySerializer.Meta.fields + ['dish']

###############################################################################
#POST
class CreatePostSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(write_only=True, required=False)
    alt_text = serializers.CharField(write_only=True, required=False, allow_blank=True)
    header_image = serializers.SerializerMethodField()
    status_name = serializers.CharField(source="status.name", read_only=True)
    subcategory_name = serializers.CharField(source="subcategory.name", read_only=True)
    class Meta:
        model = Post
        fields = [
            'id', 'title', 'context', 'created_at', 'updated_at',
            'status','status_name',
            'image','header_image','alt_text',
            'subcategory_name','subcategory'
        ]
        read_only_fields = ['id','created_at', 'updated_at']

    def get_header_image(self, obj):
        primary = obj.gallery.filter(is_primary=True).select_related("media").first()
        if not primary:
            return None
        return MediaSerializer(primary.media, context=self.context).data

    @transaction.atomic
    def create(self, validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", "")

        post = super().create(validated_data)

        if image:
            media = upload_media(image, folder="posts", alt_text=alt_text)
            PostMedia.objects.create(
                post=post, media=media, is_primary=True, sort_order=0
            )
        return post

    @transaction.atomic
    def update(self, instance, validated_data):
        image = validated_data.pop("image", None)
        alt_text = validated_data.pop("alt_text", None)

        instance = super().update(instance, validated_data)

        primary = (
            PostMedia.objects.filter(post=instance, is_primary=True)
            .select_related("media")
            .first()
        )

        if image:
            new_media = upload_media(image, folder="posts", alt_text=alt_text or "")
            if primary:
                old_media = primary.media
                primary.media = new_media
                primary.save(update_fields=["media"])
                transaction.on_commit(lambda: self._cleanup_media(old_media))
            else:
                PostMedia.objects.create(
                    post=instance, media=new_media, is_primary=True, sort_order=0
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
    
class ListingPostSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    subcategory_name = serializers.CharField(source="subcategory.name", read_only=True)
    media = SimplifiedMediaSerializer(many=True, read_only=True)
    class Meta:
            model = Post
            fields = [
                'id', 'title', 'context',
                'status_name',
                'media',
                'subcategory_name',
                'view_count',
            ]
            read_only_fields = ['id']
    
#how to make a post that has section of artical then image? 
#add section model to post like each section has context and image(one to one || one to many)?
#let just stick to post context and and array image
class PostDetailSerializer(serializers.ModelSerializer):
    status_name = serializers.CharField(source="status.name", read_only=True)
    subcategory_name = serializers.CharField(source="subcategory.name", read_only=True)
    media = SimplifiedMediaSerializer(many=True, read_only=True)
    class Meta:
        model = Post
        fields = [
            'id', 'title', 
            'context',
            'status_name',
            'media',
            'subcategory',
            'subcategory_name',
            'created_at',
        ]
        read_only_fields = ['id']