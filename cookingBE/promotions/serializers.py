from rest_framework import serializers
from .models import Banner, Post
from cores.serializer import MediaSerializer
from cores.service import upload_media, delete_cloudinary_asset
from django.db.models import ProtectedError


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


    
    
class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = [
            'id', 'title', 'context', 'created_at', 'updated_at',
            'status','media'
        ]
        read_only_fields = ['created_at', 'updated_at']
