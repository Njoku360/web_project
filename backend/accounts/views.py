from django.contrib.auth.models import User
from rest_framework import generics, status
from rest_framework.decorators import permission_classes
from rest_framework.request import Request
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.authentication import JWTAuthentication
from .serializers import  UserSerializer, RegisterSerializer, LoginSerializer
from django.contrib.auth import authenticate
from django.contrib.auth.models import User



class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (AllowAny,)
    serializer_class = RegisterSerializer

class LoginView(APIView):
    permission_classes = (AllowAny,)

    def post(self, request):
        print("Request data:", request.data)
        serializer = LoginSerializer(data=request.data)
        print("Serializer valid?", serializer.is_valid())
        print("Serializer valid?", serializer.errors)

        if serializer.is_valid():
            username = serializer.validated_data['username']
            password = serializer.validated_data['password']
            print("Validated data:", username, password)

            user = authenticate(username=username, password=password)
            print("Authenticated user:", user)

            if user is not None:
                refresh = RefreshToken.for_user(user)
                return Response({
                    'success': True,
                    'message': 'Login Successful',
                    'user': UserSerializer(user).data,
                    'tokens':{
                        'access': str(refresh.access_token),
                        'refresh': str(refresh)
                    }
                })
            else:
                return Response({
                    'success': False,
                    'message': 'invalid credentials',
                    'errors': serializer.errors
                }, status=400)
        else:
            return Response({
                'success': False,
                'message': 'Invalid data',
                'errors': serializer.errors
            }, status=400)


class CurrentUserView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]
    def get(self,request):
        user = request.user


        profile_data = {}
        if hasattr(user, 'userprofile'):
            profile = user.userprofile
            profile_picture_url = None

        if profile.profile_picture:
            try:
                profile_picture_url = request.build_absolute_uri(profile.profile_picture.url)
            except Exception as e:
                print(f"Error getting profile picture URL: {e}")
                profile_picture_url = None

        profile_data = {
            'bio': profile.bio if profile.bio else '',
            'phone': profile.phone if profile.phone else '',
            'profile_picture': profile_picture_url,
            'profile_id': profile.id
        }
        print(f"Current User: {user.username}")
        print(f"Profile data to send: {profile_data}")

        return Response({
            'success': True,
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'date_joined': user.date_joined
            },
            'profile': profile_data

        })


class LogoutView(APIView):
    permission_classes = (IsAuthenticated,)

    def post(self, request):
        try:
            refresh_token = request.data.get('refresh_token')
            if refresh_token:
                token = RefreshToken(refresh_token)
                token.blacklist()

            else:
                return Response({
                    'success': True,
                    'message': 'Logout successful'
                })

        except Exception as e:
            return Response({
                'success': False,
                'message': str(e),
            }, status=400)




